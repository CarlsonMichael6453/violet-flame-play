/* ============================================================================
 * Violet Flame — "Shion" upgrade module
 * KoiFlame Studios LLC
 *
 * What this file is
 * -----------------
 * The repo ships only the built game bundle (assets/index-*.js), not its source.
 * Rather than rewrite minified code, everything added in this update lives here,
 * readable, and is attached to the running game from the outside:
 *
 *   bundle  ──import()──▶  install(game, ctx)
 *
 * `game` is the game object the bundle creates; its property and method names
 * are not minified, so this module wraps them (game.raven, game.flight,
 * game.chase, game.world, game.post, game.audio, game.input). `ctx` carries the three.js
 * classes and a few bundle internals under their real names.
 *
 * The bundle carries exactly two small edits (the README spells them out):
 *   1. `__vfBoot` — a dynamic import of this file with a catch, so the stock
 *      game still runs if this file is missing or throws;
 *   2. `Ch.load(...)` is deferred until that import settles.
 *
 * Every stage below runs inside `stage()`; a stage that throws is logged and
 * skipped, and the game carries on with whatever it had before.
 *
 * Add `?upgrade=off` to the URL to run the stock game for comparison.
 *
 * Sections (files are concatenated in this order):
 *   00 core      install, tiers, helpers, noise
 *   10 bird      size, plumage, pose layer, wingbeat detection
 *   20 flight    flight model
 *   25 controls  left is left: the turn input and the look defaults
 *   30 camera    chase camera
 *   40 audio     wingbeats, wind
 *   50 sky       sky dome, moon, clouds, image-based light
 *   60 land      terrain, stones, rocks, grass, water
 *   70 post      fog, depth of field, grade
 *   80 governor  sheds extras if the frame rate stays low
 *   90 debug     window.__violet.up
 * ========================================================================== */

let T = null;     // three.js classes (ctx.THREE)
let G = null;     // the game object
let CTX = null;   // everything the bundle handed over

const UP = {
  version: '2026-12-07.2',
  active: false,
  tier: null,
  errors: [],
  stages: [],
  timeScale: 1,
  clock: 0,          // seconds of game time since the upgrade went live
  frame: 0,
};

// ---------------------------------------------------------------- helpers
const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));
const wrapPi = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const dampAngle = (a, b, rate, dt) => a + wrapPi(b - a) * (1 - Math.exp(-rate * dt));

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// integer-lattice hash → [0,1)
function hash2(x, y, seed = 0) {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function hash3(x, y, z, seed = 0) {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 2147483647) + Math.imul(seed | 0, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
// smooth value noise, optionally periodic (period in lattice cells)
function vnoise2(x, y, seed = 0, period = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  let x0 = xi, x1 = xi + 1, y0 = yi, y1 = yi + 1;
  if (period > 0) {
    x0 = ((x0 % period) + period) % period; x1 = ((x1 % period) + period) % period;
    y0 = ((y0 % period) + period) % period; y1 = ((y1 % period) + period) % period;
  }
  const a = hash2(x0, y0, seed), b = hash2(x1, y0, seed), c = hash2(x0, y1, seed), d = hash2(x1, y1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
function vnoise3(x, y, z, seed = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const n = (i, j, k) => hash3(xi + i, yi + j, zi + k, seed);
  return lerp(
    lerp(lerp(n(0, 0, 0), n(1, 0, 0), u), lerp(n(0, 1, 0), n(1, 1, 0), u), v),
    lerp(lerp(n(0, 0, 1), n(1, 0, 1), u), lerp(n(0, 1, 1), n(1, 1, 1), u), v),
    w,
  );
}
function fbm2(x, y, oct = 4, seed = 0, period = 0, lac = 2, gain = 0.5) {
  let s = 0, a = 0.5, n = 0, f = 1;
  for (let i = 0; i < oct; i++) {
    s += a * vnoise2(x * f, y * f, seed + i * 17, period ? period * f : 0);
    n += a; a *= gain; f *= lac;
  }
  return s / n;
}
function fbm3(x, y, z, oct = 4, seed = 0) {
  let s = 0, a = 0.5, n = 0, f = 1;
  for (let i = 0; i < oct; i++) { s += a * vnoise3(x * f, y * f, z * f, seed + i * 17); n += a; a *= 0.5; f *= 2.03; }
  return s / n;
}
// ridged multifractal in [0,1]
function ridged2(x, y, oct = 4, seed = 0, period = 0) {
  let s = 0, a = 0.5, n = 0, f = 1;
  for (let i = 0; i < oct; i++) {
    const v = 1 - Math.abs(vnoise2(x * f, y * f, seed + i * 31, period ? period * f : 0) * 2 - 1);
    s += a * v * v; n += a; a *= 0.5; f *= 2;
  }
  return s / n;
}

function log(...a) { console.info('[violet]', ...a); }
function warn(where, e) {
  const msg = `${where}: ${e && e.message ? e.message : e}`;
  UP.errors.push(msg);
  console.warn('[violet] ' + msg, e && e.stack ? e.stack : '');
}
// run one stage; never let it take the game down
function stage(name, fn) {
  const t0 = performance.now();
  try {
    const r = fn();
    UP.stages.push({ name, ok: true, ms: Math.round(performance.now() - t0) });
    return r;
  } catch (e) {
    UP.stages.push({ name, ok: false, ms: Math.round(performance.now() - t0) });
    warn('stage ' + name, e);
    return undefined;
  }
}
const nextFrame = () => new Promise((r) => setTimeout(r, 0));

// ---------------------------------------------------------------- tiers
// What each quality level gets. The game picks "low" for every iPhone and for
// modest Android phones, "medium" for stronger phones and light laptops, "high"
// for desktops; these numbers are sized for that.
function resolveTier(q, mobile) {
  const t = {
    low: {
      name: 'low', terrainSeg: mobile ? 144 : 176, grass: mobile ? 7000 : 12000, grassRadius: 11, rocks: 110, water: true,
      dofTaps: 0, motionBlur: false, cloudOctaves: 3, motes: 0, envSize: 64, hillSeg: 96, sceneSamples: 0, ripples: true,
      stoneSeg: 28, shadowMap: mobile ? 1024 : 1024,
    },
    medium: {
      name: 'medium', terrainSeg: mobile ? 176 : 224, grass: mobile ? 13000 : 30000, grassRadius: mobile ? 13 : 16, rocks: 220, water: true,
      dofTaps: mobile ? 0 : 8, motionBlur: !mobile, cloudOctaves: 4, motes: mobile ? 40 : 80, envSize: 128, hillSeg: 128, sceneSamples: mobile ? 0 : 4, ripples: true,
      stoneSeg: 40, shadowMap: mobile ? 1024 : 2048,
    },
    high: {
      name: 'high', terrainSeg: 256, grass: 60000, grassRadius: 20, rocks: 380, water: true,
      dofTaps: 14, motionBlur: true, cloudOctaves: 5, motes: 150, envSize: 256, hillSeg: 192, sceneSamples: 4, ripples: true,
      stoneSeg: 56, shadowMap: 2048,
    },
  }[q] || null;
  return t;
}

// ---------------------------------------------------------------- install
export function install(game, ctx) {
  T = ctx.THREE; G = game; CTX = ctx;
  const qs = new URLSearchParams(location.search);
  if (qs.get('upgrade') === 'off') { log('upgrade switched off by ?upgrade=off'); return; }
  UP.mobile = !!ctx.isMobile();
  UP.touch = !!ctx.isTouch();
  UP.qs = qs;

  // The stock game lights the scene from a photographed night HDRI. The upgrade
  // lights it from its own sky (so the moon in reflections is the moon in the
  // sky), so skip that 1.7 MB download; fall back to it if the sky stage fails.
  const World = ctx.World;
  const stockEnv = World && World.prototype.loadEnvironment;
  if (stockEnv) World.prototype.loadEnvironment = async function () { this.__stockEnv = stockEnv; };

  const stockLoad = game.load;
  game.load = async function (report) {
    const rep = typeof report === 'function' ? report : () => {};
    await stockLoad.call(this, (p, label) => rep(p * 0.72, label));
    this.ready = false;                       // hold the frame loop while the world is rebuilt
    try {
      await setupAll(rep);
      UP.active = true;
    } catch (e) {
      warn('setup', e);
    }
    this.ready = true;
    rep(1, 'Ready');
  };
  log('upgrade module attached', UP.version);
}

async function setupAll(rep) {
  const g = G;
  UP.tier = resolveTier(g.qualityName, UP.mobile) || resolveTier('medium', UP.mobile);
  // hear about any shader this device refuses to compile
  UP.shaderErrors = [];
  g.renderer.debug.onShaderError = function (gl, program, vsh, fsh) {
    const msg = [gl.getProgramInfoLog(program), gl.getShaderInfoLog(vsh), gl.getShaderInfoLog(fsh)].filter(Boolean).join(' | ').slice(0, 900);
    UP.shaderErrors.push(msg);
    console.error('[violet] shader failed to compile: ' + msg);
  };
  rep(0.74, 'Waking Shion');
  stage('bird', setupBird);
  stage('flight', setupFlight);
  stage('controls', setupControls);
  stage('camera', setupCamera);
  stage('audio', setupAudio);
  await nextFrame();
  rep(0.8, 'Raising the moon');
  stage('sky', setupSky);
  await nextFrame();
  rep(0.86, 'Shaping the moor');
  stage('land', setupLand);
  await nextFrame();
  rep(0.93, 'Letting the mist in');
  stage('post', setupPost);
  stage('frame', setupFrameHooks);
  stage('governor', setupGovernor);
  stage('debug', setupDebug);
  await nextFrame();
  rep(0.97, 'Warming up');
  stage('warm', warmUp);
  // if the sky never came up, give the scene the stock image-based light after all
  if (!SKY.ready && g.world && g.world.__stockEnv) {
    try { await g.world.__stockEnv.call(g.world); } catch (e) { warn('stock env', e); }
  }
}

function setupFrameHooks() {
  const g = G;
  const stockFrame = g.frame;
  g.frame = function (now) {
    if (UP.timeScale !== 1) this.last = now - (now - this.last) * UP.timeScale;   // debug slow-motion
    stockFrame.call(this, now);
  };
  // Per-frame systems ride on world.update: the game calls it once a frame,
  // after the bird has moved and before the camera is placed.
  const stockWorldUpdate = g.world.update.bind(g.world);
  g.world.update = function (birdPos, camPos) {
    stockWorldUpdate(birdPos, camPos);
    const dt = UP.dt || 0.016;
    try { updateSky(dt); updateLand(dt); updateWind(dt); } catch (e) { if (!UP.frameErr) { UP.frameErr = true; warn('frame', e); } }
    if (DBG.orbit) dbgOrbit();
  };
}

function warmUp() {
  const g = G;
  // compile everything now so the first flap, and the first summon, don't hitch
  g.raven.apply(g.flight.position, g.flight.quaternion);
  g.chase.snap(g.flight);
  try { g.spirits.warm(g.renderer, g.scene, g.camera, () => g.post.render(0.016)); } catch (e) { warn('spirit warm', e); }
  g.chase.snap(g.flight);
  g.post.render(0.016);
  if (UP.shaderErrors.length) fallbackGraphics();
}

// A shader failed on this device: go back to stock rendering for everything
// that depends on custom shaders, keep the bird, flight, camera and sound.
function fallbackGraphics() {
  warn('graphics', new Error('custom shaders unavailable on this device; using the stock look (' + UP.shaderErrors.length + ' error(s))'));
  UP.graphicsFallback = true;
  try { postFallback(); } catch (e) { warn('post fallback', e); }
  try {
    if (SKY.mesh) SKY.mesh.visible = false;
    if (G.world.sky) G.world.sky.visible = true;
    if (LAND.grass) LAND.grass.mesh.visible = false;
    if (LAND.water) LAND.water.mesh.visible = false;
    const plain = (hex) => new T.MeshStandardMaterial({ color: hex, roughness: 0.95, metalness: 0 });
    if (LAND.terrain) LAND.terrain.material = plain(0x2a2c26);
    const stone = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0, vertexColors: true });
    G.scene.traverse((o) => { if (o.isMesh && o.material === LAND.stoneMat) o.material = stone; });
  } catch (e) { warn('land fallback', e); }
}

// ============================================================================
// 10 bird — Shion herself: size, plumage, the pose layer on top of her five
// animation clips, and wingbeat detection (which drives sound, lift and camera).
//
// Rig facts this section relies on (same in both raven models):
//   model space: +Z forward, +Y up, +X is the bird's LEFT (".L" bones sit at +X)
//   spine/chest/neck/head bones: local +Y runs along the bone toward the beak,
//   local +Z is dorsal (up), local +X points to the bird's right. So, on those:
//     rotate about local X  → nod   (+ lifts the beak)
//     rotate about local Z  → turn  (+ looks to her left)
//     rotate about local Y  → tilt  (same sense as body roll)
// ============================================================================

const BIRD = {
  scale: 1.3,            // "a bit bigger": 1.3 × a real raven → ~1.6 m wingspan
  headScale: 1.05,       // slightly heavier head and beak
  perchRest: 0.13,       // stock height of her origin above the stone (at scale 1)
  bones: {},
  raven: null,
  // wingbeat tracking
  tipY: 0, tipV: 0, armed: false, peakTip: 0, lastBeatAt: -10, strokePower: 0,
  beatListeners: [],
  beats: [],             // recent beats, for debugging/verification
  // pose layer state
  pose: { nod: 0, turn: 0, tilt: 0, w: 0 },
  look: { nod: 0, turn: 0, tilt: 0, until: 0, atCamera: false },
  jaw: 0, jawPulse: 0,
  tailFan: 0, tailTwist: 0,
  eyes: [], eyeGlow: 0.25, eyeFlare: 0,
  effort: 0,             // 0 cruise … 1 hard climb / launch
  tuck: 0,
};

// Flap_Loop measured once at load (see sampleFlapCurve)
const FLAP = { dur: 0.5417, downStart: 0.154, downEnd: 0.615, n: 64, power: null, lift: null, meanPower: 0.3, tipTop: 0.32, tipBottom: -0.17 };

const BP = {
  flapHzCruise: 1.62,     // wingbeats per second while flapping level (stock was ~2.4)
  flapHzHard: 2.0,        // … while climbing hard or accelerating from slow
  downWarp: 1.24,         // the power stroke plays faster than the recovery stroke
  strokeBoost: 0.17,      // extra shoulder travel while flapping (deeper strokes)
  tuckMax: 0.6,           // how far the wings fold toward the perched pose in a stoop
  headRollComp: 0.72,     // how much of body roll the head cancels (birds hold their heads level)
  headPitchComp: 0.34,
  headTurnLead: 0.2,      // look into the turn (rad per rad/s of yaw rate)
};

let _bq1, _bq2, _bq3, _bv1, _bv2, _bv3, _AX, _AY, _AZ;

// The animation mixer only writes a bone when its animated value changed since
// the previous frame. Anything layered on top must therefore start from the
// animated value each frame, not from last frame's result, or it compounds.
// A BoneLayer remembers the animated value and what we last wrote over it.
class BoneLayer {
  constructor(bone) {
    this.bone = bone;
    this.baseQ = bone.quaternion.clone(); this.outQ = bone.quaternion.clone();
    this.baseS = bone.scale.clone(); this.outS = bone.scale.clone();
    this.baseP = bone.position.clone(); this.outP = bone.position.clone();
  }
  begin() {
    const b = this.bone;
    if (same4(b.quaternion, this.outQ)) b.quaternion.copy(this.baseQ); else this.baseQ.copy(b.quaternion);
    if (same3(b.scale, this.outS)) b.scale.copy(this.baseS); else this.baseS.copy(b.scale);
    if (same3(b.position, this.outP)) b.position.copy(this.baseP); else this.baseP.copy(b.position);
  }
  end() { const b = this.bone; this.outQ.copy(b.quaternion); this.outS.copy(b.scale); this.outP.copy(b.position); }
}
const same4 = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) + Math.abs(a.w - b.w) < 1e-9;
const same3 = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) < 1e-9;

function setupBird() {
  const raven = G.raven, obj = raven.object;
  BIRD.raven = raven;
  _bq1 = new T.Quaternion(); _bq2 = new T.Quaternion(); _bq3 = new T.Quaternion();
  _bv1 = new T.Vector3(); _bv2 = new T.Vector3(); _bv3 = new T.Vector3();
  _AX = new T.Vector3(1, 0, 0); _AY = new T.Vector3(0, 1, 0); _AZ = new T.Vector3(0, 0, 1);

  obj.traverse((o) => { if (o.isBone) BIRD.bones[o.name] = o; });
  const b = BIRD.bones;
  for (const need of ['root', 'spine', 'chest', 'neck', 'head', 'jaw', 'upperarmL', 'upperarmR', 'prim10L', 'prim10R', 'tail']) {
    if (!b[need]) throw new Error('raven rig is missing the bone "' + need + '"');
  }
  BIRD.rects = [];
  for (let i = 1; i <= 6; i++) { if (b['rect' + i + 'L']) BIRD.rects.push({ bone: b['rect' + i + 'L'], k: -i / 6 }); if (b['rect' + i + 'R']) BIRD.rects.push({ bone: b['rect' + i + 'R'], k: i / 6 }); }
  BIRD.layers = [b.neck, b.head, b.jaw, b.tail, b.upperarmL, b.upperarmR, ...BIRD.rects.map((r) => r.bone)].map((bone) => new BoneLayer(bone));

  stage('bird.landClip', () => repairLandClip(raven));
  stage('bird.flapCurve', () => sampleFlapCurve(raven));
  stage('bird.tuck', () => buildTuckAction(raven));

  // --- size
  obj.scale.setScalar(BIRD.scale);
  for (const p of G.world.perches) p.position.y = p.surface + BIRD.perchRest * BIRD.scale;
  G.flight.position.copy(G.flight.perch.position);

  stage('bird.plumage', () => tunePlumage(raven));
  stage('bird.eyes', () => addEyeGlints(raven));
  hookRaven(raven);

  // she calls when she summons
  const stockCast = G.spirits.cast.bind(G.spirits);
  G.spirits.cast = function (kind, pos, fwd) { const r = stockCast(kind, pos, fwd); if (r) birdCall(); return r; };
}

// The Land clip has one bad keyframe: at t = 1.333 s the root drops 45 cm for a
// single frame, so she visibly pops into the stone while landing. Repair it.
function repairLandClip(raven) {
  const clip = raven.actions.Land.getClip();
  const tr = clip.tracks.find((t) => t.name === 'root.position');
  if (!tr) return;
  const v = tr.values; const n = v.length / 3; let fixed = 0;
  for (let i = 1; i < n - 1; i++) {
    for (let c = 0; c < 3; c++) {
      const mid = (v[(i - 1) * 3 + c] + v[(i + 1) * 3 + c]) / 2;
      if (Math.abs(v[i * 3 + c] - mid) > 0.15) { v[i * 3 + c] = mid; fixed++; }
    }
  }
  if (fixed) log('repaired', fixed, 'bad keyframe value(s) in the Land clip');
}

// Play Flap_Loop through once, off-screen, and record how the wingtips move, so
// sound and lift can be locked to the real power stroke rather than a guess.
function sampleFlapCurve(raven) {
  const obj = raven.object, b = BIRD.bones, names = Object.keys(raven.actions);
  const saved = { pos: obj.position.clone(), quat: obj.quaternion.clone(), scale: obj.scale.clone(), t: {}, w: {} };
  for (const n of names) { saved.t[n] = raven.actions[n].time; saved.w[n] = raven.actions[n].getEffectiveWeight(); }
  obj.position.set(0, 0, 0); obj.quaternion.set(0, 0, 0, 1); obj.scale.setScalar(1);
  const fl = raven.actions.Flap_Loop, dur = fl.getClip().duration, N = FLAP.n;
  const tip = new Float32Array(N);
  const pose = (clip, t) => {
    for (const n of names) { const a = raven.actions[n]; a.enabled = true; a.paused = false; a.setEffectiveWeight(n === clip ? 1 : 0); }
    raven.actions[clip].time = t; raven.mixer.update(0); obj.updateMatrixWorld(true);
  };
  for (let i = 0; i < N; i++) {
    pose('Flap_Loop', (i / N) * dur * 0.9999);
    b.prim10L.getWorldPosition(_bv1); b.prim10R.getWorldPosition(_bv2); b.chest.getWorldPosition(_bv3);
    tip[i] = (_bv1.y + _bv2.y) / 2 - _bv3.y;
  }
  let iTop = 0, iBot = 0;
  for (let i = 0; i < N; i++) { if (tip[i] > tip[iTop]) iTop = i; if (tip[i] < tip[iBot]) iBot = i; }
  FLAP.dur = dur; FLAP.downStart = iTop / N; FLAP.downEnd = iBot / N; FLAP.tipTop = tip[iTop]; FLAP.tipBottom = tip[iBot];
  // stroke power: downward wingtip speed, normalised to its peak; zero on the upstroke
  const power = new Float32Array(N); let peak = 1e-6;
  for (let i = 0; i < N; i++) { const d = (tip[(i + N - 1) % N] - tip[(i + 1) % N]); power[i] = Math.max(0, d); if (power[i] > peak) peak = power[i]; }
  let mean = 0; for (let i = 0; i < N; i++) { power[i] /= peak; mean += power[i]; } mean /= N;
  // smooth a little: the clip is keyed at 24 fps and plays stepped otherwise
  const sm = new Float32Array(N);
  for (let i = 0; i < N; i++) sm[i] = (power[(i + N - 1) % N] + 2 * power[i] + power[(i + 1) % N]) / 4;
  FLAP.power = sm; FLAP.meanPower = mean;
  FLAP.lift = new Float32Array(N); for (let i = 0; i < N; i++) FLAP.lift[i] = sm[i] / mean;   // mean 1
  // reference poses for the pose layer
  pose('Glide', 0);
  BIRD.glideRef = { upperarmL: b.upperarmL.quaternion.clone(), upperarmR: b.upperarmR.quaternion.clone() };
  // restore
  for (const n of names) { const a = raven.actions[n]; a.time = saved.t[n]; a.setEffectiveWeight(raven.weight[n] ?? saved.w[n]); }
  obj.position.copy(saved.pos); obj.quaternion.copy(saved.quat); obj.scale.copy(saved.scale);
  raven.mixer.update(0); obj.updateMatrixWorld(true);
}
function flapPhase() {
  const fl = BIRD.raven.actions.Flap_Loop;
  let p = (fl.time / FLAP.dur) % 1; if (p < 0) p += 1;
  return p;
}
function flapCurve(arr, phase) {
  const x = phase * FLAP.n, i = Math.floor(x) % FLAP.n, f = x - Math.floor(x);
  return lerp(arr[i], arr[(i + 1) % FLAP.n], f);
}

// A stoop needs folded wings, and there is no clip for it. The perched pose has
// them folded, so borrow just the wing bones of Perch_Idle as a sixth action and
// blend it in by weight.
function buildTuckAction(raven) {
  const src = raven.actions.Perch_Idle.getClip();
  const clip = src.clone();
  clip.name = 'Tuck';
  clip.tracks = clip.tracks.filter((t) => /^(upperarm|forearm|hand|prim\d+|sec\d+|ter\d+)[LR]\.quaternion$/.test(t.name));
  if (!clip.tracks.length) throw new Error('no wing tracks found for the tuck pose');
  clip.resetDuration();
  const act = raven.mixer.clipAction(clip);
  act.enabled = true; act.setEffectiveWeight(0); act.play();
  BIRD.tuckAction = act;
}

// --------------------------------------------------------------- plumage
// Stock look: a violet emissive rim on every feather plus a purple fill light,
// which reads as a lavender bird. Ravens are gloss black; the colour lives in
// the highlights (thin-film interference in the feather keratin). So: drop the
// emissive rim, and give the feather materials real thin-film iridescence.
function tunePlumage(raven) {
  const seen = new Set();
  BIRD.fillU = { value: new T.Color(9, 10, 13) };
  raven.object.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (!m || seen.has(m)) continue; seen.add(m);
      const name = m.name || '';
      if (/Cornea/i.test(name)) { m.envMapIntensity = 1.6; if ('roughness' in m) m.roughness = Math.min(m.roughness, 0.05); continue; }
      // Replace the stock emissive rim (photoreal path) with a soft fill from the viewer's side,
      // the way a photographer holds a reflector: it is scaled by the plumage's own colour, so it
      // shows feather detail instead of painting over it, and it touches nothing but her.
      const fillShare = /Feather|Body/i.test(name) ? '1.0' : '0.14';    // beak, eyes, legs and claws need far less
      m.onBeforeCompile = function (sh) {
        sh.uniforms.uShionFill = BIRD.fillU;
        // Feather gloss: the model's roughness map is smooth enough that a wing seen along the
        // moon's reflection flashes pure white. Real vanes scatter more than that; floor it.
        if (/Feather/i.test(name)) sh.fragmentShader = sh.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = max(roughnessFactor, 0.56);');
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform vec3 uShionFill;')
          .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            { float shFacing = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
              totalEmissiveRadiance += ${fillShare} * (diffuseColor.rgb * uShionFill * (0.22 + 0.78 * pow(shFacing, 1.4)) + uShionFill * 0.0012 * pow(shFacing, 5.0)); }`);
      };
      m.customProgramCacheKey = function () { return 'shion-up3-' + (/Feather/i.test(name) ? 'feather' : /Body/i.test(name) ? 'body' : 'part'); };
      // The beak of the light model asks for anisotropic highlights but ships no tangents; the
      // derived tangent frame degenerates at some angles and the highlight term returns
      // not-a-number. The effect is invisible on a beak this size, so switch it off.
      if (m.anisotropy) m.anisotropy = 0;
      if (/Feather/i.test(name) && m.isMeshPhysicalMaterial) {
        m.iridescence = 0.28;
        m.iridescenceIOR = 1.36;
        m.iridescenceThicknessRange = [250, 430];     // nm → blue-violet highlights
        m.sheen = 0.22;
        m.sheenColor.setRGB(0.05, 0.05, 0.14);
        m.sheenRoughness = 0.45;
        m.specularIntensity = 0.2;                    // gloss, but a moonlit wing should not flash white
        m.envMapIntensity = 1.0;
      } else if ('envMapIntensity' in m) {
        m.envMapIntensity = 1.0;
      }
      m.needsUpdate = true;
    }
    o.castShadow = !mats.some((m) => /Cornea/i.test(m.name || ''));
  });
  // The stock back light that followed her (photoreal model only) washed her tail white; retire it.
  const rim = raven.object.getObjectByName('shion-rim');
  if (rim) rim.intensity = 0;
}

// A small ember in each eye. Faint normally (like eyeshine in moonlight), it
// flares violet when she calls the spirits or folds into a stoop.
function addEyeGlints(raven) {
  let cornea = null;
  raven.object.traverse((o) => {
    if (!o.isSkinnedMesh || cornea) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    if (/Cornea/i.test(o.name || '') || mats.some((m) => /Cornea/i.test(m.name || ''))) cornea = o;
  });
  if (!cornea) return;
  const sk = cornea.skeleton, hi = sk.bones.indexOf(BIRD.bones.head);
  if (hi < 0) return;
  const pos = cornea.geometry.getAttribute('position');
  const sum = [new T.Vector3(), new T.Vector3()], cnt = [0, 0];
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i); const s = x >= 0 ? 0 : 1; sum[s].x += x; sum[s].y += pos.getY(i); sum[s].z += pos.getZ(i); cnt[s]++; }
  if (!cnt[0] || !cnt[1]) return;
  const tex = softDotTexture();
  const inv = sk.boneInverses[hi];
  for (let s = 0; s < 2; s++) {
    const c = sum[s].multiplyScalar(1 / cnt[s]);
    const out = new T.Vector3(s === 0 ? 1 : -1, 0.12, 0.25).normalize();
    const pModel = c.clone().addScaledVector(out, 0.0035);            // just proud of the cornea
    const pHead = pModel.clone().applyMatrix4(cornea.bindMatrix).applyMatrix4(inv);
    const outHead = pModel.clone().addScaledVector(out, 0.05).applyMatrix4(cornea.bindMatrix).applyMatrix4(inv).sub(pHead).normalize();
    const mat = new T.SpriteMaterial({ map: tex, color: new T.Color(0.75, 0.55, 1.0), transparent: true, depthWrite: false, depthTest: true, blending: 2 /* additive */, opacity: 0.0, fog: false });
    const sp = new T.Sprite(mat);
    sp.position.copy(pHead); sp.scale.setScalar(0.02); sp.renderOrder = 6; sp.name = 'shion-eye';
    BIRD.bones.head.add(sp);
    BIRD.eyes.push({ sprite: sp, out: outHead, mat });
  }
}
function softDotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.12, 'rgba(255,255,255,0.9)'); r.addColorStop(0.3, 'rgba(255,255,255,0.28)'); r.addColorStop(0.6, 'rgba(255,255,255,0.07)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new T.CanvasTexture(c); t.colorSpace = 'srgb'; t.needsUpdate = true; return t;
}

// --------------------------------------------------------------- hooks
function hookRaven(raven) {
  const stockUpdate = raven.update.bind(raven);
  raven.update = function (dt) {
    birdPreMixer(dt);
    const rootMotion = stockUpdate(dt);
    if (rootMotion) rootMotion.multiplyScalar(BIRD.scale);
    birdPostMixer(dt);
    return rootMotion;
  };
  // The stock setFlap also set the flap speed (0.82–1.32×). Rate now lives in
  // birdPreMixer, tied to effort and to where the wing is in its stroke.
  raven.setFlap = function (flap01) {
    if (this.mode !== 'flying') return;
    const n = clamp01(flap01);
    this.target.Flap_Loop = n; this.target.Glide = 1 - n;
    this.target.Perch_Idle = 0; this.target.Takeoff = 0; this.target.Land = 0;
  };
  const stockApply = raven.apply.bind(raven);
  raven.apply = function (pos, quat) {
    stockApply(pos, quat);
    // visual-only attitude on top of the flight path: nose-up at low speed, a
    // small pitch rock with each stroke, gust wobble
    if (this.mode === 'flying') {
      const extraPitch = FLY.aoa + FLY.strokePitch + FLY.gustPitch;
      _bq1.setFromAxisAngle(_AX, -extraPitch); this.object.quaternion.multiply(_bq1);
      if (FLY.gustRoll) { _bq1.setFromAxisAngle(_AZ, FLY.gustRoll); this.object.quaternion.multiply(_bq1); }
    }
  };
}

function birdPreMixer(dt) {
  UP.clock += dt; UP.frame++; UP.dt = dt;
  const raven = BIRD.raven, mode = raven.mode;
  const fl = raven.actions.Flap_Loop;
  // --- wingbeat rate: slow and heavy, quicker when she is really working
  const hz = lerp(BP.flapHzCruise, BP.flapHzHard, BIRD.effort);
  const ph = flapPhase();
  const span = FLAP.downEnd > FLAP.downStart ? FLAP.downEnd - FLAP.downStart : FLAP.downEnd + 1 - FLAP.downStart;
  const inDown = FLAP.downEnd > FLAP.downStart ? (ph >= FLAP.downStart && ph < FLAP.downEnd) : (ph >= FLAP.downStart || ph < FLAP.downEnd);
  const upWarp = (1 - span) / Math.max(0.05, 1 - span / BP.downWarp);      // keeps the average rate at `hz`
  fl.setEffectiveTimeScale(hz * FLAP.dur * (inDown ? BP.downWarp : upWarp));
  raven.actions.Glide.setEffectiveTimeScale(0.8 + clamp01(G.flight.speed / 20) * 0.3);
  // --- stoop
  if (BIRD.tuckAction) {
    const frac = (mode === 'flying' ? BIRD.tuck : 0) * BP.tuckMax;
    BIRD.tuckW = damp(BIRD.tuckW || 0, frac / Math.max(0.05, 1 - frac), 9, dt);
    BIRD.tuckAction.setEffectiveWeight(BIRD.tuckW);
  }
}

function birdPostMixer(dt) {
  const raven = BIRD.raven, b = BIRD.bones, mode = raven.mode, flight = G.flight;
  const flapW = mode === 'flying' ? raven.weight.Flap_Loop : 0;
  for (const L of BIRD.layers) L.begin();

  // After take-off the clip is still fading out with its last root offset baked
  // in, while the flight position already includes that offset. Remove the
  // leftover so she does not jump forward and ease back.
  if (mode === 'flying' && raven.weight.Takeoff > 0.002) {
    const tk = raven.actions.Takeoff, clip = tk.getClip();
    if (!BIRD.takeoffEnd) {
      const tr = clip.tracks.find((t) => t.name === 'root.position');
      if (tr) { const v = tr.values, n = v.length; BIRD.takeoffEnd = new T.Vector3(v[n - 3], v[n - 2], v[n - 1]); }
    }
    // (only when the mixer wrote a fresh value this frame — see BoneLayer)
    if (BIRD.takeoffEnd && !(BIRD.rootOut && same3(b.root.position, BIRD.rootOut))) {
      let total = 0; for (const k in raven.weight) total += raven.weight[k];
      b.root.position.addScaledVector(BIRD.takeoffEnd, -raven.weight.Takeoff / Math.max(total, 1e-3));
      (BIRD.rootOut || (BIRD.rootOut = new T.Vector3())).copy(b.root.position);
    }
  }

  // --- deeper strokes: push the shoulders a little past the clip while flapping
  if (flapW > 0.2 && BIRD.glideRef) {
    const amp = 1 + BP.strokeBoost * flapW * (0.6 + 0.4 * BIRD.effort) * (1 - BIRD.tuck);
    extrapolate(b.upperarmL, BIRD.glideRef.upperarmL, amp);
    extrapolate(b.upperarmR, BIRD.glideRef.upperarmR, amp);
  }

  // --- head and neck
  const P = BIRD.pose;
  let nod = 0, turn = 0, tilt = 0, w = 1;
  if (mode === 'flying') {
    tilt = -BP.headRollComp * flight.roll;
    turn = clamp(FLY.yawRate * BP.headTurnLead, -0.42, 0.42);
    nod = -BP.headPitchComp * flight.pitch + (flapW < 0.4 ? -0.07 : 0) + BIRD.tuck * 0.1;
  } else if (mode === 'perched') {
    updatePerchLook(dt);
    nod = BIRD.look.nod + 0.14; turn = BIRD.look.turn; tilt = BIRD.look.tilt;     // head carried up and alert rather than drooped
  } else {
    w = 0.4;
  }
  const fast = mode === 'perched' ? 16 : 7;       // perched head moves are quick, bird-like snaps
  P.nod = damp(P.nod, nod * w, fast, dt); P.turn = damp(P.turn, turn * w, fast, dt); P.tilt = damp(P.tilt, tilt * w, fast, dt);
  // call gesture (when she summons): head thrusts forward and the beak opens
  BIRD.jawPulse = Math.max(0, BIRD.jawPulse - dt);
  const call = BIRD.jawPulse > 0 ? Math.sin(clamp01(BIRD.jawPulse / 0.7) * Math.PI) : 0;
  BIRD.jaw = damp(BIRD.jaw, call, 18, dt);
  addLocal(b.neck, P.nod * 0.45 - BIRD.jaw * 0.1, P.turn * 0.45, P.tilt * 0.4);
  addLocal(b.head, P.nod * 0.55 + BIRD.jaw * 0.16, P.turn * 0.55, P.tilt * 0.6);
  if (BIRD.jaw > 0.002) { _bq1.setFromAxisAngle(_AX, -0.42 * BIRD.jaw); b.jaw.quaternion.multiply(_bq1); }
  b.head.scale.multiplyScalar(BIRD.headScale);

  // --- tail: fan it when slow, braking or landing; close it at speed; twist it into turns
  let fan = 0, twist = 0;
  if (mode === 'flying') {
    fan = 0.34 * smooth(12, 6, flight.speed) + 0.22 * clamp01(FLY.pitchRate * 1.2) - 0.1 * smooth(18, 26, flight.speed) - 0.12 * BIRD.tuck;
    twist = clamp(FLY.rollRate * -0.1 + flight.roll * -0.12, -0.3, 0.3);
  } else if (mode === 'landing') { fan = 0.36; } else if (mode === 'takeoff') { fan = 0.22; }
  BIRD.tailFan = damp(BIRD.tailFan, fan, 6, dt); BIRD.tailTwist = damp(BIRD.tailTwist, twist, 6, dt);
  if (Math.abs(BIRD.tailFan) > 0.003) for (const r of BIRD.rects) { _bq1.setFromAxisAngle(_AZ, r.k * BIRD.tailFan); r.bone.quaternion.premultiply(_bq1); }
  if (Math.abs(BIRD.tailTwist) > 0.003) { _bq1.setFromAxisAngle(_AY, BIRD.tailTwist); b.tail.quaternion.multiply(_bq1); }

  for (const L of BIRD.layers) L.end();

  // --- wingbeat detection, from where the wingtips actually are
  const obj = raven.object;
  obj.updateMatrixWorld(true);
  b.prim10L.getWorldPosition(_bv1); b.prim10R.getWorldPosition(_bv2); b.chest.getWorldPosition(_bv3);
  _bv1.add(_bv2).multiplyScalar(0.5).sub(_bv3);
  _bv2.set(0, 1, 0).applyQuaternion(obj.quaternion);                       // her own "up"
  const tip = _bv1.dot(_bv2) / BIRD.scale;
  const v = dt > 1e-5 ? (tip - BIRD.tipY) / dt : 0;
  BIRD.tipY = tip; BIRD.tipV = v;
  BIRD.strokePower = damp(BIRD.strokePower, clamp01(-v / 3), 25, dt);
  const now = UP.clock;
  if (v > 0.3) { BIRD.armed = true; }
  if (BIRD.armed) BIRD.peakTip = Math.max(BIRD.peakTip, tip);
  if (BIRD.armed && v < -0.85 && now - BIRD.lastBeatAt > 0.17 && mode !== 'perched' && mode !== 'none') {
    // how hard this stroke is: how high the wing was raised, and what she is doing
    const reach = Math.pow(clamp(BIRD.peakTip / Math.max(0.1, FLAP.tipTop), 0.3, 1.15), 1.2);
    const work = mode === 'takeoff' ? 1.15 : mode === 'landing' ? 0.8 : (0.7 + 0.3 * BIRD.effort) * clamp01(flapW * 1.15 + raven.weight.Takeoff);
    const span = FLAP.downEnd > FLAP.downStart ? FLAP.downEnd - FLAP.downStart : FLAP.downEnd + 1 - FLAP.downStart;
    const beat = { at: now, strength: clamp(reach * work, 0.15, 1.3), mode, dur: mode === 'flying' ? (FLAP.dur * span) / Math.max(0.3, raven.actions.Flap_Loop.getEffectiveTimeScale()) : 0.2, speed: flight.speed };
    BIRD.lastBeatAt = now; BIRD.armed = false; BIRD.peakTip = -1;
    BIRD.beats.push(beat); if (BIRD.beats.length > 64) BIRD.beats.shift();
    for (const fn of BIRD.beatListeners) { try { fn(beat); } catch (e) { warn('beat listener', e); } }
  }

  // --- reflector fill: strongest on the stone with the moon behind her, lighter on the wing
  if (BIRD.fillU) {
    const k = mode === 'perched' ? 1 : mode === 'flying' ? 0.5 : 0.75;
    BIRD.fillK = damp(BIRD.fillK === undefined ? 1 : BIRD.fillK, k, 2.5, dt);
    BIRD.fillU.value.setRGB(9 * BIRD.fillK, 10 * BIRD.fillK, 13 * BIRD.fillK);
  }

  // --- eyes
  if (BIRD.eyes.length) {
    BIRD.eyeFlare = Math.max(0, BIRD.eyeFlare - dt * 0.9);
    const target = 0.16 + 0.5 * BIRD.tuck + 0.9 * clamp01(BIRD.eyeFlare) + (mode === 'perched' && BIRD.look.atCamera ? 0.14 : 0);
    BIRD.eyeGlow = damp(BIRD.eyeGlow, target, 6, dt);
    const cam = G.camera.position;
    for (const e of BIRD.eyes) {
      e.sprite.getWorldPosition(_bv1);
      _bv2.copy(e.out).transformDirection(BIRD.bones.head.matrixWorld);
      _bv3.copy(cam).sub(_bv1).normalize();
      const facing = smooth(0.05, 0.7, _bv2.dot(_bv3));
      e.mat.opacity = clamp01(BIRD.eyeGlow * facing);
      e.sprite.scale.setScalar(0.014 + 0.016 * BIRD.eyeGlow);
    }
  }
}

// q ← ref · (ref⁻¹ · q)^amp   (push a joint further along the way it is already going)
function extrapolate(bone, ref, amp) {
  _bq1.copy(ref).invert().multiply(bone.quaternion);
  if (_bq1.w < 0) { _bq1.x = -_bq1.x; _bq1.y = -_bq1.y; _bq1.z = -_bq1.z; _bq1.w = -_bq1.w; }
  const half = Math.acos(clamp(_bq1.w, -1, 1)); const s = Math.sin(half);
  if (s < 1e-4) return;
  _bv1.set(_bq1.x / s, _bq1.y / s, _bq1.z / s);
  _bq2.setFromAxisAngle(_bv1, 2 * half * amp);
  bone.quaternion.copy(ref).multiply(_bq2);
}
function addLocal(bone, nod, turn, tilt) {
  if (nod) { _bq1.setFromAxisAngle(_AX, nod); bone.quaternion.multiply(_bq1); }
  if (turn) { _bq1.setFromAxisAngle(_AZ, turn); bone.quaternion.multiply(_bq1); }
  if (tilt) { _bq1.setFromAxisAngle(_AY, tilt); bone.quaternion.multiply(_bq1); }
}

// Perched: quick, deliberate head movements, and every so often a level stare
// straight down the lens.
function updatePerchLook(dt) {
  const L = BIRD.look, now = UP.clock;
  if (now < L.until) return;
  const r = Math.random();
  if (r < 0.38) {
    // look at the camera: its direction in her own frame
    const obj = BIRD.raven.object;
    _bv1.copy(G.camera.position); obj.worldToLocal(_bv1);                // model space (her left is +X, forward +Z)
    BIRD.bones.head.getWorldPosition(_bv2); obj.worldToLocal(_bv2);
    _bv1.sub(_bv2);
    L.turn = clamp(Math.atan2(_bv1.x, _bv1.z), -1.05, 1.05);
    L.nod = clamp(Math.atan2(_bv1.y, Math.hypot(_bv1.x, _bv1.z)), -0.35, 0.3) * 0.8;
    L.tilt = (Math.random() - 0.5) * 0.12;
    L.atCamera = true;
    L.until = now + 1.4 + Math.random() * 2.2;
  } else {
    L.turn = (Math.random() * 2 - 1) * 0.95;
    L.nod = -0.22 + Math.random() * 0.4;
    L.tilt = (Math.random() - 0.5) * 0.5;
    L.atCamera = false;
    L.until = now + 0.7 + Math.random() * 2.4;
  }
}

function onWingbeat(fn) { BIRD.beatListeners.push(fn); }
// she calls when she summons: beak opens, eyes flare
function birdCall() { BIRD.jawPulse = 0.7; BIRD.eyeFlare = 1.3; }

// ============================================================================
// 20 flight — the flight model.
//
// The stock model set speed toward one of three targets and applied a constant
// climb or sink. This keeps the game's own tuning numbers (CTX.tuning: glide,
// flap and dive speeds, yaw and pitch rates, lift and sink — read live, so they
// can still be retuned in the bundle) and layers real behaviour on top:
//   • bank leads the turn (she rolls in, then the turn tightens), and a hard
//     bank costs a little height and speed
//   • height and speed trade: a dive builds speed past the dive target, a steep
//     climb bleeds it
//   • every wingbeat is a pulse of lift and thrust, timed to the real power
//     stroke, so she surges and settles with each beat
//   • a stoop: fold the wings in a steep dive, drop faster, snap open on pull-out
//   • a stall: too slow with the nose high and she mushes forward and flaps
//   • nose-up attitude at low speed, small gust wobble, eased take-off/landing
//
// Sign conventions are the stock ones and are deliberately left alone: yaw
// increases toward the bird's left, positive roll lowers her right wing.
// ============================================================================

const FLY = {
  vs: 0,                 // climb rate from lift and sink (m/s)
  steer: 0, pitchCmd: 0,
  yawRate: 0, rollRate: 0, pitchRate: 0,
  aoa: 0, strokePitch: 0, gustRoll: 0, gustPitch: 0,
  autoFlapUntil: 0, avoid: 0, wasTucked: false,
  land0: null, touched: false, pushed: false,
  events: [],            // recent talon / wing-flare sounds (debug)
};

const FP = {
  bankMax: 0.92,          // rad of bank at full steering
  rollRateScale: 0.78,    // × tuning.bankLerp → how briskly she rolls (heavier than stock)
  turnDirect: 0.5,        // share of the turn rate available before the bank has built
  steerSmooth: 9, pitchSmooth: 10,
  gravity: 7.8,           // m/s² along the flight path (0.8 g: lively but not a simulator)
  spoolFlap: 2.1, spoolGlide: 1.6, spoolTucked: 1.1,   // stock approach rates toward the target speed
  quadDrag: 0.05, quadFrom: 26,
  maxDive: -0.85,         // stock floor was −0.72; a real stoop is steeper
  liftPulse: 0.34,        // m/s swing in climb rate across a wingbeat
  thrustPulse: 1.0,       // m/s² swing in acceleration across a wingbeat
  stallSpeed: 6.5,
  ceiling: 120,
  takeoffTimeScale: 0.92, // launch a touch slower: more mass
};

let _fe, _fv1, _fv2, _fq1;
function flyEvent(kind, s) { FLY.events.push({ at: UP.clock, kind, s }); if (FLY.events.length > 24) FLY.events.shift(); }
function setQuatYPR(q, yaw, pitch, roll) { _fe.set(-pitch, yaw, roll, 'YXZ'); return q.setFromEuler(_fe); }

function setupFlight() {
  const f = G.flight, raven = G.raven;
  _fe = new T.Euler(); _fv1 = new T.Vector3(); _fv2 = new T.Vector3(); _fq1 = new T.Quaternion();

  f.updateFlying = flyUpdate;
  f.updateTakeoff = takeoffUpdate;
  f.updateLanding = landingUpdate;
  // pitch and roll are eased to level by the updates above instead of snapping to zero
  f.writeOrientation = function () { setQuatYPR(this.quaternion, this.yaw, this.pitch, this.roll); };
  const stockPerched = f.updatePerched.bind(f);
  f.updatePerched = function (input) { stockPerched(input); FLY.vs = 0; BIRD.tuck = 0; BIRD.effort = damp(BIRD.effort, 0, 3, UP.dt || 0.016); };

  const stockRequestLand = f.requestLand.bind(f);
  f.requestLand = function () {
    const was = this.mode, y = this.yaw, p = this.pitch, r = this.roll;
    stockRequestLand();
    if (was === 'flying' && this.mode === 'landing') {
      FLY.land0 = { yaw: y, pitch: p, roll: r };
      this.yaw = y; this.pitch = p; this.roll = r;     // stock snaps to the perch heading; ease instead
      FLY.touched = false;
    }
  };
  const stockRequestTakeoff = f.requestTakeoff.bind(f);
  f.requestTakeoff = function () {
    const was = this.mode;
    stockRequestTakeoff();
    if (was === 'perched' && this.mode === 'takeoff') { FLY.vs = 0; FLY.pushed = false; }
  };

  // launch a little slower
  const tkClip = raven.actions.Takeoff.getClip();
  f.takeoffDuration = (tkClip.duration || 1.625) / FP.takeoffTimeScale;
  f.landDuration = raven.actions.Land.getClip().duration || 2.042;

  // keep her out of the tarns: the floor is the higher of ground and water
  const stockHeight = G.world.height.bind(G.world);
  G.world.height = function (x, z) { const h = stockHeight(x, z); return LAND.waterLevel > -1e5 ? Math.max(h, LAND.waterLevel + 1.0) : h; };
}

function flyUpdate(dt, input) {
  const f = this, K = CTX.tuning, raven = G.raven, now = UP.clock;
  if (input.land) f.requestLand();
  if (f.mode !== 'flying') return;

  // wings at work: the flap clip, or the tail of the take-off clip while it blends out
  const flapW = Math.max(raven.weight.Flap_Loop, raven.weight.Takeoff * 0.9);
  const pulse = FLAP.lift ? (flapCurve(FLAP.lift, flapPhase()) - 1) * raven.weight.Flap_Loop : 0;   // mean-zero; positive through the power stroke

  // ------------------------------------------------ steering: bank, then turn
  const yaw0 = f.yaw, pitch0 = f.pitch, roll0 = f.roll;
  FLY.steer = damp(FLY.steer, input.yaw, FP.steerSmooth, dt);
  const steer = FLY.steer;
  const aligned = Math.abs(steer) > 1e-3 ? clamp01((-f.roll * Math.sign(steer)) / FP.bankMax) : 0;
  const speedTurn = lerp(1, 0.82, smooth(K.flapSpeed, K.diveSpeed + 5, f.speed));   // wider turns at stoop speed
  const steerYaw = steer * K.yawRate * speedTurn * (FP.turnDirect + (1 - FP.turnDirect) * aligned) * dt;
  f.yaw += steerYaw;
  f.yaw += input.mouseDX * K.mouseYaw;
  // edge of the moor: lean for home before the hard wall at 210 m
  const rad = Math.hypot(f.position.x, f.position.z);
  if (rad > 178) f.yaw += wrapPi(Math.atan2(-f.position.x, -f.position.z) - f.yaw) * smooth(178, 206, rad) * 1.2 * dt;

  // ------------------------------------------------ pitch
  const lv = f.levelAssist ? 0.35 : 1;
  FLY.pitchCmd = damp(FLY.pitchCmd, input.pitch, FP.pitchSmooth, dt);
  f.pitch += FLY.pitchCmd * K.pitchRate * dt * lv;
  f.pitch -= input.mouseDY * K.mousePitch * lv;
  const steering = !f.levelAssist && (Math.abs(input.pitch) > 0.08 || Math.abs(input.yaw) > 0.08 || Math.abs(input.mouseDY) > 0.4 || Math.abs(input.mouseDX) > 0.4);
  if (f.levelAssist) f.pitch = damp(f.pitch, 0.05, 2.6, dt);
  else if (!steering) f.pitch = damp(f.pitch, input.flap ? K.pitchRestFlap : K.pitchRestGlide, 0.575, dt);
  const stall = smooth(FP.stallSpeed + 1.5, FP.stallSpeed - 2, f.speed);
  if (stall > 0 && f.pitch > -0.12) f.pitch -= stall * 1.2 * dt;                    // mush forward
  if (f.position.y > FP.ceiling) f.pitch = damp(f.pitch, Math.min(f.pitch, -0.06), 1.6 * smooth(FP.ceiling, FP.ceiling + 25, f.position.y), dt);
  // Ground. The nearer she is, the less nose-down she is allowed, so a dive
  // rounds out into a low skim instead of bouncing off an invisible floor.
  const fx = Math.sin(f.yaw), fz = Math.cos(f.yaw), px = f.position.x, pz = f.position.z;
  const margin = (f.levelAssist ? 2.4 : 1.3);
  const floorAhead = Math.max(f.heightAt(px, pz), f.heightAt(px + fx * f.speed * 0.35, pz + fz * f.speed * 0.35), f.heightAt(px + fx * f.speed * 0.8, pz + fz * f.speed * 0.8), f.heightAt(px + fx * 7, pz + fz * 7)) + margin;
  const clearance = f.position.y - floorAhead;
  const minPitch = lerp(0.22, FP.maxDive, smooth(0, 2 + f.speed * 0.42, clearance));
  FLY.avoid = clamp01((minPitch - f.pitch) * 4);
  f.pitch = clamp(Math.max(f.pitch, minPitch), FP.maxDive, K.maxPitch);

  // ------------------------------------------------ roll
  const otherYawRate = (wrapPi(f.yaw - yaw0) - steerYaw) / Math.max(dt, 1e-4);      // mouse + edge pull
  const rollTarget = clamp(-steer * FP.bankMax - otherYawRate * 0.48, -1.05, 1.05);
  f.roll = damp(f.roll, rollTarget, K.bankLerp * FP.rollRateScale, dt);
  const bankLoad = 1 / Math.cos(Math.min(Math.abs(f.roll), 1.1)) - 1;               // 0 level … ~1.2 at 63°

  // ------------------------------------------------ wings: flap, glide or stoop
  const diving = f.pitch < -0.4 && !input.flap;
  const tuckTarget = diving ? smooth(-0.4, -0.72, f.pitch) : 0;
  if (FLY.wasTucked && tuckTarget === 0 && BIRD.tuck > 0.4) { audioFlare(BIRD.tuck); flyEvent('flare', BIRD.tuck); }  // wings snap open
  FLY.wasTucked = tuckTarget > 0;
  BIRD.tuck = damp(BIRD.tuck, tuckTarget, tuckTarget > BIRD.tuck ? 3.2 : 6, dt);
  const wantFlap = input.flap || now < FLY.autoFlapUntil || f.speed < FP.stallSpeed + 0.8;

  // ------------------------------------------------ speed: target + gravity along the path
  const braking = input.brake && f.pitch > -0.38;
  const base = braking ? K.brakeSpeed : wantFlap ? K.flapSpeed : K.glideSpeed;
  const target = Math.max(base, lerp(base, K.diveSpeed, smooth(-0.1, -0.5, f.pitch)));
  const spool = lerp(wantFlap ? FP.spoolFlap : FP.spoolGlide, FP.spoolTucked, BIRD.tuck);
  let acc = spool * (target - f.speed) - FP.gravity * Math.sin(f.pitch);
  acc -= FP.quadDrag * Math.max(0, f.speed - FP.quadFrom) ** 2;
  acc -= 0.9 * bankLoad;
  acc += flapW * FP.thrustPulse * pulse;
  f.speed = clamp(f.speed + acc * dt, 2.5, 36);

  // ------------------------------------------------ climb and sink
  const gt = now * 0.33;
  const gustK = 0.45 + 0.55 * smooth(8, 22, f.speed);
  const gustLift = (vnoise2(gt, 3.1, 11) - 0.5) * 0.7 * gustK;
  let vsTarget = flapW * (K.flapLift - 0.2) - (1 - flapW) * K.glideSink;           // stock values at the two ends
  vsTarget -= K.glideSink * 1.8 * smooth(9.5, 4.5, f.speed);                         // slow flight sinks
  vsTarget -= K.glideSink * 0.9 * bankLoad;                                          // a banked wing lifts less
  vsTarget -= 1.4 * BIRD.tuck;                                                       // folded wings: she drops
  vsTarget += flapW * FP.liftPulse * pulse + gustLift;
  FLY.vs = damp(FLY.vs, vsTarget, 12, dt);

  f.writeOrientation();
  f.forward.set(0, 0, 1).applyQuaternion(f.quaternion);
  f.position.addScaledVector(f.forward, f.speed * dt);
  f.position.y += FLY.vs * dt;

  // ------------------------------------------------ the stock safety nets, kept as they were
  if (f.position.y < floorAhead) {
    f.pitch = Math.max(f.pitch, 0.22);
    f.position.y += (floorAhead - f.position.y) * Math.min(1, dt * 3.5);
  }
  const floor = f.heightAt(f.position.x, f.position.z);
  if (f.position.y < floor) { f.position.y = floor; FLY.vs = Math.max(FLY.vs, 0); }
  const p = Math.hypot(f.position.x, f.position.z);
  if (p > 210) { f.position.x *= 210 / p; f.position.z *= 210 / p; }

  // ------------------------------------------------ what the rest of the game reads
  f.flap01 = damp(f.flap01, wantFlap ? 1 : 0, 5.5, dt);
  const effort = clamp01(Math.max(f.pitch, 0) / 0.55 * 0.75 + 0.7 * smooth(12.5, 7, f.speed) + (now < FLY.autoFlapUntil ? 0.6 : 0));
  BIRD.effort = damp(BIRD.effort, effort, 3, dt);

  // rates and visual attitude for the pose layer
  const idt = 1 / Math.max(dt, 1e-4);
  FLY.yawRate = damp(FLY.yawRate, wrapPi(f.yaw - yaw0) * idt, 10, dt);
  FLY.rollRate = damp(FLY.rollRate, (f.roll - roll0) * idt, 10, dt);
  FLY.pitchRate = damp(FLY.pitchRate, (f.pitch - pitch0) * idt, 8, dt);
  FLY.aoa = damp(FLY.aoa, 0.2 * smooth(15, 6, f.speed) + 0.22 * clamp(FLY.pitchRate, 0, 0.8) - 0.05 * BIRD.tuck, 5, dt);
  FLY.strokePitch = damp(FLY.strokePitch, clamp(flapW * 0.03 * pulse, -0.04, 0.07), 18, dt);
  FLY.gustRoll = (vnoise2(gt * 1.3, 7.7, 5) - 0.5) * 0.07 * gustK;
  FLY.gustPitch = (vnoise2(gt * 1.1, 1.9, 9) - 0.5) * 0.035 * gustK;
}

// Take-off: the clip's own root motion (scaled to her new size) plus the stock
// forward/upward carry, with the nose easing up into the climb instead of
// snapping at hand-over.
function takeoffUpdate(dt, rootMotion) {
  const f = this, S = BIRD.scale;
  f.takeoffAge += dt;
  const n = f.takeoffAge / f.takeoffDuration;
  G.raven.actions.Takeoff.setEffectiveTimeScale(FP.takeoffTimeScale);
  _fv1.set(0, -0.003 * S, 0);
  const r = (rootMotion ? _fv2.copy(rootMotion) : _fv2.copy(_fv1)).sub(_fv1);
  r.applyQuaternion(setQuatYPR(_fq1, f.launchYaw, 0, 0));
  f.position.copy(f.origin).add(r);
  const o = smooth(0.32, 1, n);
  f.position.x += Math.sin(f.launchYaw) * o * 1.7 * S;
  f.position.z += Math.cos(f.launchYaw) * o * 1.7 * S;
  f.position.y += o * 0.95 * S;
  f.speed = o * 10;
  f.flap01 = clamp01(n * 1.2);
  f.yaw = f.launchYaw;
  f.pitch = 0.18 * smooth(0.55, 1, n);
  f.roll = 0;
  BIRD.effort = damp(BIRD.effort, 1, 6, dt);
  if (!FLY.pushed && n > 0.14) { FLY.pushed = true; audioTalons(0.7); flyEvent('talons', 0.7); }
  if (n >= 1) {
    f.mode = 'flying'; f.speed = 10.5; f.pitch = 0.18; f.flap01 = 0.8;
    FLY.vs = 2.2; FLY.autoFlapUntil = UP.clock + 1.1;      // carry the climb through the hand-over
    FLY.steer = 0; FLY.pitchCmd = 0;
  }
}

// Landing: stock path, but heading, pitch and bank ease in rather than snap.
function landingUpdate(dt, rootMotion) {
  const f = this, S = BIRD.scale;
  f.landAge += dt;
  const n = f.landAge / f.landDuration;
  _fv1.set(0, -0.0033 * S, 0);
  const r = (rootMotion ? _fv2.copy(rootMotion) : _fv2.copy(_fv1)).sub(_fv1);
  r.applyQuaternion(setQuatYPR(_fq1, f.perch.yaw, 0, 0));
  r.add(f.perch.position);
  if (n < 0.42) f.position.lerpVectors(f.landStart, r, smooth(0, 0.42, n)); else f.position.copy(r);
  const L = FLY.land0, e = smooth(0, 0.36, n);
  if (L) {
    f.yaw = L.yaw + wrapPi(f.perch.yaw - L.yaw) * e;
    f.pitch = L.pitch * (1 - e); f.roll = L.roll * (1 - e);
  } else { f.yaw = f.perch.yaw; f.pitch = 0; f.roll = damp(f.roll, 0, 5, dt); }
  f.speed = damp(f.speed, 2, 2, dt);
  f.flap01 = clamp01(1 - n) * 0.4;
  BIRD.effort = damp(BIRD.effort, 0.6, 4, dt);
  BIRD.tuck = damp(BIRD.tuck, 0, 8, dt);
  if (!FLY.touched && n > 0.615) { FLY.touched = true; audioTalons(1); flyEvent('talons', 1); }
  if (n >= 1) {
    f.mode = 'perched'; f.position.copy(f.perch.position); f.speed = 0; f.flap01 = 0;
    f.yaw = f.perch.yaw; f.pitch = 0; f.roll = 0; FLY.land0 = null;
  }
}

// ============================================================================
// 25 controls — left is left.
//
// The stock game steered backwards: A, Left, stick-left and mouse-left all
// swung Shion to her right. (A positive turn input turns her to her left, and
// the stock input gave "right" the positive sign.) The turn input is flipped
// here, once, where it is sampled, so that with "Invert horizontal" off — the
// default — pushing left banks her left and turns her left, on keys, stick
// and mouse alike. "Invert horizontal" still does what it says for the stick
// and the mouse. Vertical is untouched: it starts inverted (pull back to
// climb), as before.
//
// The meaning of "Invert horizontal" changed with this, so anyone who had
// switched it on to cancel the old behaviour would now be reversed again.
// The saved look settings are therefore put back to the defaults once
// (inverted vertical, plain horizontal); after that the two switches belong
// to the player again.
// ============================================================================

const LOOK_KEY = 'violet-flame-look', LOOK_MARK = 'violet-flame-look-v2';

function setupControls() {
  const input = G.input;
  const stockSample = input.sample;
  input.sample = function () {
    stockSample.call(this);
    this.yaw = -this.yaw;            // + is now "turn left" for A / Left / stick-left
    this.mouseDX = -this.mouseDX;    // and for a mouse moved left
  };

  let seen = false;
  try { seen = !!localStorage.getItem(LOOK_MARK); } catch (e) { return; }        // no storage: nothing was saved, the defaults already apply
  if (seen) return;
  try {
    localStorage.setItem(LOOK_MARK, '1');
    localStorage.setItem(LOOK_KEY, JSON.stringify({ invertVertical: true, invertHorizontal: false }));
  } catch (e) { warn('look settings', e); }
  input.invertVertical = true; input.invertHorizontal = false;
  const v = document.getElementById('invert-vertical'), h = document.getElementById('invert-horizontal');
  if (v) v.checked = true;
  if (h) h.checked = false;
}

// ============================================================================
// 30 camera — the chase camera, re-framed for a bigger bird.
//
// The stock camera eases toward a point behind her at a fixed rate, so at speed
// it trails several metres further back than its nominal distance and she
// shrinks to a speck. Here the target leads by most of that lag, the lens
// widens a little in a stoop, each wingbeat nudges the camera, and on the
// perch the camera sits low and close with the moon over her shoulder.
// ============================================================================

const CAM = {
  fovBase: 50, fov: 50, kick: 0, kickOut: 0,
  P: {
    dist: 3.15, distPerSpeed: 0.03, height: 1.02,
    lead: 0.68,              // share of the follow lag that is compensated
    lookAhead: 1.9,
    perch: { fwd: 1.6, side: -0.52, up: 0.07, lookUp: 0.17 },   // side < 0: on her right, where the stock camera sat
    fovPerch: -7, fovStoop: 6,
    swayPerch: 0.0016, swayFly: 0.0032,
  },
};
let _camV;
const STOCK_FOLLOW_RATE = 5.4;      // the stock chase lerp rate while flying (hard-coded in the bundle)

function setupCamera() {
  const chase = G.chase, cam = G.camera, S = BIRD.scale;
  _camV = new T.Vector3();
  CAM.fovBase = cam.fov; CAM.fov = cam.fov;
  cam.near = 0.12; cam.far = 3600; cam.updateProjectionMatrix();     // distant hills need the room

  chase.place = function (flight, spiritsOut) {
    const P = CAM.P;
    this.forward.set(0, 0, 1).applyQuaternion(flight.quaternion);
    this.right.set(1, 0, 0).applyQuaternion(flight.quaternion);       // (model +X: her left)
    const n = flight.position;
    if (flight.mode === 'perched') {
      // level heading only, so head-on framing does not tilt with her pose
      this.forward.set(Math.sin(flight.yaw), 0, Math.cos(flight.yaw));
      this.right.set(Math.cos(flight.yaw), 0, -Math.sin(flight.yaw));
      this.desired.copy(n).addScaledVector(this.forward, P.perch.fwd * S).addScaledVector(this.right, P.perch.side * S).addScaledVector(this.up, P.perch.up * S);
      this.lookTarget.copy(n).addScaledVector(this.up, P.perch.lookUp * S);
      return;
    }
    const v = Math.min(flight.speed, 30);
    const lead = flight.mode === 'flying' ? (P.lead * v) / STOCK_FOLLOW_RATE : 0;
    const dist = (spiritsOut ? P.dist - 0.3 : P.dist) + v * P.distPerSpeed - lead;
    const h = spiritsOut ? P.height - 0.18 : P.height;
    this.desired.copy(n).addScaledVector(this.forward, -dist).addScaledVector(this.up, h);
    this.lookTarget.copy(n).addScaledVector(this.forward, P.lookAhead + lead).addScaledVector(this.up, 0.2);
    // Leaving and regaining the stone, the stock camera cut straight through
    // her from the front view to the chase view. Swing round her side instead.
    let sweep = -1;
    if (flight.mode === 'takeoff') sweep = smooth(0.02, 0.62, flight.takeoffAge / flight.takeoffDuration);
    else if (flight.mode === 'landing') sweep = 1 - smooth(0.4, 0.98, flight.landAge / flight.landDuration);
    if (sweep >= 0 && sweep < 1) {
      const yaw = flight.mode === 'landing' ? flight.perch.yaw : flight.yaw;
      const az0 = Math.atan2(P.perch.side, P.perch.fwd);                   // where the perch camera sits, relative to her heading
      const az = lerp(az0, Math.PI * Math.sign(az0 || -1), sweep);         // … round that same side to dead astern
      const d = lerp(Math.hypot(P.perch.side, P.perch.fwd) * S, dist, sweep), hh = lerp(P.perch.up * S, h, sweep);
      _camV.set(Math.sin(yaw + az), 0, Math.cos(yaw + az));
      this.desired.copy(n).addScaledVector(_camV, d).addScaledVector(this.up, hh);
      _camV.copy(n).addScaledVector(this.up, P.perch.lookUp * S);
      this.lookTarget.lerpVectors(_camV, this.lookTarget, sweep);
    }
  };

  const stockUpdate = chase.update.bind(chase);
  chase.update = function (dt, flight, spiritsOut) {
    stockUpdate(dt, flight, spiritsOut);
    cameraPost(this, dt, flight);
  };

  onWingbeat((b) => { CAM.kick = Math.min(0.05, CAM.kick + 0.016 * b.strength); });
}

function cameraPost(chase, dt, flight) {
  const cam = G.camera, P = CAM.P, t = UP.clock;
  // keep the lens out of the water
  if (LAND.waterLevel > -1e5 && cam.position.y < LAND.waterLevel + 0.35) cam.position.y = LAND.waterLevel + 0.35;
  // each downstroke presses the camera down a touch, then it floats back
  CAM.kick = damp(CAM.kick, 0, 7, dt);
  CAM.kickOut = damp(CAM.kickOut, CAM.kick, 14, dt);
  cam.position.y -= CAM.kickOut;
  // lens: tighter on the perch, wider in a stoop
  const perched = flight.mode === 'perched';
  const summon = chase.blend || 0;
  const target = CAM.fovBase + (perched ? P.fovPerch : 0) * (1 - summon) + P.fovStoop * smooth(18, 29, flight.speed) + 2 * BIRD.tuck;
  CAM.fov = damp(CAM.fov, target, 2.6, dt);
  if (Math.abs(cam.fov - CAM.fov) > 0.01) { cam.fov = CAM.fov; cam.updateProjectionMatrix(); }
  // hand-held breathing
  const a = (perched ? P.swayPerch : P.swayFly * (0.5 + 0.5 * clamp01(flight.speed / 24))) * (1 - 0.7 * summon);
  cam.rotateX((vnoise2(t * 0.31, 0.5, 21) - 0.5) * 2 * a);
  cam.rotateY((vnoise2(t * 0.27, 4.5, 22) - 0.5) * 2 * a);
  cam.rotateZ((vnoise2(t * 0.19, 8.5, 23) - 0.5) * a);
}

// ============================================================================
// 40 audio — wingbeats and wind.
//
// The stock "flap" was a 90 ms hiss fired every 0.22 s while the flap key was
// held, unrelated to the wings. Now every real downstroke (detected from the
// wingtips, see 10 bird) plays one beat, built to read as a flap: a breath of
// air, one clean hit, and a short dark body behind it.
//
//   air     soft low-passed noise that swells for a few hundredths of a second
//           before the hit and dies away through the stroke: the moved air
//   slap    the hit itself: a noise burst with a bright edge a few milliseconds
//           long over a darker body that is gone in a few hundredths of a
//           second. The bursts are shaped sample by sample, once, from fixed
//           seeds, and scaled to the same peak, so every stroke has the same
//           clean front and its level is known exactly. This is also the part
//           a phone speaker can play (phones reproduce little under ~250 Hz).
//   whump   the depth: a pure tone falling from about 86 to 40 Hz with its
//           octave above it, blooming just behind the slap so the edge lands
//           first. It is a tone on purpose — noise this low is rumble, and a
//           distorted tone is a buzz.
//   breath  a faint rising hush on the recovery stroke
//
// A harder stroke is only a little louder; mostly it is bigger: lower, longer
// and brighter-edged. Apart from the edge of the slap there is almost nothing
// above 1 kHz, and nothing in the chain distorts: sustained bright, grainy
// noise is what makes a wingbeat sound like something being crunched. A short
// dark reverb gives it a little distance, a limiter on the master catches the
// loudest strokes, and a wind bed follows airspeed. The same code renders into
// an OfflineAudioContext for measurement (window.__violet.up.renderBeats).
// ============================================================================

const AUD = { kit: null, ready: false, windAcc: 0, played: 0 };

const AP = {
  bus: 0.8,                // overall level of everything in this section
  lead: 0.04,              // seconds of rising air before the hit
  slap: 0.44,              // peak level of the hit at full strength
  slapF: 320, slapLow: 150, slapDecay: 0.045, slapEdge: 0.8, edgeF: 900, slapRound: 2.2,
  whump: 0.36, whumpF0: 86, whumpF1: 40, whumpRise: 0.024, whumpDecay: 0.105, whump2: 0.2,
  air: 1.9, airTop: 520, airEnd: 260, airDecay: 0.34,
  breath: 0.03,
  reverb: 0.12,
  wind: 1.0,
  limAt: -6,               // limiter threshold, dB
  limiter: 1,              // 0 switches the limiter off (measurement only)
};

function setupAudio() {
  const audio = G.audio;
  audio.flap = function () {};                      // replaced by real wingbeats
  const stockStart = audio.start.bind(audio);
  audio.start = function () {
    const first = !this.ctx;
    stockStart();
    if (first && this.ctx) stage('audio.graph', () => {
      // put a limiter between the game's master and the speakers, and share it
      const ctx = this.ctx;
      const kit = buildAudioKit(ctx, ctx.destination);
      try { this.master.disconnect(); this.master.connect(kit.limiter); } catch (e) { warn('audio rewire', e); }
      buildWind(kit);
      AUD.kit = kit; AUD.ready = true;
    });
  };
  onWingbeat((beat) => { if (AUD.ready && AUD.kit.ctx.state === 'running') { playWingbeat(AUD.kit, beat, AUD.kit.ctx.currentTime + 0.004); AUD.played++; } });
}

function makeNoise(ctx, seconds, kind) {
  const n = Math.floor(ctx.sampleRate * seconds), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
  if (kind === 'white') { for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return buf; }
  if (kind === 'pink') {       // Paul Kellet's filter
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
    }
    return buf;
  }
  let last = 0;                // brown
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
  return buf;
}

// Wing "slaps": see the note at the top. Fourteen candidates are made and the six most solid kept
// (most energy for their peak, with the peak at the front), so no stroke gets a thin or double hit.
function makeSlaps(ctx) {
  const sr = ctx.sampleRate, n = Math.floor(sr * 0.3), kq = 1 / 0.7, cands = [];
  const svf = (fc) => { const g = Math.tan(Math.PI * Math.min(fc, sr * 0.45) / sr), a1 = 1 / (1 + g * (g + kq)); return [a1, g * a1, g * g * a1]; };
  const hp = svf(AP.slapLow), bp = svf(AP.edgeF), head = Math.floor(sr * 0.07);
  for (let c = 0; c < 14; c++) {
    const rnd = mulberry32(7001 + c * 97), body = new Float32Array(n), edge = new Float32Array(n);
    let a = 0, b = 0, e = 0, f = 0, p = 0, q = 0, pb = 0, pe = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      // body: low-passed noise that starts open and settles to the body frequency, held at constant power
      const fc = AP.slapF * (1 + 1.6 * Math.exp(-t / 0.02)), lp = svf(fc);
      let v3 = (rnd() * 2 - 1) - b, v1 = lp[0] * a + lp[1] * v3, v2 = b + lp[1] * a + lp[2] * v3;
      a = 2 * v1 - a; b = 2 * v2 - b;
      const y = v2 * Math.sqrt(AP.slapF / fc);
      v3 = y - f; v1 = hp[0] * e + hp[1] * v3; v2 = f + hp[1] * e + hp[2] * v3; e = 2 * v1 - e; f = 2 * v2 - f;
      body[i] = y - kq * v1 - v2;                  // high-passed: the lowest octaves belong to the whump
      // edge: mid-band noise, heard for a few milliseconds only
      v3 = (rnd() * 2 - 1) - q; v1 = bp[0] * p + bp[1] * v3; v2 = q + bp[1] * p + bp[2] * v3; p = 2 * v1 - p; q = 2 * v2 - q;
      edge[i] = v1;
      if (i < head) { pb += body[i] * body[i]; pe += v1 * v1; }
    }
    const ke = AP.slapEdge * Math.sqrt(pb / Math.max(1e-12, pe)), d = new Float32Array(n);
    let peak = 0, at = 0, sum = 0, front = 0;
    const nf = Math.floor(sr * 0.012);
    for (let i = 0; i < n; i++) {
      const t = i / sr, on = 1 - Math.exp(-t / 0.0012);
      d[i] = on * (body[i] * (0.82 * Math.exp(-t / AP.slapDecay) + 0.18 * Math.exp(-t / (AP.slapDecay * 2.6))) + ke * edge[i] * Math.exp(-t / 0.006));
      if (i < nf) front += d[i] * d[i];
    }
    // round off the few tallest spikes at the front, so the burst carries more body for its peak
    const r = AP.slapRound * Math.sqrt(front / nf);
    for (let i = 0; i < n; i++) {
      d[i] = r * Math.tanh(d[i] / r);
      if (Math.abs(d[i]) > peak) { peak = Math.abs(d[i]); at = i / sr; }
      if (i < head) sum += d[i] * d[i];
    }
    cands.push({ d, peak, at, crest: peak / Math.sqrt(sum / head) + (at > 0.012 ? 4 : 0) });
  }
  cands.sort((x, y) => x.crest - y.crest);
  return cands.slice(0, 6).map((c) => {
    const buf = ctx.createBuffer(1, n, sr), o = buf.getChannelData(0);
    for (let i = 0; i < n; i++) o[i] = c.d[i] / c.peak;
    return buf;
  });
}

function buildAudioKit(ctx, destination) {
  const kit = { ctx };
  kit.noise = { white: makeNoise(ctx, 2.0, 'white'), pink: makeNoise(ctx, 3.0, 'pink'), brown: makeNoise(ctx, 3.0, 'brown') };
  kit.slaps = makeSlaps(ctx); kit.slapAt = 0;
  const lim = ctx.createDynamicsCompressor();
  // A safety net, not a loudness machine: ordinary strokes sit at or just over its threshold, so it only leans
  // on the hardest ones, and its release is far slower than the lowest tone, so it cannot grind on the bass.
  lim.threshold.value = AP.limAt; lim.knee.value = 3; lim.ratio.value = 12; lim.attack.value = 0.002; lim.release.value = 0.14;
  if (!AP.limiter) { lim.threshold.value = 0; lim.knee.value = 0; lim.ratio.value = 1; }
  lim.connect(destination);
  kit.limiter = lim;
  kit.bus = ctx.createGain(); kit.bus.gain.value = AP.bus; kit.bus.connect(lim);
  // reverb: a short, dark, decaying noise burst as the impulse response — open ground, not a hall
  const sr = ctx.sampleRate, len = Math.floor(sr * 1.1), ir = ctx.createBuffer(2, len, sr), pre = Math.floor(sr * 0.018);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c); let lp = 0;
    for (let i = pre; i < len; i++) {
      const t = (i - pre) / sr;
      const w = (Math.random() * 2 - 1) * Math.exp(-t / 0.17) * (1 - Math.exp(-t / 0.004));
      lp += (w - lp) * 0.13;                   // ~1 kHz one-pole: the tail is dull
      d[i] = lp;
    }
  }
  kit.reverb = ctx.createConvolver(); kit.reverb.buffer = ir;
  kit.reverbIn = ctx.createGain(); kit.reverbIn.gain.value = AP.reverb;
  kit.reverbIn.connect(kit.reverb); kit.reverb.connect(kit.bus);
  return kit;
}

function noiseSource(kit, kind, t0, dur) {
  const s = kit.ctx.createBufferSource(); const b = kit.noise[kind];
  s.buffer = b; s.loop = true;
  s.start(t0, Math.random() * (b.duration - 0.05)); s.stop(t0 + dur);
  return s;
}

// One wingbeat. beat = { strength 0.15…1.3, dur: seconds of power stroke, mode }
// A harder stroke is a little louder, but mostly it is bigger: lower, longer and brighter-edged.
function playWingbeat(kit, beat, t0) {
  const ctx = kit.ctx, s = clamp(beat.strength, 0.15, 1.3), D = clamp(beat.dur || 0.22, 0.15, 0.34);
  const j = () => 1 + (Math.random() - 0.5) * 0.1;
  const out = kit.bus, wet = kit.reverbIn, lvl = Math.pow(s, 0.65), th = t0 + AP.lead;

  // --- air: swells into the hit, then falls away through the stroke
  {
    const tPeak = th + 0.006, tEnd = th + 1.9 * D + 0.3, A = Math.max(1e-4, AP.air * lvl);
    const src = noiseSource(kit, 'pink', t0, tEnd - t0);
    const hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    hp.type = 'highpass'; hp.frequency.value = 110; hp.Q.value = 0.5;
    lp.type = 'lowpass'; lp.Q.value = 0.7;
    lp.frequency.setValueAtTime(260, t0); lp.frequency.exponentialRampToValueAtTime((AP.airTop + 200 * s) * j(), tPeak); lp.frequency.exponentialRampToValueAtTime(AP.airEnd, th + 1.3 * D);
    g.gain.setValueAtTime(0.03 * A, t0); g.gain.exponentialRampToValueAtTime(A, tPeak); g.gain.setTargetAtTime(0.0001, tPeak, AP.airDecay * D);
    src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(out); g.connect(wet);
  }
  // --- slap: the hit. One prepared burst, a little lower for a harder stroke, its edge duller for a gentle one.
  {
    const src = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    kit.slapAt = (kit.slapAt + 1 + Math.floor(Math.random() * (kit.slaps.length - 1))) % kit.slaps.length;       // never the same burst twice running
    src.buffer = kit.slaps[kit.slapAt]; src.playbackRate.value = (1.05 - 0.08 * s) * j();
    lp.type = 'lowpass'; lp.Q.value = 0.5; lp.frequency.value = 600 + 1700 * s;
    g.gain.value = AP.slap * lvl;
    src.connect(lp); lp.connect(g); g.connect(out); g.connect(wet);
    src.start(th);
  }
  // --- whump: the depth, in step with the slap. A clean falling tone and its octave.
  {
    const amp = AP.whump * lvl * smooth(0.25, 0.5, s), f0 = AP.whumpF0 * (1.08 - 0.1 * s) * j(), tau = AP.whumpDecay * (0.8 + 0.3 * s);
    if (amp > 0.004) for (const [mult, share, len] of [[1, 1, 1], [2, AP.whump2, 0.6]]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f0 * mult, th); o.frequency.exponentialRampToValueAtTime(AP.whumpF1 * mult, th + 0.16);
      g.gain.setValueAtTime(0, th); g.gain.linearRampToValueAtTime(amp * share, th + AP.whumpRise); g.gain.setTargetAtTime(0, th + AP.whumpRise + 0.004, tau * len);
      o.connect(g); g.connect(out);
      o.start(th); o.stop(th + 0.8);
    }
  }
  // --- breath: the recovery stroke, barely there
  {
    const tb = th + 1.0 * D, src = noiseSource(kit, 'pink', tb, 0.36);
    const bp = ctx.createBiquadFilter(), g = ctx.createGain();
    bp.type = 'bandpass'; bp.Q.value = 0.8; bp.frequency.setValueAtTime(320, tb); bp.frequency.exponentialRampToValueAtTime(620, tb + 0.28);
    g.gain.setValueAtTime(0.0001, tb); g.gain.linearRampToValueAtTime(AP.breath * lvl, tb + 0.12); g.gain.linearRampToValueAtTime(0.0001, tb + 0.33);
    src.connect(bp); bp.connect(g); g.connect(out);
  }
}

// talons on stone: push-off and touch-down
function audioTalons(strength) {
  if (!AUD.ready || AUD.kit.ctx.state !== 'running') return;
  playTalons(AUD.kit, strength, AUD.kit.ctx.currentTime + 0.004);
}
function playTalons(kit, strength, t0) {
  const ctx = kit.ctx;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(96, t0); o.frequency.exponentialRampToValueAtTime(52, t0 + 0.11);
  g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.32 * strength, t0 + 0.008); g.gain.setTargetAtTime(0.0001, t0 + 0.02, 0.05);
  o.connect(g); g.connect(kit.bus); o.start(t0); o.stop(t0 + 0.4);
  const src = noiseSource(kit, 'white', t0, 0.12), bp = ctx.createBiquadFilter(), g2 = ctx.createGain();
  bp.type = 'bandpass'; bp.frequency.value = 2700; bp.Q.value = 2.2;
  g2.gain.setValueAtTime(0.0001, t0); g2.gain.linearRampToValueAtTime(0.07 * strength, t0 + 0.004); g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
  src.connect(bp); bp.connect(g2); g2.connect(kit.bus); g2.connect(kit.reverbIn);
}

// wings snapping open out of a stoop
function audioFlare(amount) {
  if (!AUD.ready || AUD.kit.ctx.state !== 'running') return;
  playFlare(AUD.kit, amount, AUD.kit.ctx.currentTime + 0.004);
}
function playFlare(kit, amount, t0) {
  const ctx = kit.ctx;
  const src = noiseSource(kit, 'pink', t0, 0.7), bp = ctx.createBiquadFilter(), g = ctx.createGain();
  bp.type = 'bandpass'; bp.Q.value = 0.7; bp.frequency.setValueAtTime(900, t0); bp.frequency.exponentialRampToValueAtTime(240, t0 + 0.5);
  g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.5 * amount, t0 + 0.07); g.gain.setTargetAtTime(0.0001, t0 + 0.1, 0.14);
  src.connect(bp); bp.connect(g); g.connect(kit.bus); g.connect(kit.reverbIn);
}

// Wind that follows airspeed: a hush on the stone, a roar in a stoop.
function buildWind(kit) {
  const ctx = kit.ctx;
  const mk = (kind, type, q) => {
    const s = ctx.createBufferSource(); s.buffer = kit.noise[kind]; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
    const g = ctx.createGain(); g.gain.value = 0.0001;
    s.connect(f); f.connect(g); g.connect(kit.bus); s.start();
    return { f, g };
  };
  kit.wind = { rush: mk('pink', 'bandpass', 0.55), low: mk('brown', 'lowpass', 0.5), grass: mk('white', 'bandpass', 0.8) };
  kit.wind.rush.f.frequency.value = 400; kit.wind.low.f.frequency.value = 160; kit.wind.grass.f.frequency.value = 3200;
}
function updateWind(dt) {
  if (!AUD.ready || !AUD.kit.wind) return;
  AUD.windAcc += dt; if (AUD.windAcc < 0.08) return; AUD.windAcc = 0;
  const kit = AUD.kit, f = G.flight;
  const v = f.mode === 'perched' ? 0 : f.speed;
  setWind(kit, kit.ctx.currentTime, v, UP.clock, clamp01(1 - (f.position.y - LAND.groundUnder) / 9));
}
// v: airspeed, clock: game time (for gusts), low: 1 near the ground … 0 high up
function setWind(kit, t, v, clock, low) {
  const w = kit.wind, k = clamp01((v - 3) / 26), gust = vnoise2(clock * 0.23, 2.2, 41), tc = 0.18;
  w.rush.g.gain.setTargetAtTime(AP.wind * (0.01 + 0.34 * Math.pow(k, 1.7)) * (0.85 + 0.3 * gust), t, tc);
  w.rush.f.frequency.setTargetAtTime(300 + 52 * v + 140 * gust, t, tc);
  w.low.g.gain.setTargetAtTime(AP.wind * (0.02 + 0.3 * Math.pow(k, 1.4)), t, tc);
  w.low.f.frequency.setTargetAtTime(120 + 9 * v, t, tc);
  // wind in the grass, heard when she is low and slow or on the stone
  w.grass.g.gain.setTargetAtTime(AP.wind * 0.014 * low * (0.35 + 0.65 * smooth(0.35, 0.8, gust)), t, 0.5);
}

// ============================================================================
// 50 sky — sky dome, moon, clouds, and the light they give.
//
// The stock sky was a sphere of radius 900 with the camera's far plane at 800,
// so the middle of every view showed a dark polygonal hole instead of sky. This
// dome is drawn at the far plane itself and can never be clipped.
//
// One GLSL function set (SKY_GLSL) describes the night: gradient, haze, moon,
// clouds. The dome draws it; the fog pass and the water borrow the same haze
// and moon so the horizon, the mist and the reflections agree; and the scene's
// image-based light is rendered from it, so the moon you see is the moon that
// glints in her eye.
// ============================================================================

const SKY = {
  ready: false,
  moonDir: null,                 // unit vector toward the moon
  moonAzimuth: -2.714, moonElevation: 0.36,   // set for the opening shot: over her shoulder on the first stone
  cloudCover: 0.47,
  noise: null, mesh: null, mat: null, uniforms: null,
  exposure: 1.25, moonIntensity: 3.5,
};

// Everything that reads the sky shares these uniforms.
const SKY_GLSL = /* glsl */ `
uniform vec3 uMoonDir;
uniform float uTime;
uniform float uCloudCover;
uniform sampler2D uNoise;

float skyHash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float skyFbm(vec2 uv) {
  float f = texture2D(uNoise, uv).r * 0.5;
  f += texture2D(uNoise, uv * 2.03 + vec2(0.31, 0.17)).g * 0.25;
  f += texture2D(uNoise, uv * 4.01 + vec2(0.73, 0.41)).r * 0.125;
  #if SKY_OCTAVES > 3
  f += texture2D(uNoise, uv * 8.07 + vec2(0.17, 0.69)).g * 0.0625;
  #endif
  #if SKY_OCTAVES > 4
  f += texture2D(uNoise, uv * 16.1 + vec2(0.57, 0.23)).r * 0.03125;
  #endif
  return f / 0.97;
}
// colour of the far air in direction d: what distance fades into
vec3 skyHaze(vec3 d) {
  float md = max(dot(normalize(vec3(d.x, max(d.y, 0.0) * 0.6, d.z)), uMoonDir), 0.0);
  vec3 c = vec3(0.036, 0.044, 0.078);
  c += vec3(0.085, 0.098, 0.150) * pow(md, 4.0);        // moonlight scattered forward
  c += vec3(0.016, 0.009, 0.030);                        // the game's violet, kept as a trace in the far air
  return c;
}
vec3 skyGradient(vec3 d) {
  float h = max(d.y, 0.0);
  float t = pow(1.0 - h, 2.7);
  vec3 zenith = vec3(0.0075, 0.0105, 0.027);
  vec3 col = mix(zenith, skyHaze(d), t);
  float md = max(dot(d, uMoonDir), 0.0);
  col += vec3(0.030, 0.036, 0.058) * pow(md, 3.0) * (1.0 - t);     // the wide aureole high up
  return col;
}
// moon disc; returns colour, writes coverage
vec3 skyMoon(vec3 d, out float disc, out float ang) {
  float md = dot(d, uMoonDir);
  ang = acos(clamp(md, -1.0, 1.0));
  const float R = 0.0245;                                // 1.4°: about five moon-widths, as a long lens draws it
  disc = smoothstep(R, R - 0.0011, ang);
  if (disc <= 0.0) return vec3(0.0);
  vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), uMoonDir));
  vec3 up = cross(uMoonDir, rt);
  vec2 q = vec2(dot(d, rt), dot(d, up)) / R;
  float limb = sqrt(max(0.0, 1.0 - dot(q, q)));
  float maria = smoothstep(0.44, 0.60, skyFbm(q * 0.21 + vec2(0.37, 0.62)));
  float rough = texture2D(uNoise, q * 0.9 + 0.3).b;
  vec3 surf = mix(vec3(1.0, 0.985, 0.94), vec3(0.50, 0.53, 0.60), maria * 0.85) * (0.82 + 0.3 * rough);
  surf *= 0.5 + 0.5 * pow(limb, 0.6);
  return surf * disc;
}
// broken cloud deck lit by the moon; rgb = colour, a = cover
vec4 skyClouds(vec3 d) {
  if (d.y < 0.012) return vec4(0.0);
  vec2 uv = d.xz / (d.y + 0.12);
  vec2 p = uv * 0.075 + uTime * vec2(0.0021, 0.0009);
  float warp = texture2D(uNoise, p * 0.55 + vec2(0.2, 0.6)).g;
  vec2 pw = p + warp * 0.2;
  float den = skyFbm(pw);
  float md = max(dot(d, uMoonDir), 0.0);
  float cov = uCloudCover + 0.06 * pow(md, 6.0);                    // a little clearer round the moon
  float a = smoothstep(cov, cov + 0.2, den);
  if (a <= 0.0) return vec4(0.0);
  vec2 mUv = uMoonDir.xz / (uMoonDir.y + 0.12);
  vec2 toMoon = normalize(mUv - uv + 1e-4);
  float den2 = skyFbm(pw + toMoon * 0.028);
  float lit = clamp((den - den2) * 5.0 + 0.45, 0.0, 1.0);          // edges that face the moon
  vec3 col = vec3(0.030, 0.036, 0.062) * (0.55 + 1.1 * lit);
  col += vec3(0.50, 0.56, 0.74) * pow(md, 16.0) * (1.0 - a * 0.7) * 1.2;   // silver lining
  col += vec3(0.085, 0.098, 0.150) * pow(md, 3.0) * (0.35 + 0.65 * lit);
  a *= smoothstep(0.012, 0.17, d.y);
  return vec4(col, a);
}
`;

function setupSky() {
  const g = G, tier = UP.tier, world = g.world, scene = g.scene, renderer = g.renderer;

  // ---- where the moon is
  const el = SKY.moonElevation, az = SKY.moonAzimuth;
  SKY.moonDir = new T.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).normalize();
  world.moonDirection.copy(SKY.moonDir);                 // the stock world aims its moon light along this

  _skyV2 = new T.Vector2();
  // ---- shared noise
  SKY.noise = makeNoiseTexture(256);
  SKY.uniforms = {
    uMoonDir: { value: SKY.moonDir }, uTime: { value: 0 }, uCloudCover: { value: SKY.cloudCover }, uNoise: { value: SKY.noise },
  };

  // ---- dome
  const mat = new T.ShaderMaterial({
    side: 1 /* BackSide */, depthWrite: false, fog: false,
    defines: { SKY_OCTAVES: tier.cloudOctaves, SKY_ENV: 0 },
    uniforms: Object.assign({ uPx: { value: 0.0009 }, uMoonGain: { value: 1.0 } }, SKY.uniforms),
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        #if SKY_ENV == 1
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #else
          vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);   // rotation only
          gl_Position = p.xyww;                                                   // pinned to the far plane
        #endif
      }`,
    fragmentShader: /* glsl */ `
      ${SKY_GLSL}
      uniform float uPx; uniform float uMoonGain;
      varying vec3 vDir;
      vec3 stars(vec3 d) {
        const float SC = 230.0;
        vec3 p = d * SC; vec3 c = floor(p); vec3 f = fract(p) - 0.5;
        float h = skyHash(c);
        if (h < 0.984) return vec3(0.0);
        float r = clamp(uPx * SC * 1.25, 0.06, 0.3);
        vec3 off = (vec3(skyHash(c + 1.7), skyHash(c + 5.3), skyHash(c + 9.1)) - 0.5) * (1.0 - 2.0 * r);
        float dist = length(f - off);
        float mag = pow(skyHash(c + 4.2), 7.0);
        float tw = 0.8 + 0.2 * sin(uTime * (1.3 + 3.0 * skyHash(c + 2.9)) + 60.0 * h);
        vec3 tint = mix(vec3(1.0, 0.85, 0.70), vec3(0.70, 0.83, 1.0), skyHash(c + 7.7));
        return smoothstep(r, r * 0.25, dist) * (0.10 + 2.4 * mag) * tw * tint;
      }
      void main() {
        vec3 d = normalize(vDir);
        vec3 col = skyGradient(d);
        float disc, ang;
        vec3 moon = skyMoon(d, disc, ang);
        vec4 cl = skyClouds(d);
        float clear = 1.0 - cl.a;
        // stars thin out toward the horizon and drown near the moon
        float starFade = smoothstep(0.02, 0.35, d.y) * (1.0 - smoothstep(0.30, 0.03, ang) * 0.85);
        #if SKY_ENV == 0
        col += stars(d) * starFade * clear * (1.0 - disc);
        // milky way
        float band = exp(-pow(dot(d, normalize(vec3(0.62, 0.35, -0.70))) * 3.1, 2.0));
        col += band * vec3(0.016, 0.017, 0.026) * (0.4 + 1.6 * skyFbm(d.xz * 1.3 + d.y)) * clear * smoothstep(0.0, 0.3, d.y);
        #endif
        // moon: disc, then the glow it throws into thin air and thin cloud
        col = mix(col, moon * 0.95 * uMoonGain, disc * (1.0 - cl.a * 0.9));
        float glow = 0.34 * exp(-ang * 30.0) + 0.10 * exp(-ang * 8.5) + 0.026 * exp(-ang * 2.6);
        col += vec3(0.72, 0.80, 1.0) * glow * (1.0 + 1.2 * cl.a);
        col = mix(col, cl.rgb, cl.a);
        // haze low on the horizon; ground colour below it (only seen by the image-based light)
        col = mix(col, skyHaze(d), smoothstep(0.11, -0.01, d.y) * 0.9);
        #if SKY_ENV == 1
        col = mix(col, vec3(0.010, 0.011, 0.013), smoothstep(0.0, -0.08, d.y));
        #endif
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  mat.toneMapped = false;                               // tone mapping happens once, in the final grade pass
  const dome = new T.Mesh(new T.SphereGeometry(1, 48, 24), mat);
  dome.frustumCulled = false; dome.renderOrder = 900; dome.name = 'violet-sky';
  dome.onBeforeRender = function (r, s, camera) {
    // keep stars about a pixel and a quarter wide whatever the lens or resolution
    const h = r.getDrawingBufferSize(_skyV2).y;
    mat.uniforms.uPx.value = ((camera.fov || 50) * Math.PI / 180) / Math.max(1, h);
  };
  scene.add(dome);
  SKY.mesh = dome; SKY.mat = mat;
  if (world.sky) world.sky.visible = false;             // stock dome
  for (const m of world.mist || []) m.visible = false;  // stock dark mist cards; fog now comes from the fog pass
  scene.background = new T.Color(0.012, 0.014, 0.024);

  // ---- image-based light from this same sky
  stage('sky.env', () => {
    const envMat = mat.clone();
    envMat.defines = { SKY_OCTAVES: 3, SKY_ENV: 1 };
    envMat.uniforms = Object.assign({ uPx: { value: 0.004 }, uMoonGain: { value: 2.5 } }, SKY.uniforms);   // brighter disc: it is the catch-light
    envMat.side = 1; envMat.depthWrite = true; envMat.needsUpdate = true;
    const envScene = new T.Scene();
    const envDome = new T.Mesh(new T.SphereGeometry(40, 32, 16), envMat);
    envScene.add(envDome);
    const pm = new T.PMREMGenerator(renderer);
    const rt = pm.fromScene(envScene, 0, 0.1, 100);
    scene.environment = rt.texture;
    scene.environmentIntensity = 1.0;
    pm.dispose(); envMat.dispose(); envDome.geometry.dispose();
    SKY.envTarget = rt;
  });

  // ---- lights
  // moon: key light. Cool white; the colour of the scene comes from the air, not the lamp.
  const moon = world.moon;
  moon.color.setRGB(0.74, 0.82, 1.0); moon.intensity = SKY.moonIntensity;
  const sm = tier.shadowMap;
  if (moon.shadow.mapSize.x !== sm) { moon.shadow.mapSize.set(sm, sm); if (moon.shadow.map) { moon.shadow.map.dispose(); moon.shadow.map = null; } }
  const ext = tier.name === 'high' ? 30 : 24;
  Object.assign(moon.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 2, far: 110 });
  moon.shadow.camera.updateProjectionMatrix();
  moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.04;
  // the stock violet "rim" light becomes a faint kicker from the side away from the moon
  const rim = world.rim;
  rim.color.setRGB(0.50, 0.48, 0.90); rim.intensity = 0.55;
  // sky fill: most ambient light now comes from the image-based light
  scene.traverse((o) => { if (o.isHemisphereLight) { o.color.setRGB(0.12, 0.16, 0.30); o.groundColor.setRGB(0.020, 0.020, 0.024); o.intensity = 0.45; } });
  renderer.toneMappingExposure = SKY.exposure;

  SKY.ready = true;
}

let _skyV2 = null;
function updateSky(dt) {
  if (!SKY.ready) return;
  SKY.uniforms.uTime.value += dt;
  // the stock world puts its rim light at a fixed offset; move it opposite the moon
  const w = G.world, p = G.flight.position, m = SKY.moonDir;
  w.rim.position.set(p.x - m.x * 30 + m.z * 12, p.y + 16, p.z - m.z * 30 - m.x * 12);
  w.rim.target.position.copy(p); w.rim.target.updateMatrixWorld();
}

// Tileable RGBA noise: R,G = cloud-like fbm, B = ridged detail, A = fine grain.
function makeNoiseTexture(N) {
  const data = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N, i = (y * N + x) * 4;
      data[i] = Math.round(clamp01(fbm2(u * 4, v * 4, 5, 3, 4)) * 255);
      data[i + 1] = Math.round(clamp01(fbm2(u * 5, v * 5, 5, 71, 5)) * 255);
      data[i + 2] = Math.round(clamp01(ridged2(u * 6, v * 6, 4, 19, 6)) * 255);
      data[i + 3] = Math.round(vnoise2(u * 32, v * 32, 43, 32) * 255);
    }
  }
  const t = new T.DataTexture(data, N, N);
  t.wrapS = t.wrapT = 1000;            // RepeatWrapping
  t.magFilter = 1006; t.minFilter = 1008;   // Linear, LinearMipmapLinear
  t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

// ============================================================================
// 60 land — the moor itself.
//
// Stock: one 500 m plane at 4 m per quad with a flat grey material, nine
// truncated cones for stones, nothing beyond the fog. Here, on the same height
// function (so flight and collision are unchanged):
//   • terrain re-meshed at ~2 m with real shading, running out to hills 2.5 km off
//   • a shallow tarn in the hollow the stones stand in, mirroring sky and moon
//   • the nine stones rebuilt as weathered menhirs (same places, same perch
//     heights), a few more around the water, and scattered boulders
//   • moor grass around the camera, moving in the wind and flattened by her wingbeats
// A baked height/cover map ties these together: grass stands on it, water
// reads its depth from it, stones and water clear the grass through it.
// ============================================================================

const LAND = {
  waterLevel: -1e9,          // set in setupLand; the flight floor and camera read it
  groundUnder: 0,            // terrain height under the bird (for sound and grass wash)
  HM: 260, HN: 512,          // height map: ±HM metres at HN² texels
  hmap: null, hmapTex: null,
  stones: [],                // { x, z, top, radius } — also used as flight obstacles
  uniforms: null,
  grass: null, water: null, terrain: null,
  wash: 0, washPos: null,    // wingbeat downwash on the grass / water
  rings: [],                 // ripple rings on the water
};

const LP = {
  waterLevel: -1.7,
  grassBase: [0.045, 0.058, 0.030], grassTip: [0.125, 0.135, 0.078], heathTint: [0.085, 0.060, 0.072], straw: [0.200, 0.170, 0.105],
  peat: [0.020, 0.017, 0.014], rock: [0.060, 0.062, 0.066],
  windDir: [0.83, 0.56], windSpeed: 1.0,
};

// height of the land as drawn: stock height, a deepened tarn bed, and hills beyond the moor
function landHeight(x, z) {
  let h = CTX.heightAt(x, z);
  const wl = LAND.waterLevel;
  if (h < wl) h = wl - (wl - h) * 2.4;
  const r = Math.hypot(x, z);
  if (r > 240) {
    const k = smooth(240, 900, r), far = smooth(2600, 1900, r);
    const th = Math.atan2(x, z);
    const amp = 150 + 230 * fbm2(Math.cos(th) * 1.7 + 4.1, Math.sin(th) * 1.7 + 2.3, 3, 77);
    const ridge = ridged2(x / 760 + 11.3, z / 760 + 5.7, 5, 131);
    const roll = fbm2(x / 260 + 3.3, z / 260 + 8.1, 3, 57) - 0.5;
    h += k * far * (amp * Math.pow(ridge, 1.6) * smooth(380, 1500, r) + 26 * roll) + k * 0.035 * (r - 240) * far;
  }
  return h;
}
// bilinear read of the baked height map (inside ±HM)
function hmapAt(x, z) {
  const N = LAND.HN, HM = LAND.HM, fx = ((x + HM) / (2 * HM)) * N - 0.5, fz = ((z + HM) / (2 * HM)) * N - 0.5;
  const x0 = clamp(Math.floor(fx), 0, N - 2), z0 = clamp(Math.floor(fz), 0, N - 2), tx = clamp01(fx - x0), tz = clamp01(fz - z0);
  const a = LAND.hmap, i = z0 * N + x0;
  return lerp(lerp(a[i], a[i + 1], tx), lerp(a[i + N], a[i + N + 1], tx), tz);
}

function setupLand() {
  const g = G, scene = g.scene, tier = UP.tier;
  LAND.waterLevel = LP.waterLevel;
  LAND.washPos = new T.Vector3();

  // ---- take the stock ground and stones out
  const stockStones = [];
  for (const o of scene.children.slice()) {
    if (!o.isMesh || !o.geometry) continue;
    if (o.geometry.type === 'PlaneGeometry' && o.material && o.material.vertexColors) { scene.remove(o); o.geometry.dispose(); }
    else if (o.geometry.type === 'CylinderGeometry') { stockStones.push(o); scene.remove(o); }
  }

  stage('land.stones.plan', () => planStones(stockStones));
  stage('land.heightmap', bakeHeightMap);
  LAND.uniforms = {
    uHmap: { value: LAND.hmapTex }, uHM: { value: LAND.HM }, uWaterLevel: { value: LAND.waterLevel },
    uDetail: { value: null }, uWind: { value: new T.Vector2(LP.windDir[0], LP.windDir[1]) },
    uBird: { value: new T.Vector3() }, uWash: { value: 0 },
  };
  stage('land.detail', () => { LAND.uniforms.uDetail.value = makeDetailTexture(256); });
  stage('land.terrain', buildTerrain);
  stage('land.stones', buildStones);
  stage('land.rocks', buildRocks);
  if (tier.water) stage('land.water', buildWater);
  if (tier.grass > 0) stage('land.grass', buildGrass);
  for (const s of stockStones) { if (s.geometry) s.geometry.dispose(); }

  // stones are solid to her now (the stock floor only knew the five perches)
  const lower = g.world.height.bind(g.world);
  g.world.height = function (x, z) {
    let h = lower(x, z);
    for (const s of LAND.stones) { const d = Math.hypot(x - s.x, z - s.z); if (d < s.radius + 0.9) h = Math.max(h, s.top + 0.85); }
    return h;
  };

  onWingbeat((b) => {
    const f = g.flight, above = f.position.y - LAND.groundUnder;
    LAND.wash = Math.max(LAND.wash, b.strength * clamp01(1.25 - above / 7));
    LAND.washPos.copy(f.position);
    // ripples when she beats low over water
    const overWater = LAND.groundUnder <= LAND.waterLevel + 0.02;
    if (LAND.water && UP.tier.ripples && overWater && f.position.y - LAND.waterLevel < 4.5) {
      LAND.rings.push({ x: f.position.x, z: f.position.z, t: UP.clock, s: b.strength * clamp01(1.2 - (f.position.y - LAND.waterLevel) / 4.5) });
      if (LAND.rings.length > 4) LAND.rings.shift();
    }
  });
}

function updateLand(dt) {
  if (!LAND.uniforms) return;
  const f = G.flight, u = LAND.uniforms;
  LAND.groundUnder = Math.max(CTX.heightAt(f.position.x, f.position.z), LAND.waterLevel);
  LAND.wash = damp(LAND.wash, 0, 3.2, dt);
  u.uWash.value = LAND.wash; u.uBird.value.copy(LAND.washPos);
  if (LAND.grass) {
    // keep the grass patch under what the camera is looking at
    const cam = G.camera, R = LAND.grass.radius;
    cam.getWorldDirection(_landV);
    const k = Math.hypot(_landV.x, _landV.z) || 1;
    LAND.grass.uniforms.uCenter.value.set(cam.position.x + (_landV.x / k) * R * 0.62, cam.position.z + (_landV.z / k) * R * 0.62);
  }
  if (LAND.water) {
    const wu = LAND.water.uniforms, now = UP.clock;
    for (let i = 0; i < 4; i++) { const r = LAND.rings[i]; if (r) wu.uRings.value[i].set(r.x, r.z, now - r.t, r.s); else wu.uRings.value[i].set(0, 0, 99, 0); }
  }
}
let _landV = null;

// --------------------------------------------------------------- height + cover map
function bakeHeightMap() {
  const N = LAND.HN, HM = LAND.HM, cell = (2 * HM) / N;
  const h = new Float32Array(N * N), cover = new Float32Array(N * N);
  for (let j = 0; j < N; j++) {
    const z = -HM + (j + 0.5) * cell;
    for (let i = 0; i < N; i++) {
      const x = -HM + (i + 0.5) * cell, k = j * N + i;
      const y = landHeight(x, z); h[k] = y;
      // where grass grows: patchy, thinning on the driest knolls, none in the water
      let c = smooth(0.30, 0.52, fbm2(x * 0.045 + 9.1, z * 0.045 + 2.7, 3, 23)) * (0.55 + 0.45 * smooth(0.25, 0.6, fbm2(x * 0.011, z * 0.011, 2, 5)));
      c *= smooth(LAND.waterLevel + 0.03, LAND.waterLevel + 0.22, y);
      cover[k] = c;
    }
  }
  // clear the ground around every stone
  for (const s of LAND.stones) {
    const r = s.radius + 0.55, i0 = Math.floor((s.x - r + HM) / cell), i1 = Math.ceil((s.x + r + HM) / cell), j0 = Math.floor((s.z - r + HM) / cell), j1 = Math.ceil((s.z + r + HM) / cell);
    for (let j = Math.max(0, j0); j <= Math.min(N - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(N - 1, i1); i++) {
      const d = Math.hypot(-HM + (i + 0.5) * cell - s.x, -HM + (j + 0.5) * cell - s.z);
      cover[j * N + i] *= smooth(s.radius + 0.05, r, d);
    }
  }
  LAND.hmap = h; LAND.cover = cover;
  const data = new Uint16Array(N * N * 2);
  for (let k = 0; k < N * N; k++) { data[k * 2] = T.DataUtils.toHalfFloat(h[k]); data[k * 2 + 1] = T.DataUtils.toHalfFloat(cover[k]); }
  const tex = new T.DataTexture(data, N, N, 1030 /* RGFormat */, 1016 /* HalfFloatType */);
  tex.magFilter = 1006; tex.minFilter = 1006; tex.wrapS = tex.wrapT = 1001; tex.generateMipmaps = false; tex.needsUpdate = true;
  LAND.hmapTex = tex;
}

// Tileable detail: RG = ground normal (xz), B = ground height, A = rock height (ridged, cracked)
function makeDetailTexture(N) {
  const ht = new Float32Array(N * N), rk = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N;
    // tussocky: clumps with fine streaks
    const clump = fbm2(u * 6, v * 6, 3, 201, 6), fine = fbm2(u * 28, v * 28, 3, 207, 28), tuft = ridged2(u * 12, v * 12, 3, 211, 12);
    ht[y * N + x] = clump * 0.55 + tuft * 0.3 + fine * 0.25;
    const crack = Math.abs(fbm2(u * 5, v * 5, 4, 301, 5) - 0.5);
    rk[y * N + x] = ridged2(u * 7, v * 7, 4, 311, 7) * 0.55 + fbm2(u * 24, v * 24, 3, 317, 24) * 0.35 - smooth(0.035, 0.0, crack) * 0.22;
  }
  const data = new Uint8Array(N * N * 4);
  const at = (a, x, y) => a[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (at(ht, x + 1, y) - at(ht, x - 1, y)) * 3.2, dy = (at(ht, x, y + 1) - at(ht, x, y - 1)) * 3.2;
    const i = (y * N + x) * 4;
    data[i] = Math.round(clamp01(0.5 - dx * 0.5) * 255); data[i + 1] = Math.round(clamp01(0.5 - dy * 0.5) * 255);
    data[i + 2] = Math.round(clamp01(ht[y * N + x]) * 255); data[i + 3] = Math.round(clamp01(rk[y * N + x] + 0.2) * 255);
  }
  const t = new T.DataTexture(data, N, N);
  t.wrapS = t.wrapT = 1000; t.magFilter = 1006; t.minFilter = 1008; t.generateMipmaps = true; t.anisotropy = Math.min(4, G.renderer.capabilities.getMaxAnisotropy()); t.needsUpdate = true;
  return t;
}

// --------------------------------------------------------------- terrain
function buildTerrain() {
  const tier = UP.tier, N = tier.terrainSeg, DH = 264, s0 = (2 * DH) / N;
  // grid lines: even inside ±DH, then stretching out to the hills
  const inner = []; for (let i = 0; i <= N; i++) inner.push(-DH + i * s0);
  const outer = []; let p = DH, s = s0;
  while (p < 2600) { s *= 1.07; p += s; outer.push(p); }
  const lines = [...outer.slice().reverse().map((v) => -v), ...inner, ...outer], M = lines.length;
  const pos = new Float32Array(M * M * 3), nor = new Float32Array(M * M * 3), hh = new Float32Array(M * M);
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const x = lines[i], z = lines[j];
    const inside = Math.abs(x) < LAND.HM - 1.5 && Math.abs(z) < LAND.HM - 1.5;
    hh[j * M + i] = inside ? hmapAt(x, z) : landHeight(x, z);
  }
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const k = (j * M + i) * 3, x = lines[i], z = lines[j];
    pos[k] = x; pos[k + 1] = hh[j * M + i]; pos[k + 2] = z;
    const i0 = Math.max(0, i - 1), i1 = Math.min(M - 1, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(M - 1, j + 1);
    const dx = (hh[j * M + i1] - hh[j * M + i0]) / (lines[i1] - lines[i0]), dz = (hh[j1 * M + i] - hh[j0 * M + i]) / (lines[j1] - lines[j0]);
    const l = 1 / Math.hypot(dx, 1, dz);
    nor[k] = -dx * l; nor[k + 1] = l; nor[k + 2] = -dz * l;
  }
  const idx = new Uint32Array((M - 1) * (M - 1) * 6); let q = 0;
  for (let j = 0; j < M - 1; j++) for (let i = 0; i < M - 1; i++) {
    const a = j * M + i, b = a + 1, c = a + M, d = c + 1;
    idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
  geo.setIndex(new T.BufferAttribute(idx, 1));
  geo.computeBoundingSphere();

  const mat = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.95, metalness: 0.0 });
  mat.specularIntensity = 0.22;                     // a sward glints a little against the moon; it is not a mirror
  mat.envMapIntensity = 1.0;
  const U = LAND.uniforms;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uNoise: SKY.uniforms ? SKY.uniforms.uNoise : { value: null }, uDetail: U.uDetail, uHmap: U.uHmap, uHM: U.uHM, uWaterLevel: U.uWaterLevel });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos; varying vec3 vWNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNormal = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos; varying vec3 vWNormal;
        uniform sampler2D uNoise; uniform sampler2D uDetail; uniform sampler2D uHmap; uniform float uHM; uniform float uWaterLevel;
        float landWet; float landDist;`)
      .replace('#include <map_fragment>', /* glsl */ `
        vec2 wp = vWPos.xz;
        landDist = length(vViewPosition);
        float n1 = texture2D(uNoise, wp * 0.0037).r;
        float n2 = texture2D(uNoise, wp * 0.019).g;
        float n3 = texture2D(uNoise, wp * 0.083).r;
        vec4 det = texture2D(uDetail, wp * 0.42);
        vec4 det2 = texture2D(uDetail, wp * 0.061);
        float slope = clamp(1.0 - vWNormal.y, 0.0, 1.0);
        vec2 huv = (wp + uHM) / (2.0 * uHM);
        float inMap = step(0.0, huv.x) * step(huv.x, 1.0) * step(0.0, huv.y) * step(huv.y, 1.0);
        float cover = mix(0.75, texture2D(uHmap, huv).g, inMap);
        float heath = smoothstep(0.40, 0.66, n2 + (n1 - 0.5) * 0.5);
        vec3 grassC = vec3(${LP.grassBase.map((v, i) => ((v + LP.grassTip[i]) * 0.5).toFixed(4)).join(', ')});
        vec3 heathC = vec3(${LP.heathTint.map((v, i) => ((v + LP.grassBase[i]) * 0.5).toFixed(4)).join(', ')});
        vec3 alb = mix(grassC, heathC, heath * 0.7);
        // winter moor: drifts of bleached grass among the green and the heather
        float straw = smoothstep(0.50, 0.72, texture2D(uNoise, wp * 0.0091 + 0.37).g + (n3 - 0.5) * 0.25) * (1.0 - heath * 0.8);
        alb = mix(alb, vec3(${LP.straw.join(', ')}), straw * 0.7);
        alb *= 0.7 + 0.6 * det.b * (0.5 + 0.5 * det2.b);
        float bare = clamp((1.0 - cover) * 0.9 + smoothstep(0.10, 0.34, slope) + smoothstep(0.62, 0.8, n3) * 0.35, 0.0, 1.0);
        vec3 bareC = mix(vec3(${LP.peat.join(', ')}), vec3(${LP.rock.join(', ')}), smoothstep(0.16, 0.42, slope + (n3 - 0.5) * 0.2));
        alb = mix(alb, bareC * (0.7 + 0.6 * det.a), bare);
        // far hills: bare rock and scree above the grass line
        float high = smoothstep(18.0, 70.0, vWPos.y + (n1 - 0.5) * 30.0);
        alb = mix(alb, vec3(${LP.rock.join(', ')}) * (0.4 + 0.5 * n2), high);
        // wet margin by the water
        landWet = smoothstep(uWaterLevel + 0.38, uWaterLevel + 0.04, vWPos.y) * inMap;
        alb *= mix(1.0, 0.42, landWet);
        diffuseColor.rgb = alb;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(0.95, 0.3, landWet);')
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
        {
          float fade = 1.0 - smoothstep(30.0, 150.0, landDist);
          vec2 d1 = (texture2D(uDetail, vWPos.xz * 0.42).rg - 0.5) * 1.5 * fade;
          vec2 d2 = (texture2D(uDetail, vWPos.xz * 0.061).rg - 0.5) * 1.1 * (1.0 - smoothstep(150.0, 600.0, landDist));
          vec2 d3 = (texture2D(uDetail, vWPos.xz * 0.0071).rg - 0.5) * 0.6;
          vec2 dd = (d1 + d2 + d3) * (1.0 - 0.75 * landWet);
          normal = normalize(normal + mat3(viewMatrix) * vec3(dd.x, 0.0, dd.y));
        }`);
  };
  mat.customProgramCacheKey = () => 'violet-terrain-1';
  const mesh = new T.Mesh(geo, mat);
  mesh.receiveShadow = true; mesh.castShadow = false; mesh.name = 'violet-terrain'; mesh.frustumCulled = false;
  G.scene.add(mesh);
  LAND.terrain = mesh;
  LAND.terrainInfo = { lines: M, verts: M * M, tris: idx.length / 3 };
}

// --------------------------------------------------------------- stones
// Keep every stock stone where it was (the five perches keep their exact top
// height), and add a few more around the tarn.
function planStones(stock) {
  const world = G.world, list = [];
  for (const m of stock) {
    const p = m.geometry.parameters, x = m.position.x, z = m.position.z, base = m.position.y - p.height / 2;
    const perch = world.perches.find((q) => Math.abs(q.x - x) < 0.01 && Math.abs(q.z - z) < 0.01) || null;
    // a little slimmer than the stock cones, so the stone she stands on does not fill the frame
    list.push({ x, z, base, height: p.height, rTop: p.radiusTop * 0.8, rBot: p.radiusBottom * 0.8, perch, seed: list.length + 1 });
  }
  // extra stones: [x, z, height, girth, lean]
  const extra = [[-5.5, -10.5, 1.5, 0.5, 0.1], [6.5, -14.5, 1.9, 0.55, -0.06], [-3.5, 9.5, 1.15, 0.6, 0.0], [12.5, 3.5, 0.9, 0.7, 0.35], [15.0, -24.0, 2.3, 0.6, 0.04], [-36.5, -3.0, 1.7, 0.55, -0.12], [-12.0, 34.5, 1.3, 0.65, 0.2], [1.5, -41.0, 2.6, 0.7, 0.05], [29.0, -15.0, 1.2, 0.8, 0.5]];
  for (const [x, z, h, girth, lean] of extra) {
    const ground = CTX.heightAt(x, z);
    if (ground < LP.waterLevel + 0.06) continue;
    list.push({ x, z, base: ground, height: h, rTop: girth * 0.72, rBot: girth * 1.05, perch: null, lean, seed: list.length + 1 });
  }
  LAND.stonePlan = list;
  LAND.stones = list.map((s) => ({ x: s.x, z: s.z, top: s.base + s.height, radius: Math.max(s.rTop, s.rBot) }));
}

function buildStones() {
  const tier = UP.tier, seg = tier.stoneSeg, hseg = Math.round(seg * 0.6);
  const mat = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0.0, vertexColors: true });
  mat.specularIntensity = 0.32;                     // rough stone: little sheen even when the moon rakes across it
  const U = LAND.uniforms;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uDetail: U.uDetail });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos; varying vec3 vWNormal;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          mat3 im3 = mat3(instanceMatrix);
          vec3 on3 = objectNormal / vec3(dot(im3[0], im3[0]), dot(im3[1], im3[1]), dot(im3[2], im3[2]));
          vWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz; vWNormal = normalize(mat3(modelMatrix) * im3 * on3);
        #else
          vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNormal = normalize(mat3(modelMatrix) * objectNormal);
        #endif`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos; varying vec3 vWNormal; uniform sampler2D uDetail;\nvec3 rockBlend; vec4 rockTap(float sc) { return texture2D(uDetail, vWPos.zy * sc) * rockBlend.x + texture2D(uDetail, vWPos.xz * sc) * rockBlend.y + texture2D(uDetail, vWPos.xy * sc) * rockBlend.z; }')
      .replace('#include <map_fragment>', /* glsl */ `
        vec3 wN = normalize(vWNormal);
        rockBlend = pow(abs(wN), vec3(4.0)); rockBlend /= (rockBlend.x + rockBlend.y + rockBlend.z);
        vec4 rk = rockTap(0.9); vec4 rk2 = rockTap(0.21);
        diffuseColor.rgb *= 0.32 + 1.15 * rk.a * (0.45 + 0.8 * rk2.a);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(0.98 - 0.3 * rk.a, 0.5, 1.0);')
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
        {
          // triplanar bump from the rock height in the detail texture
          float h0 = rk.a + rk2.a * 0.8;
          vec3 pdx = dFdx(vWPos), pdy = dFdy(vWPos);
          float hx = dFdx(h0), hy = dFdy(h0);
          vec3 r1 = cross(pdy, wN), r2 = cross(wN, pdx);
          float det = dot(pdx, r1);
          vec3 grad = sign(det) * (hx * r1 + hy * r2);
          vec3 wn = normalize(abs(det) * wN - 0.05 * grad);
          normal = normalize(mix(normal, mat3(viewMatrix) * wn, 0.85));
        }`);
  };
  mat.customProgramCacheKey = () => 'violet-stone-1';
  LAND.stoneMat = mat;
  const group = new T.Group(); group.name = 'violet-stones';
  for (const s of LAND.stonePlan) {
    const geo = makeStoneGeometry(s, seg, hseg);
    const m = new T.Mesh(geo, mat);
    m.position.set(s.x, s.base, s.z); m.castShadow = true; m.receiveShadow = true;
    group.add(m);
  }
  G.scene.add(group);
  // re-seat the perches on the rebuilt tops (unchanged height: the centre of each top stays flat)
  for (const p of G.world.perches) p.position.y = p.surface + BIRD.perchRest * BIRD.scale;
}

// A weathered standing stone. Local origin at ground level; the centre of the top is exactly `height` up.
// Built from an open cylinder: the lower rings are the shaft (buried 0.7 m so it never floats on a
// slope), the upper rings close over into a crown that is level at its centre, where she stands.
function makeStoneGeometry(s, seg, hseg) {
  const h = s.height, bury = 0.7, geo = new T.CylinderGeometry(1, 1, 1, seg, hseg, true);
  const pos = geo.attributes.position, n = pos.count, col = new Float32Array(n * 3), sd = s.seed * 13.7;
  const lean = s.lean || 0, leanDir = sd * 2.39;
  const oblong = 0.14 + 0.16 * hash2(s.seed, 5, 9), oAng = hash2(s.seed, 7, 9) * Math.PI;
  const tS = 0.8, crownH = Math.min(0.3, 0.42 * s.rTop), hS = h - crownH;
  for (let i = 0; i < n; i++) {
    const ux = pos.getX(i), uz = pos.getZ(i), t = pos.getY(i) + 0.5, th = Math.atan2(uz, ux);
    let rad, y, fade = 1, crown = 0;
    if (t <= tS) {
      const ts = t / tS;
      y = lerp(-bury, hS, ts);
      rad = lerp(s.rBot, s.rTop, Math.pow(clamp01((y + bury) / (hS + bury)), 0.8)) * (1 + 0.10 * Math.sin(ts * 5.2 + sd));
    } else {
      crown = (t - tS) / (1 - tS);
      rad = s.rTop * (1 + 0.10 * Math.sin(5.2 + sd)) * Math.pow(Math.cos(crown * Math.PI / 2), 0.62);
      y = hS + crownH * Math.sin(crown * Math.PI / 2);
      fade = smooth(1.0, 0.45, crown);                 // weathering dies away toward the centre of the top
    }
    rad *= 1 + oblong * Math.cos(2 * (th - oAng));
    let x = Math.cos(th) * rad, z = Math.sin(th) * rad;
    // weathering: broad lumps, facets and pitting
    const q = 1.0 / Math.max(0.5, s.rBot);
    const lump = fbm3(x * q * 1.1 + sd, y * 0.9 + sd * 0.3, z * q * 1.1 - sd, 3, 91) - 0.5;
    const facet = Math.abs(vnoise3(x * 2.6 + sd, y * 1.7, z * 2.6 - sd, 97) - 0.5);
    const pit = fbm3(x * 7 + sd, y * 7, z * 7, 2, 99) - 0.5;
    const d = (lump * 0.36 + (0.25 - facet) * 0.13 + pit * 0.035) * Math.max(rad, 0.25 * s.rTop) * 1.15 * fade;
    x += Math.cos(th) * d; z += Math.sin(th) * d;
    if (crown > 0) y += (lump * 0.12 + pit * 0.04) * fade * (1 - crown);
    // lean
    const lt = Math.max(0, y) / h;
    x += Math.cos(leanDir) * lean * lt * h * (1 - crown * crown); z += Math.sin(leanDir) * lean * lt * h * (1 - crown * crown);
    if (crown >= 0.9999) { x = 0; z = 0; y = h; }      // the very centre of the top: exactly where the perch is
    pos.setXYZ(i, x, y, z);
    // colour: grey stone, pale lichen blooms, dark damp streaks, moss on the crown and at the foot
    const lichen = smooth(0.56, 0.7, fbm3(x * 2.3 - sd, y * 2.3, z * 2.3 + sd, 3, 113));
    const streak = smooth(0.5, 0.75, fbm2(th * 2.2 + sd, y * 0.5, 3, 117)) * smooth(0.0, 0.8, t);
    const moss = Math.max(smooth(0.3, 0.02, Math.max(0, y)) * 0.9, smooth(0.2, 0.9, crown) * 0.6 * smooth(0.42, 0.68, fbm3(x * 3 + sd, 1.7, z * 3, 2, 119)));
    let r = 0.082, g2 = 0.082, b = 0.088;
    const tone = 0.78 + 0.5 * fbm3(x * 0.9 + sd, y * 0.6, z * 0.9, 2, 121);
    r *= tone; g2 *= tone; b *= tone;
    r = lerp(r, 0.21, lichen * 0.75); g2 = lerp(g2, 0.215, lichen * 0.75); b = lerp(b, 0.18, lichen * 0.75);
    r *= 1 - 0.45 * streak; g2 *= 1 - 0.45 * streak; b *= 1 - 0.42 * streak;
    r = lerp(r, 0.030, moss); g2 = lerp(g2, 0.046, moss); b = lerp(b, 0.022, moss);
    col[i * 3] = r; col[i * 3 + 1] = g2; col[i * 3 + 2] = b;
  }
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  smoothSeams(geo);
  geo.computeBoundingSphere(); geo.computeBoundingBox();
  return geo;
}
// CylinderGeometry duplicates vertices along its seam and around the caps; average the normals of
// coincident vertices so the stone reads as one weathered surface instead of showing those joins.
function smoothSeams(geo) {
  const pos = geo.attributes.position, nor = geo.attributes.normal, map = new Map();
  for (let i = 0; i < pos.count; i++) {
    const k = Math.round(pos.getX(i) * 2000) + ',' + Math.round(pos.getY(i) * 2000) + ',' + Math.round(pos.getZ(i) * 2000);
    let a = map.get(k); if (!a) { a = []; map.set(k, a); } a.push(i);
  }
  for (const a of map.values()) {
    if (a.length < 2) continue;
    let x = 0, y = 0, z = 0; for (const i of a) { x += nor.getX(i); y += nor.getY(i); z += nor.getZ(i); }
    const l = Math.hypot(x, y, z) || 1; for (const i of a) nor.setXYZ(i, x / l, y / l, z / l);
  }
  nor.needsUpdate = true;
}

// --------------------------------------------------------------- boulders
function buildRocks() {
  const tier = UP.tier, count = tier.rocks, rnd = mulberry32(4711);
  const geo = new T.SphereGeometry(1, 9, 7), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const d = 0.72 + 0.5 * fbm3(x * 1.3 + 4, y * 1.3 + 9, z * 1.3 + 2, 3, 151) + 0.12 * (vnoise3(x * 3.1, y * 3.1, z * 3.1, 157) - 0.5);
    pos.setXYZ(i, x * d, y * d * 0.72, z * d);
  }
  geo.computeVertexNormals(); smoothSeams(geo);
  const mesh = new T.InstancedMesh(geo, LAND.stoneMat, count);
  const m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p = new T.Vector3(), s = new T.Vector3(), c = new T.Color();
  let placed = 0, tries = 0;
  while (placed < count && tries < count * 30) {
    tries++;
    // clustered: most lie in drifts, a few strays
    const a = rnd() * TAU, rr = Math.sqrt(rnd()) * 225, x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    const drift = fbm2(x * 0.02 + 31, z * 0.02 + 17, 3, 163);
    if (rnd() > smooth(0.42, 0.66, drift) * 0.9 + 0.06) continue;
    const ground = hmapAt(x, z);
    if (ground < LAND.waterLevel - 0.25) continue;
    if (LAND.stones.some((st) => Math.hypot(x - st.x, z - st.z) < st.radius + 0.6)) continue;
    const size = 0.14 + Math.pow(rnd(), 2.4) * 0.85;
    e.set((rnd() - 0.5) * 0.7, rnd() * TAU, (rnd() - 0.5) * 0.7); q.setFromEuler(e);
    p.set(x, ground - size * 0.22, z); s.set(size * (0.8 + rnd() * 0.5), size * (0.65 + rnd() * 0.4), size * (0.8 + rnd() * 0.5));
    m4.compose(p, q, s); mesh.setMatrixAt(placed, m4);
    const t = 0.042 + rnd() * 0.03, moss = rnd() < 0.35 ? 0.4 : 0;
    c.setRGB(lerp(t, 0.035, moss), lerp(t, 0.05, moss), lerp(t * 1.05, 0.028, moss)); mesh.setColorAt(placed, c);
    placed++;
  }
  mesh.count = placed; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = tier.name !== 'low'; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.name = 'violet-rocks';
  // instanced rocks carry their colour per instance, not per vertex
  const white = new Float32Array(pos.count * 3).fill(1); geo.setAttribute('color', new T.BufferAttribute(white, 3));
  G.scene.add(mesh);
  LAND.rocks = mesh;
}

// --------------------------------------------------------------- water
function buildWater() {
  const HM = LAND.HM, geo = new T.PlaneGeometry(2 * HM, 2 * HM, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const uniforms = Object.assign({
    uLevel: { value: LAND.waterLevel }, uHmap: LAND.uniforms.uHmap, uHM: LAND.uniforms.uHM,
    uMoonColor: { value: new T.Color(0.74, 0.82, 1.0) },
    uRings: { value: [new T.Vector4(0, 0, 99, 0), new T.Vector4(0, 0, 99, 0), new T.Vector4(0, 0, 99, 0), new T.Vector4(0, 0, 99, 0)] },
  }, SKY.uniforms);
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: true, fog: false,
    defines: { SKY_OCTAVES: Math.min(4, UP.tier.cloudOctaves) },
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWPos;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWPos = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      ${SKY_GLSL}
      uniform float uLevel; uniform sampler2D uHmap; uniform float uHM; uniform vec3 uMoonColor; uniform vec4 uRings[4];
      varying vec3 vWPos;
      void main() {
        vec2 wp = vWPos.xz;
        float depth = uLevel - texture2D(uHmap, (wp + uHM) / (2.0 * uHM)).r;
        if (depth <= 0.0) discard;
        float shore = smoothstep(0.0, 0.10, depth);
        vec3 V = normalize(cameraPosition - vWPos);
        float dist = length(cameraPosition - vWPos);
        // a light night breeze: two drifting ripple fields, calmer in the lee of the shore
        vec2 r1 = texture2D(uNoise, wp * 0.07 + uTime * vec2(0.010, 0.006)).rg - 0.5;
        vec2 r2 = texture2D(uNoise, wp * 0.23 - uTime * vec2(0.017, 0.009)).gr - 0.5;
        vec2 r3 = texture2D(uNoise, wp * 0.71 + uTime * vec2(0.031, -0.02)).rg - 0.5;
        float chop = (0.022 + 0.045 * texture2D(uNoise, wp * 0.011 + uTime * 0.004).g) * smoothstep(0.02, 0.35, depth);
        vec2 slope = (r1 + r2 * 0.6 + r3 * 0.35 / (1.0 + dist * 0.05)) * chop * 2.0;
        // rings thrown by her wingbeats
        for (int i = 0; i < 4; i++) {
          vec4 rg = uRings[i];
          if (rg.w > 0.001 && rg.z < 3.5) {
            vec2 dv = wp - rg.xy; float d = length(dv) + 1e-4;
            float front = rg.z * 2.6;
            float env = exp(-pow((d - front) * 0.9, 2.0)) * exp(-rg.z * 0.9) * rg.w / (1.0 + d * 0.25);
            slope += (dv / d) * sin((d - front) * 5.5) * env * 0.33;
          }
        }
        vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
        vec3 R = reflect(-V, N); R.y = abs(R.y) + 0.001; R = normalize(R);
        // the sky, mirrored
        vec3 sky = skyGradient(R);
        float disc, ang; vec3 moon = skyMoon(R, disc, ang);
        vec4 cl = skyClouds(R);
        sky = mix(sky, moon * 0.95, disc * (1.0 - cl.a * 0.9));
        sky += vec3(0.72, 0.80, 1.0) * (0.34 * exp(-ang * 30.0) + 0.10 * exp(-ang * 8.5) + 0.026 * exp(-ang * 2.6)) * (1.0 + 1.2 * cl.a);
        sky = mix(sky, cl.rgb, cl.a);
        sky = mix(sky, skyHaze(R), smoothstep(0.11, -0.01, R.y) * 0.9);
        sky *= mix(0.3, 1.0, smoothstep(0.015, 0.09, R.y));            // the far bank and hills reflect dark
        float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
        vec3 deep = mix(vec3(0.016, 0.016, 0.012), vec3(0.004, 0.006, 0.008), smoothstep(0.0, 0.5, depth));   // peat-brown shallows
        vec3 col = mix(deep, sky * 0.62, F);
        // moon glitter
        col += uMoonColor * pow(max(dot(R, uMoonDir), 0.0), 1400.0) * 0.9 * (1.0 - cl.a);
        gl_FragColor = vec4(col, shore);
      }`,
  });
  mat.toneMapped = false;
  const mesh = new T.Mesh(geo, mat);
  mesh.position.y = LAND.waterLevel; mesh.renderOrder = 1; mesh.frustumCulled = false; mesh.name = 'violet-water';
  G.scene.add(mesh);
  LAND.water = { mesh, mat, uniforms };
}

// --------------------------------------------------------------- grass
// One instanced blade, repeated in a square patch that wraps around the point
// the camera is looking at, so the buffers never change; height comes from the
// baked map.
function buildGrass() {
  const tier = UP.tier, count = tier.grass, R = tier.grassRadius, rnd = mulberry32(90210);
  _landV = new T.Vector3();
  // one instance is a tuft of three blades; each blade is a few segments tapering to a point.
  // x = across (-0.5…0.5), y = along (0…1); aBlade says which of the three it is.
  const segs = tier.name === 'low' ? 3 : 4, vp = [], vb = [], vi = [];
  for (let k = 0; k < 3; k++) {
    const o = vp.length / 3;
    for (let i = 0; i <= segs; i++) { const t = i / segs; if (i < segs) { vp.push(-0.5, t, 0, 0.5, t, 0); vb.push(k, k); } else { vp.push(0, 1, 0); vb.push(k); } }
    for (let i = 0; i < segs - 1; i++) { const a = o + i * 2; vi.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    { const a = o + (segs - 1) * 2; vi.push(a, a + 1, a + 2); }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(vp, 3));
  geo.setAttribute('aBlade', new T.Float32BufferAttribute(vb, 1));
  geo.setIndex(vi);
  const base = new Float32Array(count * 4), rand = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    // jittered clumps: blades gather into tussocks
    const cx = rnd() * 2 * R, cz = rnd() * 2 * R, tuft = rnd() < 0.72;
    const ox = tuft ? (rnd() + rnd() - 1) * 0.22 : 0, oz = tuft ? (rnd() + rnd() - 1) * 0.22 : 0;
    base[i * 4] = cx + ox; base[i * 4 + 1] = cz + oz; base[i * 4 + 2] = rnd() * TAU; base[i * 4 + 3] = 0.55 + Math.pow(rnd(), 1.6) * 0.9;   // yaw, height factor
    rand[i * 4] = rnd(); rand[i * 4 + 1] = rnd(); rand[i * 4 + 2] = rnd(); rand[i * 4 + 3] = rnd();
  }
  geo.setAttribute('aBase', new T.InstancedBufferAttribute(base, 4));
  geo.setAttribute('aRand', new T.InstancedBufferAttribute(rand, 4));
  const U = LAND.uniforms;
  const uniforms = {
    uCenter: { value: new T.Vector2() }, uR: { value: R }, uHmap: U.uHmap, uHM: U.uHM, uWaterLevel: U.uWaterLevel,
    uNoise: SKY.uniforms.uNoise, uTime: SKY.uniforms.uTime, uWind: U.uWind, uBird: U.uBird, uWash: U.uWash,
    uMoonDir: SKY.uniforms.uMoonDir, uMoonColor: { value: new T.Color(0.74, 0.82, 1.0).multiplyScalar(SKY.moonIntensity) },
    uSkyColor: { value: new T.Color(0.030, 0.038, 0.066) },
    uBaseCol: { value: new T.Color(...LP.grassBase) }, uTipCol: { value: new T.Color(...LP.grassTip) }, uHeathCol: { value: new T.Color(...LP.heathTint) },
  };
  const mat = new T.ShaderMaterial({
    side: 2 /* DoubleSide */, fog: false, uniforms,
    vertexShader: /* glsl */ `
      attribute vec4 aBase; attribute vec4 aRand; attribute float aBlade;
      uniform vec2 uCenter; uniform float uR; uniform sampler2D uHmap; uniform float uHM; uniform float uWaterLevel;
      uniform sampler2D uNoise; uniform float uTime; uniform vec2 uWind; uniform vec3 uBird; uniform float uWash;
      varying float vT; varying vec3 vN; varying vec3 vWPos; varying vec4 vRand; varying float vHeath; varying float vAcross;
      void main() {
        // wrap the patch around the centre
        vec2 rel = mod(aBase.xy - uCenter + uR, 2.0 * uR) - uR;
        vec2 wxz = uCenter + rel;
        vec2 huv = (wxz + uHM) / (2.0 * uHM);
        vec2 hm = texture2D(uHmap, huv).rg;
        float inMap = step(0.002, huv.x) * step(huv.x, 0.998) * step(0.002, huv.y) * step(huv.y, 0.998);
        float cover = hm.g * inMap;
        float ground = hm.r;
        // blades thin and shorten where cover is low, and fade out at the edge of the patch
        float edge = 1.0 - smoothstep(0.72, 0.98, max(abs(rel.x), abs(rel.y)) / uR);
        float keep = step(aRand.x, cover * 1.15) * edge;
        float reed = smoothstep(uWaterLevel + 0.45, uWaterLevel + 0.06, ground);      // taller at the water's edge
        float n = texture2D(uNoise, wxz * 0.021).g;
        vHeath = smoothstep(0.40, 0.66, n + (texture2D(uNoise, wxz * 0.0037).r - 0.5) * 0.5);
        // the three blades of the tuft differ in height, heading and lean
        float hk = fract(aRand.w * 7.31 + aBlade * 0.37);
        float h = (0.13 + 0.20 * aBase.w) * (0.6 + 0.7 * cover) * (1.0 + 1.7 * reed) * (1.0 - 0.3 * vHeath) * mix(1.0, 0.62, aBlade * 0.5) * (0.8 + 0.4 * hk) * keep;
        float w = (0.009 + 0.011 * aRand.y) * (1.0 + 0.9 * reed) * keep;
        // wind: slow gusts drifting across the moor, plus each blade's own flutter
        float gust = texture2D(uNoise, wxz * 0.013 - uWind * uTime * 0.035).r;
        float sway = sin(uTime * (1.3 + aRand.z) + aRand.w * 6.283 + dot(wxz, uWind) * 0.6);
        vec2 bend = uWind * (0.10 + 0.55 * smoothstep(0.35, 0.8, gust) + 0.10 * sway);
        // her wingbeats press the grass down and outward
        vec2 away = wxz - uBird.xz; float ad = length(away) + 1e-3;
        float press = uWash * exp(-ad * ad / 14.0) / (1.0 + max(uBird.y - ground - 1.0, 0.0) * 0.35);
        bend += (away / ad) * press * 1.5;
        // natural lean
        float yaw = aBase.z + aBlade * 2.094 + hk * 1.3; vec2 face = vec2(cos(yaw), sin(yaw));
        bend += face * (0.12 + 0.34 * hk);
        wxz += face * 0.03 * aBlade;
        float t = position.y; vT = t; vAcross = position.x;
        float curve = t * t;
        vec2 side = vec2(-face.y, face.x);
        vec3 p = vec3(wxz.x, ground - 0.015, wxz.y);
        float bl = length(bend);
        p.xz += bend * curve * h + side * position.x * w * (1.0 - t * 0.85);
        p.y += h * t * (1.0 - 0.28 * min(bl * bl, 1.4) * t);
        vWPos = p; vRand = aRand;
        // normal: the blade's face, tipped by its bend
        vec3 tangent = normalize(vec3(bend.x * 2.0 * t, 1.0, bend.y * 2.0 * t));
        vN = normalize(cross(vec3(side.x, 0.0, side.y), tangent));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uMoonDir; uniform vec3 uMoonColor; uniform vec3 uSkyColor; uniform vec3 uBaseCol; uniform vec3 uTipCol; uniform vec3 uHeathCol;
      varying float vT; varying vec3 vN; varying vec3 vWPos; varying vec4 vRand; varying float vHeath; varying float vAcross;
      void main() {
        vec3 V = normalize(cameraPosition - vWPos);
        vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
        N = normalize(N * 0.45 + vec3(0.0, 1.0, 0.0));                  // a sward is lit like the ground it covers
        vec3 alb = mix(uBaseCol, mix(uTipCol, uHeathCol, vHeath * 0.7), smoothstep(0.0, 0.9, vT));
        alb *= 1.0 + 0.45 * vRand.z;
        float ao = mix(0.6, 1.0, smoothstep(0.0, 0.5, vT));
        float diff = clamp(dot(N, uMoonDir), 0.0, 1.0);
        // light through the blade when it stands between you and the moon
        float back = pow(clamp(dot(V, -uMoonDir), 0.0, 1.0), 4.0) * (0.25 + 0.75 * vT);
        vec3 col = alb * (uMoonColor * 0.3183 * (diff + back * 0.9) + uSkyColor * (0.7 + 0.3 * N.y)) * ao;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  mat.toneMapped = false;
  const mesh = new T.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.name = 'violet-grass';
  G.scene.add(mesh);
  LAND.grass = { mesh, mat, uniforms, radius: R, count };
}

// ============================================================================
// 70 post — what happens to the picture after the scene is drawn.
//
// Stock chain: scene → bloom → a grade pass that blurred the edges of the frame
// regardless of distance ("dof"), tinted, vignetted → output. All in multisampled
// buffers, with a flat exponential fog baked into every material.
//
// This chain, using the scene's depth:
//   scene (HDR, with a depth texture)
//   → air      far haze that takes the colour of the sky behind it, and a low
//              ground mist that pools in the hollows and catches the moon
//   → focus    real depth of field: she is sharp, the far moor is soft, grass
//              brushing past the lens is softer still (medium/high only)
//   → bloom    the stock bloom pass, reused
//   → grade    stoop speed blur, the stock heat shimmer for the spirits,
//              vignette, tone map, grain — straight to the screen
//
// If any of it fails to build or compile, the stock chain stays in place.
// ============================================================================

const POST = {
  ready: false, stock: null, stockFog: null,
  sceneRT: null, rtA: null, rtB: null, quad: null,
  air: null, focus: null, grade: null, bloom: null,
  dofUser: 1, focusDist: 4, dofAmount: 0, speedBlur: 0,
  P: {
    haze: 0.0008,                  // per metre: ~55 % of the way to sky colour at 1 km
    mistDensity: 0.012, mistBase: -2.0, mistHeight: 1.7,
    dofPerch: 0.5, dofFly: 0.2, dofMaxPx: 0.0085,      // max blur radius as a fraction of frame height
    vignette: 0.8, grain: 0.022, saturation: 0.94,
  },
};

function setupPost() {
  const g = G, renderer = g.renderer, tier = UP.tier, P = POST.P;
  const size = renderer.getDrawingBufferSize(new T.Vector2());
  const HALF = 1016;

  const depthTex = new T.DepthTexture(size.x, size.y);
  const sceneRT = new T.WebGLRenderTarget(size.x, size.y, { type: HALF, samples: tier.sceneSamples, depthTexture: depthTex });
  const rtA = new T.WebGLRenderTarget(size.x, size.y, { type: HALF, depthBuffer: false });
  const rtB = tier.dofTaps > 0 ? new T.WebGLRenderTarget(size.x, size.y, { type: HALF, depthBuffer: false }) : null;
  const vs = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

  // ---- air: haze + ground mist, and the circle of confusion for the focus pass
  const air = new T.ShaderMaterial({
    depthTest: false, depthWrite: false,
    defines: { SKY_OCTAVES: 3 },
    uniforms: Object.assign({
      tScene: { value: sceneRT.texture }, tDepth: { value: depthTex },
      uInvProj: { value: new T.Matrix4() }, uCamWorld: { value: new T.Matrix4() }, uCamPos: { value: new T.Vector3() },
      uNear: { value: 0.1 }, uFar: { value: 1000 }, uHaze: { value: P.haze },
      uMist: { value: new T.Vector4(P.mistDensity, P.mistBase, P.mistHeight, 0) },
      uDof: { value: new T.Vector2(4, 0) },
    }, SKY.uniforms),
    vertexShader: vs,
    fragmentShader: /* glsl */ `
      ${SKY_GLSL}
      uniform sampler2D tScene; uniform sampler2D tDepth;
      uniform mat4 uInvProj; uniform mat4 uCamWorld; uniform vec3 uCamPos;
      uniform float uNear; uniform float uFar; uniform float uHaze; uniform vec4 uMist; uniform vec2 uDof;
      varying vec2 vUv;
      void main() {
        vec3 col = texture2D(tScene, vUv).rgb;
        // A single not-a-number pixel would be smeared across the whole frame by the bloom blur
        // (the light raven model's beak material can produce one at a grazing angle). Stop it here.
        if (any(isnan(col)) || any(isinf(col)) || !(col.r >= 0.0 && col.g >= 0.0 && col.b >= 0.0)) col = vec3(0.0);
        col = min(col, vec3(48.0));
        float d = texture2D(tDepth, vUv).r;
        vec4 vd4 = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
        vec3 vd = normalize(vd4.xyz / vd4.w);
        vec3 wd = normalize(mat3(uCamWorld) * vd);
        float sky = step(0.999995, d);
        float zv = 2.0 * uNear * uFar / (uFar + uNear - (d * 2.0 - 1.0) * (uFar - uNear));
        float dist = mix(zv / max(-vd.z, 1e-3), 8000.0, sky);

        // far air: distance dissolves into the sky behind it
        float haze = (1.0 - exp(-dist * uHaze)) * (1.0 - sky);
        col = mix(col, skyHaze(wd), haze);

        // ground mist: density falls off with height above the low ground; integrate it along the ray
        float H = uMist.z, t = min(dist, 1400.0);
        float ya = max(uCamPos.y - uMist.y, 0.0), yb = max(ya + wd.y * t, 0.0);
        float ea = exp(-ya / H), eb = exp(-yb / H);
        float thick = abs(wd.y) > 0.002 ? H * (ea - eb) / wd.y : ea * t;
        vec3 pm = uCamPos + wd * min(t, 160.0);
        float bank = 0.45 + 1.1 * texture2D(uNoise, pm.xz * 0.0045 + uTime * vec2(0.0016, 0.0007)).r;      // drifting banks
        float mist = 1.0 - exp(-uMist.x * bank * max(thick, 0.0));
        float toMoon = max(dot(wd, uMoonDir), 0.0);
        vec3 mistCol = vec3(0.042, 0.051, 0.082) + vec3(0.11, 0.125, 0.19) * pow(toMoon, 5.0) + vec3(0.022, 0.026, 0.04) * pow(toMoon, 1.5);
        col = mix(col, mistCol, mist);

        // signed circle of confusion: − in front of the focal plane, + behind
        float coc = uDof.y * clamp(1.0 - uDof.x / max(dist, 0.05), -1.0 / max(uDof.y, 1e-3), 1.0);
        gl_FragColor = vec4(col, clamp(coc, -1.0, 1.0));
      }`,
  });
  air.toneMapped = false;

  // ---- focus: gather blur driven by the circle of confusion in alpha
  let focus = null;
  if (rtB) {
    focus = new T.ShaderMaterial({
      depthTest: false, depthWrite: false,
      defines: { TAPS: tier.dofTaps },
      uniforms: { tColor: { value: rtA.texture }, uPx: { value: new T.Vector2(1, 1) }, uMaxPx: { value: 8 } },
      vertexShader: vs,
      fragmentShader: /* glsl */ `
        uniform sampler2D tColor; uniform vec2 uPx; uniform float uMaxPx;
        varying vec2 vUv;
        void main() {
          vec4 c0 = texture2D(tColor, vUv);
          float size0 = abs(c0.a) * uMaxPx;
          vec3 acc = c0.rgb; float tot = 1.0;
          for (int i = 0; i < TAPS; i++) {
            float fi = float(i) + 0.5;
            float r = sqrt(fi / float(TAPS)) * uMaxPx;
            float a = fi * 2.39996323;
            vec4 s = texture2D(tColor, vUv + vec2(cos(a), sin(a)) * r * uPx);
            float ss = abs(s.a) * uMaxPx;
            if (s.a > c0.a) ss = min(ss, size0 * 2.0);          // what lies behind may not smear over what is in front
            float m = smoothstep(r - 0.5, r + 0.5, ss);
            acc += mix(acc / tot, s.rgb, m); tot += 1.0;
          }
          gl_FragColor = vec4(acc / tot, c0.a);
        }`,
    });
    focus.toneMapped = false;
  }

  // ---- grade: to the screen
  const grade = new T.ShaderMaterial({
    depthTest: false, depthWrite: false,
    defines: { MOTION_BLUR: tier.motionBlur ? 1 : 0 },
    uniforms: {
      tColor: { value: rtA.texture }, uTime: { value: 0 }, uRes: { value: new T.Vector2(size.x, size.y) },
      uSpeed: { value: 0 }, uVignette: { value: P.vignette }, uGrain: { value: P.grain }, uSat: { value: P.saturation },
    },
    vertexShader: vs,
    fragmentShader: /* glsl */ `
      uniform sampler2D tColor; uniform float uTime; uniform vec2 uRes; uniform float uSpeed; uniform float uVignette; uniform float uGrain; uniform float uSat;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main() {
        vec2 uv = vUv;
        vec3 base = texture2D(tColor, uv).rgb;
        // the stock heat shimmer around the red and green spirits
        float red = smoothstep(0.62, 0.95, base.r) * (1.0 - smoothstep(0.35, 0.9, base.g));
        float green = smoothstep(0.25, 0.9, base.g) * (1.0 - base.r);
        float heat = clamp(red + green, 0.0, 1.0);
        vec2 heatOff = vec2(hash(uv * 50.0 + uTime * 1.7) - 0.5, hash(uv.yx * 40.0 - uTime) - 0.5) * heat * 0.02;
        vec3 col;
        col.r = texture2D(tColor, uv + heatOff + vec2(0.0022, 0.0) * heat).r;
        col.g = texture2D(tColor, uv + heatOff).g;
        col.b = texture2D(tColor, uv + heatOff - vec2(0.0022, 0.0) * heat).b;
        vec2 fromC = uv - vec2(0.5, 0.46);
        float rad = length(fromC * vec2(uRes.x / uRes.y, 1.0));
        #if MOTION_BLUR == 1
        if (uSpeed > 0.003) {
          // speed streaks: the edges of the frame smear outward in a stoop
          float k = uSpeed * smoothstep(0.25, 0.85, rad);
          vec3 acc = col; float w = 1.0;
          for (int i = 1; i <= 5; i++) { float f = float(i) / 5.0; float ww = 1.0 - 0.6 * f; acc += texture2D(tColor, uv - fromC * k * f).rgb * ww; w += ww; }
          col = acc / w;
        }
        #endif
        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(luma), col, uSat);
        col *= pow(max(luma, 1e-4) * 9.0, 0.07);                         // a touch more contrast: darks sink, the lit moor holds
        col += vec3(0.0016, 0.0010, 0.0034) * (1.0 - smoothstep(0.0, 0.06, luma));      // the deepest shadows keep a breath of violet
        col *= mix(uVignette, 1.0, smoothstep(1.05, 0.3, rad));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float g = hash(uv * uRes + fract(uTime) * 13.0) - 0.5;
        gl_FragColor.rgb += g * uGrain * (1.0 - 0.6 * smoothstep(0.1, 0.7, dot(gl_FragColor.rgb, vec3(0.333))));
      }`,
  });

  POST.sceneRT = sceneRT; POST.rtA = rtA; POST.rtB = rtB; POST.depthTex = depthTex;
  POST.air = air; POST.focus = focus; POST.grade = grade;
  POST.quad = new T.FullScreenQuad(air);
  POST.stock = g.post; POST.stockFog = g.scene.fog;
  POST.bloom = g.post.bloom || null;
  // the stock bloom was set for a sky with nothing bright in it; with a real moon and its reflection it needs reining in
  if (POST.bloom) { POST.bloom.threshold = 0.92; POST.bloom.strength = Math.min(POST.bloom.strength, 0.22); }
  POST.bloomScale = g.post.bloomScale || 0.5;
  POST.pixelRatio = renderer.getPixelRatio();

  const api = {
    isVioletPost: true,
    bloom: POST.bloom,
    setSize(w, h, pixelRatio, bloomScale) {
      if (bloomScale !== undefined) POST.bloomScale = bloomScale;
      POST.pixelRatio = pixelRatio;
      const W = Math.max(1, Math.floor(w * pixelRatio)), H = Math.max(1, Math.floor(h * pixelRatio));
      sceneRT.setSize(W, H); rtA.setSize(W, H); if (rtB) rtB.setSize(W, H);
      if (POST.bloom) POST.bloom.setSize(Math.max(64, Math.floor(W * POST.bloomScale)), Math.max(64, Math.floor(H * POST.bloomScale)));
      grade.uniforms.uRes.value.set(W, H);
      if (focus) { focus.uniforms.uPx.value.set(1 / W, 1 / H); focus.uniforms.uMaxPx.value = Math.max(2, H * P.dofMaxPx); }
    },
    setDof(v) { POST.dofUser = v > 0 && !POST.govNoDof ? 1 : 0; },
    render(dt) { postRender(dt); },
  };
  api.setSize(window.innerWidth, window.innerHeight, renderer.getPixelRatio(), POST.bloomScale);
  g.post = api;
  g.scene.fog = null;             // fog now happens in the air pass; materials need not carry it
  POST.ready = true;
}

function postRender(dt) {
  const g = G, renderer = g.renderer, cam = g.camera, f = g.flight, P = POST.P;
  // ---- focus on her
  const perched = f.mode === 'perched', summon = g.chase ? g.chase.blend || 0 : 0;
  POST.focusDist = damp(POST.focusDist, Math.max(0.6, cam.position.distanceTo(f.position)), 8, dt || 0.016);
  const wantDof = POST.focus && POST.dofUser > 0 && !g.photo ? (perched ? P.dofPerch : P.dofFly) * (1 - 0.6 * summon) : 0;
  POST.dofAmount = damp(POST.dofAmount, wantDof, 3, dt || 0.016);
  POST.speedBlur = damp(POST.speedBlur, POST.govNoBlur ? 0 : 0.02 * smooth(20, 30, f.speed) + 0.006 * BIRD.tuck, 4, dt || 0.016);

  const au = POST.air.uniforms;
  au.uInvProj.value.copy(cam.projectionMatrixInverse); au.uCamWorld.value.copy(cam.matrixWorld); au.uCamPos.value.copy(cam.position);
  au.uNear.value = cam.near; au.uFar.value = cam.far;
  au.uDof.value.set(POST.focusDist, POST.dofAmount);
  POST.grade.uniforms.uTime.value += dt; POST.grade.uniforms.uSpeed.value = POST.speedBlur;

  // ---- scene
  renderer.setRenderTarget(POST.sceneRT);
  renderer.render(g.scene, cam);
  // camera matrices are final only after the scene render updated them
  au.uCamWorld.value.copy(cam.matrixWorld); au.uCamPos.value.setFromMatrixPosition(cam.matrixWorld);

  // ---- air
  const quad = POST.quad;
  quad.material = POST.air; renderer.setRenderTarget(POST.rtA); quad.render(renderer);
  let cur = POST.rtA;
  // ---- focus
  if (POST.focus && POST.dofAmount > 0.01) {
    quad.material = POST.focus; renderer.setRenderTarget(POST.rtB); quad.render(renderer);
    cur = POST.rtB;
  }
  // ---- bloom (stock pass, added over the current buffer)
  if (POST.bloom) POST.bloom.render(renderer, null, cur, dt, false);
  // ---- grade → screen
  POST.grade.uniforms.tColor.value = cur.texture;
  quad.material = POST.grade; renderer.setRenderTarget(null); quad.render(renderer);
}

// put the stock chain back (used if a shader fails to compile on this device)
function postFallback() {
  if (!POST.stock) return;
  G.post = POST.stock; G.scene.fog = POST.stockFog;
  if (G.scene.fog) { G.scene.fog.color.setRGB(0.036, 0.044, 0.078); G.scene.fog.density = 0.0035; }
  POST.ready = false;
  G.scene.traverse((o) => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; for (const m of ms) m.needsUpdate = true; } });
  try { G.post.setSize(window.innerWidth, window.innerHeight, G.renderer.getPixelRatio()); } catch (e) { /* stock setSize signature */ }
}

// ============================================================================
// 80 governor — keep it playable.
//
// The stock game drops to pixel ratio 1 once if it runs under 28 fps. The new
// scene costs more, so this watches the real frame rate while you play and,
// if it stays low, sheds the expensive extras one step at a time. It never
// steps back up by itself; cycling the quality button starts again from the top.
// (?gov=off disables it.)
// ============================================================================

const GOV = { on: true, level: 0, acc: 0, frames: 0, low: 0, hold: 5, lastNow: 0, steps: [], log: [] };

function setupGovernor() {
  const g = G;
  GOV.on = !(UP.qs && UP.qs.get('gov') === 'off');
  GOV.steps = [
    { name: 'focus and speed blur off', run() { POST.dofUser = 0; POST.govNoDof = true; POST.govNoBlur = true; } },
    { name: 'half the grass', run() { if (LAND.grass) LAND.grass.mesh.count = Math.floor(LAND.grass.count * 0.5); } },
    { name: 'a quarter of the grass, no ripples', run() { if (LAND.grass) LAND.grass.mesh.count = Math.floor(LAND.grass.count * 0.25); UP.tier.ripples = false; } },
    { name: 'grass off', run() { if (LAND.grass) LAND.grass.mesh.visible = false; } },
    { name: 'render at 80 %', run() { const pr = Math.max(0.6, g.renderer.getPixelRatio() * 0.8); g.renderer.setPixelRatio(pr); g.post.setSize(window.innerWidth, window.innerHeight, pr); } },
  ];
  const stockFrame = g.frame;
  g.frame = function (now) {
    governorTick(now);
    stockFrame.call(this, now);
  };
  // the quality button is a fresh start
  const stockCycle = g.cycleQuality.bind(g);
  g.cycleQuality = function () {
    stockCycle();
    GOV.level = 0; GOV.low = 0; GOV.hold = 4;
    POST.govNoDof = false; POST.govNoBlur = false;
    if (LAND.grass) { LAND.grass.mesh.visible = true; LAND.grass.mesh.count = LAND.grass.count; }
  };
}

function governorTick(now) {
  const real = GOV.lastNow ? (now - GOV.lastNow) / 1000 : 0;
  GOV.lastNow = now;
  if (!GOV.on || !G.started || real <= 0 || real > 0.5) return;       // not playing, or the tab was away
  if (GOV.hold > 0) { GOV.hold -= real; return; }                       // let shaders warm up / let a step settle
  GOV.acc += real; GOV.frames++;
  if (GOV.acc < 2.5) return;
  const fps = GOV.frames / GOV.acc;
  GOV.acc = 0; GOV.frames = 0;
  GOV.fps = fps;
  if (fps < 25) GOV.low++; else GOV.low = 0;
  if (GOV.low >= 2 && GOV.level < GOV.steps.length) {
    const step = GOV.steps[GOV.level++];
    try { step.run(); } catch (e) { warn('governor', e); }
    GOV.log.push({ at: Math.round(UP.clock), fps: Math.round(fps), step: step.name });
    log('running at ' + Math.round(fps) + ' fps — ' + step.name);
    GOV.low = 0; GOV.hold = 3;
  }
}

// ============================================================================
// 90 debug — window.__violet.up : inspection and test hooks. Nothing here runs
// unless something calls it.
// ============================================================================

const DBG = { orbit: null };

function dbgOrbit() {
  const g = G, o = DBG.orbit, f = g.flight, yaw = f.yaw + o.az;
  const ce = Math.cos(o.el), tx = f.position.x, ty = f.position.y + o.up, tz = f.position.z;
  g.photo = { pos: new T.Vector3(tx + Math.sin(yaw) * ce * o.dist, ty + Math.sin(o.el) * o.dist, tz + Math.cos(yaw) * ce * o.dist), look: new T.Vector3(tx, ty, tz) };
}

function setupDebug() {
  const g = G;
  const api = {
    version: UP.version,
    params: { BIRD, BP, FLAP, FLY, FP, CAM, AP, AUD, SKY, LAND, LP, POST, GOV, UP },
    info() {
      const r = g.renderer.info;
      return {
        version: UP.version, active: UP.active, tier: UP.tier && UP.tier.name, mobile: UP.mobile, stages: UP.stages, errors: UP.errors, shaderErrors: UP.shaderErrors, fallback: !!UP.graphicsFallback, terrain: LAND.terrainInfo, grass: LAND.grass && LAND.grass.count, stones: LAND.stones.length, post: POST.ready,
        calls: r.render.calls, triangles: r.render.triangles, programs: r.programs ? r.programs.length : 0, textures: r.memory.textures, geometries: r.memory.geometries,
        flap: { downStart: FLAP.downStart, downEnd: FLAP.downEnd, meanPower: FLAP.meanPower, tipTop: FLAP.tipTop, tipBottom: FLAP.tipBottom, dur: FLAP.dur },
        beats: BIRD.beats.length, clock: UP.clock,
      };
    },
    timeScale(x) { UP.timeScale = x; },
    // for testing the controls: the input object, and where a world point lands across the screen (-1 left … +1 right)
    input: g.input, flight: g.flight,
    screenX(x, y, z) { g.camera.updateMatrixWorld(); return new T.Vector3(x, y, z).project(g.camera).x; },
    // sample the stock terrain height on an n×n grid over ±half metres
    heights(n = 64, half = 256) { const out = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) out.push(+CTX.heightAt(-half + (i + 0.5) * (2 * half / n), -half + (j + 0.5) * (2 * half / n)).toFixed(3)); return out; },
    perches() { return g.world.perches.map((p) => ({ id: p.id, x: p.x, z: p.z, surface: p.surface, yaw: p.yaw })); },
    // camera on a boom around her: az 0 = dead ahead of her, π = behind; el = elevation (rad)
    orbit(dist, az = 0, el = 0.1, up = 0.1) { if (dist == null) { DBG.orbit = null; g.photo = null; } else DBG.orbit = { dist, az, el, up }; },
    beats() { return BIRD.beats.slice(); },
    // draw the current state once, without advancing time (for frame-by-frame capture)
    renderNow() { g.updateHud(); g.post.render(0); },
    // run the game logic for n frames without drawing; returns a trace
    step(n, dt = 1 / 60, opts = {}) {
      const raf = window.requestAnimationFrame, render = g.post.render, hud = g.updateHud;
      window.requestAnimationFrame = () => 0; g.post.render = () => {}; g.updateHud = () => {};
      const trace = [];
      try {
        for (let i = 0; i < n; i++) {
          if (opts.keys) { g.input.keys.clear(); const ks = typeof opts.keys === 'function' ? opts.keys(i, i * dt) : opts.keys; for (const k of ks) g.input.keys.add(k); }
          if (opts.takeoffAt === i) g.input.takeoff = true;
          if (opts.landAt === i) g.input.land = true;
          const now = g.last + dt * 1000;
          g.frame(now);
          if (!opts.every || i % opts.every === 0) {
            const f = g.flight;
            trace.push({ i, t: +(i * dt).toFixed(4), mode: f.mode, x: +f.position.x.toFixed(3), y: +f.position.y.toFixed(3), z: +f.position.z.toFixed(3), v: +f.speed.toFixed(3), pitch: +f.pitch.toFixed(4), roll: +f.roll.toFixed(4), yaw: +f.yaw.toFixed(4), vs: +FLY.vs.toFixed(3), flapW: +g.raven.weight.Flap_Loop.toFixed(3), tip: +BIRD.tipY.toFixed(4), tuck: +BIRD.tuck.toFixed(3), beats: BIRD.beats.length, camDist: +g.camera.position.distanceTo(f.position).toFixed(3), fov: +g.camera.fov.toFixed(2), rootY: +BIRD.bones.root.position.y.toFixed(4), headS: +BIRD.bones.head.scale.x.toFixed(4) });
          }
        }
      } finally { window.requestAnimationFrame = raf; g.post.render = render; g.updateHud = hud; g.last = performance.now(); g.input.keys.clear(); }
      return trace;
    },
    // render wingbeats (and optionally wind) offline for measurement; returns base64 float32 PCM
    async renderBeats(spec = {}) {
      const sr = spec.sampleRate || 48000, seconds = spec.seconds || 4;
      const ctx = new OfflineAudioContext(2, Math.floor(sr * seconds), sr);
      const keep = Object.assign({}, AP); if (spec.ap) Object.assign(AP, spec.ap);
      const kit = buildAudioKit(ctx, ctx.destination);
      for (const b of spec.beats || []) playWingbeat(kit, b, b.at);
      for (const e of spec.talons || []) playTalons(kit, e.s, e.at);
      for (const e of spec.flares || []) playFlare(kit, e.s, e.at);
      if (spec.wind && spec.wind.length) { buildWind(kit); for (const w of spec.wind) setWind(kit, w.at, w.v, w.at, w.low); }
      Object.assign(AP, keep);
      const buf = await ctx.startRendering();
      const enc = (f32) => { const u8 = new Uint8Array(f32.buffer, f32.byteOffset, f32.byteLength); let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(s); };
      return { sr, n: buf.length, left: enc(buf.getChannelData(0)), right: enc(buf.getChannelData(1)) };
    },
  };
  if (window.__violet) window.__violet.up = api; else window.__violetUp = api;
}

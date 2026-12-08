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
 *   40 audio     wingbeats, wind, the storm, the summons' and crawlers' sounds
 *   44 foes      the roach-centipedes: built, moved and drawn
 *   46 aim       lock-on and the over-the-shoulder aim view
 *   48 summon    the leap, the strike, and the camera that follows it
 *   49 dragon    the mirror wyrm: a spine for the sculpture, its panes as shards, its travel, being struck
 *   49b wyrm     what the wyrm does with its glass: lances, wheels, dragonflies, the cage, the bird, the sword
 *   50 sky       sky dome, moon, clouds, image-based light
 *   58 world     the shape of the land (one function, in JavaScript and GLSL) and its baked maps
 *   60 land      terrain, stones, rocks, grass, reeds, water, the light over the first stone
 *   62 snow      the storm in the high basin: falling snow, pines, wind, light
 *   64 creatures the models from the transfer bundle: Yuki-onna, the smoke fish, the shard swarm, the ink shapeshifter
 *   70 post      fog, the storm's bank of cloud, depth of field, grade
 *   80 governor  sheds extras if the frame rate stays low
 *   90 debug     window.__violet.up
 * ========================================================================== */

let T = null;     // three.js classes (ctx.THREE)
let G = null;     // the game object
let CTX = null;   // everything the bundle handed over

const UP = {
  version: '2026-12-08.3',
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
      name: 'low', worldMap: 1024, terrainM: 64, reeds: mobile ? 5000 : 8000, reedRadius: 34, trees: 150, flakes: mobile ? 3500 : 6000, stormSteps: 5, terrainSeg: mobile ? 144 : 176, grass: mobile ? 7000 : 12000, grassRadius: 11, rocks: 110, water: true,
      dofTaps: 0, motionBlur: false, cloudOctaves: 3, motes: 0, envSize: 64, hillSeg: 96, sceneSamples: 0, ripples: true,
      stoneSeg: 28, shadowMap: mobile ? 1024 : 1024,
    },
    medium: {
      name: 'medium', worldMap: mobile ? 1024 : 2048, terrainM: mobile ? 64 : 96, reeds: mobile ? 8000 : 16000, reedRadius: mobile ? 38 : 46, trees: 280, flakes: mobile ? 6000 : 11000, stormSteps: 8, terrainSeg: mobile ? 176 : 224, grass: mobile ? 13000 : 30000, grassRadius: mobile ? 13 : 16, rocks: 220, water: true,
      dofTaps: mobile ? 0 : 8, motionBlur: !mobile, cloudOctaves: 4, motes: mobile ? 40 : 80, envSize: 128, hillSeg: 128, sceneSamples: mobile ? 0 : 4, ripples: true,
      stoneSeg: 40, shadowMap: mobile ? 1024 : 2048,
    },
    high: {
      name: 'high', worldMap: 2048, terrainM: 128, reeds: 30000, reedRadius: 58, trees: 440, flakes: 18000, stormSteps: 12, terrainSeg: 256, grass: 60000, grassRadius: 20, rocks: 380, water: true,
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
  stage('snow', setupSnow);
  stage('creatures', setupCreatures);
  await nextFrame();
  rep(0.93, 'Letting the mist in');
  stage('foes', setupFoes);
  stage('aim', setupAim);
  stage('summon', setupSummon);
  stage('dragon', setupDragon);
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
    // The stock clock caps a frame's time from above only. A frame stamp earlier than `last` (a stamp
    // taken before a long task that then set `last` from performance.now()) gave a negative time step,
    // which runs every damped value backward and can throw her hundreds of metres. Never less than 1 ms.
    else if (!(now - this.last >= 1)) this.last = now - 1;
    stockFrame.call(this, now);
  };
  // Per-frame systems ride on world.update: the game calls it once a frame,
  // after the bird has moved and before the camera is placed.
  const stockWorldUpdate = g.world.update.bind(g.world);
  g.world.update = function (birdPos, camPos) {
    stockWorldUpdate(birdPos, camPos);
    const dt = UP.dt || 0.016;
    try { updateSky(dt); updateLand(dt); updateSnow(dt); updateWind(dt); updateFoes(dt); updateAim(dt); updateDragon(dt); updateCreatures(dt); } catch (e) { if (!UP.frameErr) { UP.frameErr = true; warn('frame', e); } }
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
    if (LAND.reeds) LAND.reeds.mesh.visible = false;
    if (STORM.flakes) STORM.flakes.mesh.visible = false;
    if (LAND.water) LAND.water.mesh.visible = false;
    const plain = (hex) => new T.MeshStandardMaterial({ color: hex, roughness: 0.95, metalness: 0 });
    if (LAND.terrain) LAND.terrain.visible = false;           // the rings are shaped by their shader; without it they are flat
    if (!LAND.plain) buildFallbackTerrain();
    STORM.grid = null;                                        // the pines are not drawn, so they must not be in her way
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
  kv: null, knockUntil: 0, kroll: 0,   // a blow: the push it gave her, when she can be struck again, the roll it left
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
  ceiling: 150,
  takeoffTimeScale: 0.92, // launch a touch slower: more mass
};

let _fe, _fv1, _fv2, _fq1;
function flyEvent(kind, s, more) { FLY.events.push(Object.assign({ at: UP.clock, kind, s }, more)); if (FLY.events.length > 240) FLY.events.shift(); }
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
  // edge of the world: lean for home before the wall (the stock wall stood at 210 m)
  const rad = Math.hypot(f.position.x, f.position.z), edge = WORLD.R;
  if (rad > edge * 0.86) f.yaw += wrapPi(Math.atan2(-f.position.x, -f.position.z) - f.yaw) * smooth(edge * 0.86, edge * 0.985, rad) * 1.2 * dt;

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
  const stormRoll = stormFlight(f, dt, now);                                        // a gust has her by one wing
  FLY.kroll = damp(FLY.kroll, 0, 2.2, dt);
  const rollTarget = clamp(-steer * FP.bankMax - otherYawRate * 0.48 + stormRoll + FLY.kroll, -1.05, 1.05);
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
  const gustK = (0.45 + 0.55 * smooth(8, 22, f.speed)) * (1 + 4.5 * STORM.at * (0.4 + 0.6 * STORM.gust));
  const gustLift = (vnoise2(gt, 3.1, 11) - 0.5) * 0.7 * gustK + (vnoise2(now * 1.4, 6.6, 13) - 0.5) * 2.2 * STORM.at * STORM.gust;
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
  if (FLY.kv && FLY.kv.lengthSq() > 1e-4) { f.position.addScaledVector(FLY.kv, dt); FLY.kv.multiplyScalar(Math.exp(-dt * 2.4)); }

  // ------------------------------------------------ the stock safety nets, kept as they were
  if (f.position.y < floorAhead) {
    f.pitch = Math.max(f.pitch, 0.22);
    f.position.y += (floorAhead - f.position.y) * Math.min(1, dt * 3.5);
  }
  const floor = f.heightAt(f.position.x, f.position.z);
  if (f.position.y < floor) { f.position.y = floor; FLY.vs = Math.max(FLY.vs, 0); }
  const p = Math.hypot(f.position.x, f.position.z);
  if (p > WORLD.R) { f.position.x *= WORLD.R / p; f.position.z *= WORLD.R / p; }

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
  const gq = gt * (1 + 2.2 * STORM.at);                                             // the storm's air is quicker as well as rougher
  FLY.gustRoll = (vnoise2(gq * 1.3, 7.7, 5) - 0.5) * 0.07 * gustK;
  FLY.gustPitch = (vnoise2(gq * 1.1, 1.9, 9) - 0.5) * 0.035 * gustK;
}

// Something struck her: she is thrown off her line along (dx, dy, dz), rolled and slowed, and a moment
// later has the air again. s is how hard, 0 … 1. She cannot be struck again for a short while.
function knockBird(dx, dy, dz, s) {
  const f = G.flight;
  if (!f || f.mode !== 'flying' || UP.clock < FLY.knockUntil) return false;
  if (!FLY.kv) FLY.kv = new T.Vector3();
  FLY.knockUntil = UP.clock + 0.9;
  const l = Math.hypot(dx, dy, dz) || 1, k = 8 + 10 * s;
  FLY.kv.set(dx / l * k, dy / l * k + 2.5 * s, dz / l * k);
  const side = Math.random() < 0.5 ? -1 : 1;
  FLY.kroll = side * (0.5 + 0.6 * s); f.roll = clamp(f.roll + side * 0.45 * s, -1.2, 1.2);
  f.yaw += (Math.random() - 0.5) * 0.7 * s;
  f.speed = Math.max(f.speed * (1 - 0.3 * s), 6);
  CAM.shake = Math.max(CAM.shake, 0.35 + 0.65 * s);
  return true;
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
  fovBase: 50, fov: 50, kick: 0, kickOut: 0, shake: 0,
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
  cam.near = 0.12; cam.far = 9000; cam.updateProjectionMatrix();     // the mountains need the room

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
  // keep the lens out of the water and above the ground (the stock clamp only knows the old moor)
  const floor = Math.max(landHeight(cam.position.x, cam.position.z) + 0.45, LAND.waterLevel + 0.35);
  if (cam.position.y < floor) cam.position.y = floor;
  // each downstroke presses the camera down a touch, then it floats back
  CAM.kick = damp(CAM.kick, 0, 7, dt);
  CAM.kickOut = damp(CAM.kickOut, CAM.kick, 14, dt);
  cam.position.y -= CAM.kickOut;
  // lens: tighter on the perch, wider in a stoop
  const perched = flight.mode === 'perched';
  const summon = chase.blend || 0;
  const target = CAM.fovBase + (perched ? P.fovPerch : 0) * (1 - summon) + P.fovStoop * smooth(18, 29, flight.speed) + 2 * BIRD.tuck + AIM.P.fov * AIM.blend * (1 - summon) - 4 * summon;
  CAM.fov = damp(CAM.fov, target, AIM.blend > 0.02 || summon > 0.02 ? 6 : 2.6, dt);
  if (Math.abs(cam.fov - CAM.fov) > 0.01) { cam.fov = CAM.fov; cam.updateProjectionMatrix(); }
  // hand-held breathing
  const a = (perched ? P.swayPerch : P.swayFly * (0.5 + 0.5 * clamp01(flight.speed / 24))) * (1 - 0.7 * summon) * (1 + 2.4 * STORM.cam * (0.3 + 0.7 * STORM.gust));
  cam.rotateX((vnoise2(t * 0.31, 0.5, 21) - 0.5) * 2 * a);
  cam.rotateY((vnoise2(t * 0.27, 4.5, 22) - 0.5) * 2 * a);
  cam.rotateZ((vnoise2(t * 0.19, 8.5, 23) - 0.5) * a);
  // a blow shakes the lens, and the shake dies away
  if (CAM.shake > 0.002) {
    CAM.shake = damp(CAM.shake, 0, 3.4, dt);
    const k = CAM.shake * 0.05;
    cam.rotateX((Math.random() - 0.5) * k); cam.rotateY((Math.random() - 0.5) * k); cam.rotateZ((Math.random() - 0.5) * k * 1.5);
  }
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
  hiss: 0.07, strike: 0.5, crack: 1.4, squelch: 1.6, screech: 0.2, lock: 0.14, storm: 0.5, glass: 0.5,     // summons, foes, the aim tick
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
  // the storm in the high basin: its weight, the note it finds in the pass, a thin voice in the gusts, snow driven past her
  // (most of it sits above 300 Hz on purpose: a phone speaker gives back nothing below that)
  kit.storm = { body: mk('brown', 'lowpass', 0.6), rush: mk('pink', 'bandpass', 0.8), howl: mk('pink', 'bandpass', 2.2), whine: mk('pink', 'bandpass', 9), sleet: mk('white', 'highpass', 0.7) };
  kit.storm.body.f.frequency.value = 200; kit.storm.rush.f.frequency.value = 800; kit.storm.howl.f.frequency.value = 500; kit.storm.whine.f.frequency.value = 1200; kit.storm.sleet.f.frequency.value = 4200;
}
function updateWind(dt) {
  if (!AUD.ready || !AUD.kit.wind) return;
  AUD.windAcc += dt; if (AUD.windAcc < 0.08) return; AUD.windAcc = 0;
  const kit = AUD.kit, f = G.flight;
  const v = f.mode === 'perched' ? 0 : f.speed;
  setWind(kit, kit.ctx.currentTime, v, UP.clock, clamp01(1 - (f.position.y - LAND.groundUnder) / 9));
  setStorm(kit, kit.ctx.currentTime, STORM.at, STORM.gust, UP.clock);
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

// s: how deep in the storm she is, 0 … 1; gust: how hard it is blowing, 0 … 1
function setStorm(kit, t, s, gust, clock) {
  const w = kit.storm, tc = 0.3, k = AP.storm * s;
  w.body.g.gain.setTargetAtTime(Math.max(1e-4, k * 0.34 * (0.5 + 0.8 * gust)), t, tc);
  w.body.f.frequency.setTargetAtTime(150 + 170 * gust, t, tc);
  w.rush.g.gain.setTargetAtTime(Math.max(1e-4, k * 0.5 * (0.35 + 0.65 * gust)), t, tc);
  w.rush.f.frequency.setTargetAtTime(620 + 420 * gust, t, tc);
  w.howl.g.gain.setTargetAtTime(Math.max(1e-4, k * 1.5 * (0.2 + 0.8 * Math.pow(gust, 1.3))), t, tc);
  w.howl.f.frequency.setTargetAtTime(410 + 250 * gust + 80 * (vnoise2(clock * 0.9, 6.1, 47) - 0.5), t, tc);
  w.whine.g.gain.setTargetAtTime(Math.max(1e-4, k * 1.6 * smooth(0.45, 0.95, gust)), t, tc);
  w.whine.f.frequency.setTargetAtTime(1000 + 480 * gust + 170 * (vnoise2(clock * 1.7, 3.3, 53) - 0.5), t, 0.2);
  w.sleet.g.gain.setTargetAtTime(Math.max(1e-4, k * 0.05 * (0.4 + 0.6 * gust)), t, tc);
}

// ---------------------------------------------------------------- summons and foes
function audioAt() { return AUD.ready && AUD.kit.ctx.state === 'running' ? AUD.kit.ctx.currentTime + 0.004 : -1; }
function audioHiss(delay, dur, s, pan) { flyEvent('hiss', s, { delay, dur, pan }); const t = audioAt(); if (t >= 0) playHiss(AUD.kit, t + delay, dur, s, pan); }
function audioStrike(kind, s) { flyEvent('strike', s, { of: kind }); const t = audioAt(); if (t >= 0) playStrike(AUD.kit, t, s, kind); }
function audioFoeDeath(s) { flyEvent('death', s); const t = audioAt(); if (t >= 0 && s > 0.02) playFoeDeath(AUD.kit, t + 0.02, s); }
function audioLock() { flyEvent('lock', 1); const t = audioAt(); if (t >= 0) playLock(AUD.kit, t); }
function audioGlass(kind, s, o) {
  o = o || {};
  flyEvent('glass', s, { g: kind, pan: o.pan || 0, dur: o.dur, delay: o.delay || 0, n: o.n, f0: o.f0, f1: o.f1 });
  const t = audioAt();
  if (t >= 0 && s > 0.01) playGlass(AUD.kit, t + (o.delay || 0), kind, s, o);
}
function panned(kit, node, pan) {
  if (!pan || !kit.ctx.createStereoPanner) { node.connect(kit.bus); return; }
  const p = kit.ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); node.connect(p); p.connect(kit.bus);
}

// A viper's hiss as it leaps: breath forced through a narrow gap. Bright noise with a peak that
// climbs as it closes in, a flutter in the breath for rasp, cut off short where the strike lands.
function playHiss(kit, t0, dur, s, pan) {
  const ctx = kit.ctx, src = noiseSource(kit, 'white', t0, dur + 0.2);
  const hp = ctx.createBiquadFilter(), pk = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), am = ctx.createGain(), g = ctx.createGain();
  hp.type = 'highpass'; hp.frequency.value = 2300; hp.Q.value = 0.7;
  pk.type = 'peaking'; pk.Q.value = 1.4; pk.gain.value = 11; pk.frequency.setValueAtTime(4300, t0); pk.frequency.exponentialRampToValueAtTime(7400, t0 + dur);
  lp.type = 'lowpass'; lp.frequency.value = 11000; lp.Q.value = 0.5;
  const lfo = ctx.createOscillator(), depth = ctx.createGain();
  lfo.type = 'triangle'; lfo.frequency.setValueAtTime(38, t0); lfo.frequency.linearRampToValueAtTime(64, t0 + dur); depth.gain.value = 0.22; am.gain.value = 0.78;
  lfo.connect(depth); depth.connect(am.gain); lfo.start(t0); lfo.stop(t0 + dur + 0.2);
  const A = AP.hiss * s;
  g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(A * 0.45, t0 + 0.03); g.gain.linearRampToValueAtTime(A, t0 + dur * 0.85); g.gain.setTargetAtTime(0.0001, t0 + dur, 0.025);
  src.connect(hp); hp.connect(pk); pk.connect(lp); lp.connect(am); am.connect(g); panned(kit, g, pan);
}

// The strike. A whip of air as it lunges, then it lands: a hard edge, a knock with weight under it,
// and — for a viper — the spit of breath that follows; for a fox, a soft gout of flame.
function playStrike(kit, t0, s, kind) {
  const ctx = kit.ctx, out = kit.bus, A = AP.strike * s;
  { // the lunge
    const ta = t0 - 0.05, src = noiseSource(kit, 'white', ta, 0.09), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    bp.type = 'bandpass'; bp.Q.value = 1.1; bp.frequency.setValueAtTime(900, ta); bp.frequency.exponentialRampToValueAtTime(5200, t0);
    g.gain.setValueAtTime(0.0001, ta); g.gain.linearRampToValueAtTime(A * 0.5, t0 - 0.008); g.gain.linearRampToValueAtTime(0.0001, t0 + 0.012);
    src.connect(bp); bp.connect(g); g.connect(out);
  }
  { // the edge
    const src = noiseSource(kit, 'white', t0, 0.06), hp = ctx.createBiquadFilter(), g = ctx.createGain();
    hp.type = 'highpass'; hp.frequency.value = 2500;
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(A * 0.55, t0 + 0.001); g.gain.setTargetAtTime(0.0001, t0 + 0.002, 0.006);
    src.connect(hp); hp.connect(g); g.connect(out);
  }
  { // the knock
    const src = noiseSource(kit, 'pink', t0, 0.3), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    bp.type = 'bandpass'; bp.Q.value = 0.9; bp.frequency.setValueAtTime(760, t0); bp.frequency.exponentialRampToValueAtTime(480, t0 + 0.1);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(A * 2.6, t0 + 0.002); g.gain.setTargetAtTime(0.0001, t0 + 0.004, 0.04);
    src.connect(bp); bp.connect(g); g.connect(out); g.connect(kit.reverbIn);
  }
  { // the weight
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(150, t0); o.frequency.exponentialRampToValueAtTime(52, t0 + 0.12);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(A * 0.8, t0 + 0.006); g.gain.setTargetAtTime(0, t0 + 0.01, 0.07);
    o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + 0.6);
  }
  if (kind === 'viper') { // the spit
    const tb = t0 + 0.008, src = noiseSource(kit, 'white', tb, 0.7), hp = ctx.createBiquadFilter(), pk = ctx.createBiquadFilter(), g = ctx.createGain();
    hp.type = 'highpass'; hp.frequency.value = 3000; hp.Q.value = 0.7;
    pk.type = 'peaking'; pk.Q.value = 1.2; pk.gain.value = 10; pk.frequency.setValueAtTime(6400, tb); pk.frequency.exponentialRampToValueAtTime(4200, tb + 0.3);
    g.gain.setValueAtTime(0.0001, tb); g.gain.linearRampToValueAtTime(AP.hiss * 1.9 * s, tb + 0.01); g.gain.setTargetAtTime(0.0001, tb + 0.02, 0.12);
    src.connect(hp); hp.connect(pk); pk.connect(g); g.connect(out); g.connect(kit.reverbIn);
  } else { // foxfire
    const src = noiseSource(kit, 'pink', t0, 0.8), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    lp.type = 'lowpass'; lp.Q.value = 0.8; lp.frequency.setValueAtTime(1900, t0); lp.frequency.exponentialRampToValueAtTime(300, t0 + 0.45);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(A * 1.3, t0 + 0.03); g.gain.setTargetAtTime(0.0001, t0 + 0.05, 0.16);
    src.connect(lp); lp.connect(g); g.connect(out); g.connect(kit.reverbIn);
  }
}

// A foe dying: its shell gives way in three quick cracks, something wet lets go, and it shrieks, thin and falling.
function playFoeDeath(kit, t0, s) {
  const ctx = kit.ctx, out = kit.bus;
  for (const [dt, a] of [[0, 1], [0.021, 0.7], [0.047, 0.85]]) {
    const t = t0 + dt, src = noiseSource(kit, 'white', t, 0.05), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    bp.type = 'bandpass'; bp.Q.value = 2.5; bp.frequency.value = 2600 * (0.85 + Math.random() * 0.3);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(AP.crack * a * s, t + 0.0006); g.gain.setTargetAtTime(0.0001, t + 0.001, 0.004);
    src.connect(bp); bp.connect(g); g.connect(out);
  }
  {
    const src = noiseSource(kit, 'pink', t0, 0.5), lp = ctx.createBiquadFilter(), am = ctx.createGain(), g = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
    lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(950, t0); lp.frequency.exponentialRampToValueAtTime(420, t0 + 0.2);
    lfo.type = 'sine'; lfo.frequency.value = 55; depth.gain.value = 0.45; am.gain.value = 0.55; lfo.connect(depth); depth.connect(am.gain); lfo.start(t0); lfo.stop(t0 + 0.5);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(AP.squelch * s, t0 + 0.008); g.gain.setTargetAtTime(0.0001, t0 + 0.015, 0.08);
    src.connect(lp); lp.connect(am); am.connect(g); g.connect(out);
  }
  {
    const t = t0 + 0.03, o = ctx.createOscillator(), vib = ctx.createOscillator(), vd = ctx.createGain(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(620, t + 0.42);
    vib.type = 'sine'; vib.frequency.value = 31; vd.gain.value = 90; vib.connect(vd); vd.connect(o.frequency);
    bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(1900, t); bp.frequency.exponentialRampToValueAtTime(900, t + 0.42);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(AP.screech * s, t + 0.012); g.gain.setTargetAtTime(0.0001, t + 0.05, 0.13);
    o.connect(bp); bp.connect(g); g.connect(out); g.connect(kit.reverbIn);
    o.start(t); vib.start(t); o.stop(t + 0.8); vib.stop(t + 0.8);
  }
}

// ---------------------------------------------------------------- glass: the mirror wyrm
// A struck pane rings with a few inharmonic partials (a free plate: about 1 : 2.41 : 4.07 : 6.2) that die
// away at different rates. Everything the wyrm does is built from that ring, from noise shaped as wind,
// and from a short low knock for weight (kept above 100 Hz: a phone gives back nothing lower).
const GLASS_PARTS = [[1, 1, 1], [2.41, 0.55, 0.62], [4.07, 0.3, 0.42], [6.2, 0.16, 0.3]];
function glassPing(kit, out, t, f, a, dec, parts) {
  const ctx = kit.ctx;
  for (let i = 0; i < parts; i++) {
    const [r, g, d] = GLASS_PARTS[i], fr = f * r;
    if (fr > 14000) break;
    const o = ctx.createOscillator(), gg = ctx.createGain();
    o.type = 'sine'; o.frequency.value = fr;
    gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(a * g, t + 0.0015); gg.gain.setTargetAtTime(0, t + 0.002, dec * d);
    o.connect(gg); gg.connect(out); o.start(t); o.stop(t + dec * d * 7 + 0.05);
  }
}
// noise through one filter whose frequency glides from fa to fb, swelling to `peak` at `at` of the way
function glassAir(kit, out, t, dur, type, fa, fb, q, peak, at) {
  const ctx = kit.ctx, src = noiseSource(kit, type === 'lowpass' ? 'pink' : 'white', t, dur + 0.05), f = ctx.createBiquadFilter(), g = ctx.createGain();
  f.type = type; f.Q.value = q; f.frequency.setValueAtTime(fa, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, fb), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + Math.max(0.004, dur * at)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(out);
}
// a short pitched knock: a sine falling from f0 to f1
function glassKnock(kit, out, t, f0, f1, dur, a) {
  const ctx = kit.ctx, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + 0.004); g.gain.setTargetAtTime(0, t + 0.01, dur * 0.35);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur * 2 + 0.05);
}
// a chord of pure tones swelling and rising, as of wet fingers on glass rims
function glassChord(kit, out, t, dur, freqs, rise, a) {
  const ctx = kit.ctx;
  for (const f of freqs) for (const det of [0, 1.7]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f + det, t); o.frequency.exponentialRampToValueAtTime((f + det) * rise, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a, t + dur * 0.85); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.3);
  }
}
// noise beaten by a low-frequency wave: a spinning wheel, beating wings
function glassBeat(kit, out, t, dur, fc, q, r0, r1, a) {
  const ctx = kit.ctx, src = noiseSource(kit, 'white', t, dur + 0.05), f = ctx.createBiquadFilter(), am = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain(), g = ctx.createGain();
  f.type = 'bandpass'; f.frequency.value = fc; f.Q.value = q;
  lfo.frequency.setValueAtTime(r0, t); lfo.frequency.linearRampToValueAtTime(r1, t + dur); depth.gain.value = 0.45; am.gain.value = 0.55;
  lfo.connect(depth); depth.connect(am.gain); lfo.start(t); lfo.stop(t + dur + 0.05);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(a, t + Math.min(0.6, dur * 0.3)); g.gain.setValueAtTime(a, t + dur * 0.75); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(am); am.connect(g); g.connect(out);
}

function playGlass(kit, t0, kind, s, o) {
  const ctx = kit.ctx, A = AP.glass * s, R = Math.random, dur = o.dur || 1, out = ctx.createGain();
  panned(kit, out, o.pan || 0);
  const ping = (t, f, a, dec, parts) => glassPing(kit, out, t, f, a, dec, parts || 2);
  switch (kind) {
    case 'ping': ping(t0, 2200 + R() * 2600, 0.12 * A, 0.22, 2); break;
    case 'peel': {                     // panes working loose from the lattice
      const n = Math.min(14, Math.max(4, o.n || 8));
      for (let i = 0; i < n; i++) ping(t0 + i * 0.05 + R() * 0.03, 1700 + R() * 2800, 0.16 * A, 0.35, 3);
      glassAir(kit, out, t0, 0.45, 'bandpass', 1500, 900, 2, 0.2 * A, 0.2);
      break;
    }
    case 'notice': {                   // it has seen her: a rising call of glass, and a groan in the lattice
      [1480, 1860, 2350, 2960, 3720].forEach((f, i) => ping(t0 + i * 0.09, f, 0.24 * A, 0.7, 3));
      const g = ctx.createOscillator(), vib = ctx.createOscillator(), vd = ctx.createGain(), bp = ctx.createBiquadFilter(), gg = ctx.createGain();
      g.type = 'sawtooth'; g.frequency.setValueAtTime(230, t0); g.frequency.exponentialRampToValueAtTime(330, t0 + 1.1);
      vib.frequency.value = 5.5; vd.gain.value = 6; vib.connect(vd); vd.connect(g.frequency);
      bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 1.6;
      gg.gain.setValueAtTime(0.0001, t0); gg.gain.linearRampToValueAtTime(0.18 * A, t0 + 0.25); gg.gain.setTargetAtTime(0.0001, t0 + 0.7, 0.18);
      g.connect(bp); bp.connect(gg); gg.connect(out); g.start(t0); vib.start(t0); g.stop(t0 + 1.4); vib.stop(t0 + 1.4);
      glassKnock(kit, out, t0, 150, 105, 0.35, 0.25 * A);
      break;
    }
    case 'whoosh': glassAir(kit, out, t0, dur, 'bandpass', o.f0 || 2400, o.f1 || 800, 1.3, 0.5 * A, 0.35); break;
    case 'zip': glassAir(kit, out, t0, 0.32, 'bandpass', 3400, 1300, 2, 0.3 * A, 0.3); break;
    case 'thunk': {                    // a lance into the ground
      glassKnock(kit, out, t0, 190, 105, 0.3, 0.6 * A);
      glassAir(kit, out, t0, 0.18, 'lowpass', 900, 300, 0.8, 0.45 * A, 0.05);
      ping(t0 + 0.01, 2600, 0.14 * A, 0.3, 2); ping(t0 + 0.03, 3300, 0.1 * A, 0.25, 2);
      break;
    }
    case 'whirr': glassBeat(kit, out, t0, dur, 1100, 2.5, 7, 16, 0.3 * A); break;
    case 'flutter': glassBeat(kit, out, t0, dur, 3000, 1.8, 34, 30, 0.13 * A); break;
    case 'clatter': for (let i = 0; i < 8; i++) ping(t0 + R() * 0.5, 2000 + R() * 3000, 0.1 * A, 0.2, 2); break;
    case 'close': {                    // the cage closing: a chord on glass rims, rising, and the panes chiming in faster
      glassChord(kit, out, t0, dur, [520, 780, 1040, 1300], 1.6, 0.05 * A);
      for (let i = 0; i < 18; i++) { const u = i / 18; ping(t0 + dur * Math.sqrt(u), 2000 + 2400 * u + R() * 400, 0.08 * A, 0.3, 2); }
      break;
    }
    case 'seal': glassKnock(kit, out, t0, 170, 110, 0.4, 0.6 * A); glassAir(kit, out, t0, 0.15, 'lowpass', 800, 300, 0.7, 0.4 * A, 0.05); [1320, 1980, 2640].forEach((f) => ping(t0 + 0.01, f, 0.22 * A, 1.0, 3)); break;
    case 'crash': {                    // a great deal of glass breaking at once
      glassAir(kit, out, t0, 0.45, 'highpass', 1800, 1200, 0.7, 0.8 * A, 0.01);
      glassKnock(kit, out, t0, 180, 100, 0.5, 0.8 * A);
      for (let i = 0; i < 26; i++) { const u = i / 26; ping(t0 + u * u * 0.9 + R() * 0.03, 1600 + R() * 4400, (0.22 - 0.16 * u) * A, 0.25 + 0.35 * R(), 2); }
      break;
    }
    case 'rain': for (let i = 0; i < 30; i++) ping(t0 + R() * dur, 1800 + R() * 4200, (0.06 + 0.06 * R()) * A, 0.15 + 0.15 * R(), 2); break;
    case 'hit': {                      // glass striking her
      glassAir(kit, out, t0, 0.06, 'highpass', 3500, 2500, 0.7, 0.9 * A, 0.01);
      for (let i = 0; i < 10; i++) ping(t0 + R() * 0.3, 1800 + R() * 3600, 0.2 * A, 0.3, 2);
      glassKnock(kit, out, t0, 240, 120, 0.18, 0.7 * A);
      break;
    }
    case 'crack': {                    // a summon striking the wyrm
      glassAir(kit, out, t0, 0.05, 'highpass', 4000, 3000, 0.7, 0.8 * A, 0.01);
      for (let i = 0; i < 12; i++) ping(t0 + R() * 0.35, 1500 + R() * 3800, 0.18 * A, 0.4, 2);
      glassAir(kit, out, t0 + 0.02, 0.4, 'bandpass', 1200, 700, 2, 0.25 * A, 0.15);
      break;
    }
    case 'gather': {                   // the whole wyrm lifting into another shape
      glassChord(kit, out, t0, dur, [390, 585, 780], 1.5, 0.05 * A);
      for (let i = 0; i < 24; i++) { const u = i / 24; ping(t0 + dur * (1 - (1 - u) * (1 - u)), 1700 + 2600 * u + R() * 300, 0.09 * A, 0.4, 2); }
      break;
    }
    case 'wing': glassAir(kit, out, t0, 0.5, 'lowpass', 400, 1700, 0.9, 0.45 * A, 0.6); glassAir(kit, out, t0 + 0.45, 0.6, 'lowpass', 1700, 350, 0.9, 0.3 * A, 0.1); for (let i = 0; i < 3; i++) ping(t0 + 0.3 + R() * 0.3, 2500 + R() * 2000, 0.06 * A, 0.3, 2); break;
    case 'dive': {
      const w = ctx.createOscillator(), g = ctx.createGain();
      w.type = 'sine'; w.frequency.setValueAtTime(800, t0); w.frequency.exponentialRampToValueAtTime(2100, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.1 * A, t0 + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.2);
      w.connect(g); g.connect(out); w.start(t0); w.stop(t0 + dur + 0.3);
      glassAir(kit, out, t0, dur, 'bandpass', 1200, 2600, 2, 0.35 * A, 0.85);
      break;
    }
    case 'sing': {                     // the sword: a glass rim stroked until it sings
      const f = 540;
      for (const [r, a] of [[1, 0.16], [2, 0.05], [3, 0.02]]) {
        const w = ctx.createOscillator(), trem = ctx.createOscillator(), td = ctx.createGain(), am = ctx.createGain(), g = ctx.createGain();
        w.type = 'sine'; w.frequency.setValueAtTime(f * r, t0); w.frequency.linearRampToValueAtTime(f * r * 1.05, t0 + dur);
        trem.frequency.value = 5.5; td.gain.value = 0.25; am.gain.value = 0.75; trem.connect(td); td.connect(am.gain);
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(a * A, t0 + 0.7); g.gain.setValueAtTime(a * A, t0 + dur - 0.3); g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
        w.connect(am); am.connect(g); g.connect(out); w.start(t0); trem.start(t0); w.stop(t0 + dur + 0.05); trem.stop(t0 + dur + 0.05);
      }
      break;
    }
    case 'swing': glassAir(kit, out, t0, dur * 0.55, 'bandpass', 350, 2400, 0.9, 0.7 * A, 0.9); glassAir(kit, out, t0 + dur * 0.5, dur * 0.6, 'bandpass', 2400, 500, 0.9, 0.5 * A, 0.05); glassKnock(kit, out, t0 + dur * 0.5, 160, 110, 0.6, 0.3 * A); break;
    default: ping(t0, 3000, 0.1 * A, 0.3, 2);
  }
}

// the aim marker closing: two small ticks, the second higher
function playLock(kit, t0) {
  const ctx = kit.ctx;
  for (const [dt, f] of [[0, 1250], [0.055, 1880]]) {
    const t = t0 + dt, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(AP.lock, t + 0.003); g.gain.setTargetAtTime(0, t + 0.006, 0.018);
    o.connect(g); g.connect(kit.bus); o.start(t); o.stop(t + 0.15);
  }
}

// The stock game's own summon cues (a low drone for the vipers, a three-note chime for the foxes),
// reproduced here only so that offline renders of a scene sound like the live game.
function playStockCast(kit, t0, kind) {
  const ctx = kit.ctx, m = ctx.createGain(); m.gain.value = 0.55; m.connect(kit.limiter);
  const burst = (dur, f0, f1, level, q) => {
    const src = noiseSource(kit, 'white', t0, dur), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    bp.type = 'bandpass'; bp.Q.value = q; bp.frequency.setValueAtTime(f0, t0); bp.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
    g.gain.setValueAtTime(level, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(bp); bp.connect(g); g.connect(m);
  };
  if (kind === 'onryo') {
    const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(78, t0); o.frequency.exponentialRampToValueAtTime(42, t0 + 1.3);
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(240, t0); lp.frequency.exponentialRampToValueAtTime(90, t0 + 1.2);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.08, t0 + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.45);
    o.connect(lp); lp.connect(g); g.connect(m); o.start(t0); o.stop(t0 + 1.5);
    burst(1.1, 80, 500, 0.05, 0.15);
  } else {
    for (const f of [620, 930, 1240]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * 1.08, t0 + 0.7);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.03, t0 + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.85);
      o.connect(g); g.connect(m); o.start(t0); o.stop(t0 + 0.9);
    }
    burst(0.55, 1400, 4200, 0.03, 0.25);
  }
}

// ============================================================================
// 44 foes — something to hunt.
//
// Giant roach-centipedes: a long chain of overlapping shell plates under a broad
// head shield, a pair of legs to every plate, long feeling antennae, pincers in
// front and two prongs behind. They live on the moor around the stones, move in
// bursts — scuttle, freeze, scuttle — bolt when she passes low overhead, and
// keep to dry ground between the stones.
//
// Nothing here is a model file. The body is three instanced shapes (plate, limb
// segment, glowing spot) placed every frame: the head runs a small wander
// brain, the plates follow the exact path the head took, as a real centipede's
// do, and each leg steps in a wave that runs down the body, timed to the
// distance covered, so the feet do not slide. Amber spots along the flanks are
// what you see of them from the air at night.
//
// They are practice targets: a summon that reaches one kills it (48 summon),
// and it comes back somewhere else a few seconds later.
// ============================================================================

const FOE = {
  list: [], plates: null, limbs: null, spots: null, shown: true, kills: 0,
  P: {
    segs: 12, spacing: 0.34, clearance: 0.2,
    ringIn: 11, ringOut: 140,            // where they live: metres from the home stone
    scurry: [4.2, 7.5], flee: 9.5,       // m/s
    respawn: [3.5, 6],                   // seconds
    stride: 0.62,                        // metres of travel per leg cycle
  },
};
const FOE_TRAIL = 72, FOE_STEP = 0.1;
let _fo = null;

function foeGround(x, z) { return Math.max(landHeight(x, z), LAND.waterLevel - 0.1); }

function setupFoes() {
  const tier = UP.tier, n = tier.name === 'low' ? 4 : tier.name === 'medium' ? 6 : 8, S = FOE.P.segs;
  _fo = { m: new T.Matrix4(), c: new T.Color(), v: new T.Vector3(), w: new T.Vector3(), p: { x: 0, z: 0 }, sx: new Float32Array(S), sy: new Float32Array(S), sz: new Float32Array(S), np: 0, nl: 0, ns: 0 };

  // ---- a shell plate: a low dome with a flat belly, a faint keel, and a back edge that laps over the next plate
  const pg = new T.SphereGeometry(1, 14, 9), pp = pg.attributes.position, col = new Float32Array(pp.count * 3);
  for (let i = 0; i < pp.count; i++) {
    let x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i);
    const rim = smooth(0.6, 1.0, Math.hypot(x, z));
    if (y < 0) y *= 0.2; else y = y * (1 - 0.35 * rim) + 0.1 * Math.exp(-x * x * 9);
    if (z < 0) z *= 1.22;
    pp.setXYZ(i, x, y, z);
    // dark shell, amber where it thins toward the rim, pale underneath
    if (y < -0.02) { col[i * 3] = 0.10; col[i * 3 + 1] = 0.07; col[i * 3 + 2] = 0.045; }
    else { const r2 = rim * rim; col[i * 3] = lerp(0.020, 0.13, r2); col[i * 3 + 1] = lerp(0.011, 0.052, r2); col[i * 3 + 2] = lerp(0.008, 0.015, r2); }
  }
  pg.setAttribute('color', new T.BufferAttribute(col, 3)); pg.computeVertexNormals(); smoothSeams(pg);
  // wet-looking shell, but dark: a narrow gleam along the keel, not a mirror for the moon
  const shell = new T.MeshPhysicalMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.5, metalness: 0.0 });
  shell.clearcoat = 0.3; shell.clearcoatRoughness = 0.42; shell.specularIntensity = 0.35; shell.envMapIntensity = 0.6;
  const plates = new T.InstancedMesh(pg, shell, n * S);
  // ---- a limb segment: a tapered rod from the origin to +Y
  const lg = new T.CylinderGeometry(0.55, 1, 1, 5, 1); lg.translate(0, 0.5, 0);
  lg.setAttribute('color', new T.BufferAttribute(new Float32Array(lg.attributes.position.count * 3).fill(1), 3));
  const limbs = new T.InstancedMesh(lg, shell, n * (4 * S + 10));
  // ---- the lights along its flanks, and its eyes
  const sg = new T.SphereGeometry(1, 7, 5);
  const glow = new T.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec3 vC;
      void main() {
        #ifdef USE_INSTANCING_COLOR
          vC = instanceColor;
        #else
          vC = vec3(1.0);
        #endif
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `varying vec3 vC; void main() { gl_FragColor = vec4(vC, 1.0); }`,
  });
  glow.toneMapped = false;
  const spots = new T.InstancedMesh(sg, glow, n * 2 * S);
  const c = _fo.c, rnd = mulberry32(8128);
  for (let i = 0; i < n * S; i++) { const t = 0.8 + rnd() * 0.45; c.setRGB(t, t * (0.92 + rnd() * 0.12), t); plates.setColorAt(i, c); }
  for (let i = 0; i < limbs.count; i++) { c.setRGB(0.075, 0.036, 0.016); limbs.setColorAt(i, c); }    // legs: thin, reddish
  for (let i = 0; i < spots.count; i++) { c.setRGB(1, 0.42, 0.06); spots.setColorAt(i, c); }
  for (const m of [plates, limbs, spots]) { m.frustumCulled = false; m.receiveShadow = false; G.scene.add(m); }
  plates.castShadow = tier.name !== 'low'; plates.receiveShadow = true; limbs.castShadow = false; spots.castShadow = false;
  plates.name = 'violet-foe-plates'; limbs.name = 'violet-foe-limbs'; spots.name = 'violet-foe-spots';
  FOE.plates = plates; FOE.limbs = limbs; FOE.spots = spots;

  for (let k = 0; k < n; k++) {
    const f = { id: k, alive: true, x: 0, y: 0, z: 0, yaw: 0, speed: 0, want: 0, turn: 0, mode: 'idle', t: 0, gait: 0, fade: 1, flash: 0, scale: 1, killer: '',
      tx: new Float32Array(FOE_TRAIL), tz: new Float32Array(FOE_TRAIL), trailAt: 0, trailN: 0, seg: new Float32Array(S * 3), ax: 0, ay: 0, az: 0 };
    foeSpawn(f, true);
    FOE.list.push(f);
  }
  updateFoes(0);
}

function foeSpawn(f, first) {
  const P = FOE.P, b = G.flight.position;
  for (let tries = 0; tries < 60; tries++) {
    const a = Math.random() * TAU, r = lerp(P.ringIn + 9, P.ringOut - 15, Math.sqrt(Math.random()));
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (landHeight(x, z) < LAND.waterLevel + 0.3) continue;
    if (LAND.stones.some((s) => Math.hypot(x - s.x, z - s.z) < s.radius + 2.5)) continue;
    if (!first && Math.hypot(x - b.x, z - b.z) < 20) continue;
    f.x = x; f.z = z; break;
  }
  f.yaw = Math.random() * TAU; f.speed = 0; f.mode = 'idle'; f.t = 0.3 + Math.random() * 1.2; f.alive = true;
  f.gait = Math.random(); f.fade = 1; f.flash = 0; f.scale = 0.85 + Math.random() * 0.4; f.killer = '';
  // lay the body out straight behind the head
  f.trailAt = 0; f.trailN = FOE_TRAIL;
  for (let k = 0; k < FOE_TRAIL; k++) { const i = (FOE_TRAIL - k) % FOE_TRAIL; f.tx[i] = f.x - Math.sin(f.yaw) * k * FOE_STEP; f.tz[i] = f.z - Math.cos(f.yaw) * k * FOE_STEP; }
}

// the point on the head's own path, D metres back
function foeTrail(f, D, out) {
  let x0 = f.x, z0 = f.z, acc = 0;
  for (let k = 0; k < f.trailN; k++) {
    const i = (f.trailAt - k + FOE_TRAIL) % FOE_TRAIL, x1 = f.tx[i], z1 = f.tz[i], d = Math.hypot(x1 - x0, z1 - z0);
    if (acc + d >= D) { const u = d > 1e-6 ? (D - acc) / d : 0; out.x = x0 + (x1 - x0) * u; out.z = z0 + (z1 - z0) * u; return; }
    acc += d; x0 = x1; z0 = z1;
  }
  out.x = x0; out.z = z0;
}

function foeThink(f, dt) {
  const P = FOE.P, bird = G.flight.position;
  f.t -= dt; f.flash = damp(f.flash, 0, 5, dt);
  if (f.mode === 'struck') { f.speed = damp(f.speed, 0, 9, dt); if (f.t <= 0) { f.mode = 'dying'; f.t = 0.9; } return; }
  if (f.mode === 'dying') {
    f.fade = clamp01(f.t / 0.9);
    if (f.t <= 0) { f.alive = false; f.mode = 'gone'; f.t = lerp(P.respawn[0], P.respawn[1], Math.random()); }
    return;
  }
  if (f.mode === 'gone') { if (f.t <= 0) foeSpawn(f, false); return; }
  // startled when she passes low overhead
  if (f.mode !== 'flee' && G.flight.mode === 'flying' && Math.hypot(bird.x - f.x, bird.z - f.z) < 8 && bird.y - f.y < 7) {
    f.mode = 'flee'; f.t = 1.2 + Math.random() * 0.8; f.turn = 0;
    f.yaw = Math.atan2(f.x - bird.x, f.z - bird.z) + (Math.random() - 0.5) * 0.9;
  }
  if (f.t <= 0) {
    if (f.mode === 'idle') {
      f.mode = 'scurry'; f.t = 0.5 + Math.random() * 1.5; f.want = lerp(P.scurry[0], P.scurry[1], Math.random());
      f.yaw += (Math.random() - 0.5) * 2.2; f.turn = (Math.random() - 0.5) * 1.6;
    } else { f.mode = 'idle'; f.t = 0.25 + Math.random() * 1.3; }
  }
  const want = f.mode === 'scurry' ? f.want : f.mode === 'flee' ? P.flee : 0;
  f.speed = damp(f.speed, want, want > f.speed ? 9 : 6, dt);
  if (f.speed < 0.05) return;
  // steer: wander, and turn away from water, stones and the edge of their range
  let turn = f.turn + (vnoise2(UP.clock * 0.9 + f.id * 7.3, f.id * 3.1, 61) - 0.5) * 2.4;
  const ax = f.x + Math.sin(f.yaw) * 1.8, az = f.z + Math.cos(f.yaw) * 1.8, ar = Math.hypot(ax, az);
  let blocked = ar > P.ringOut || ar < P.ringIn || landHeight(ax, az) < LAND.waterLevel + 0.15;
  if (!blocked) for (const s of LAND.stones) if (Math.hypot(ax - s.x, az - s.z) < s.radius + 1.0) { blocked = true; break; }
  if (blocked) {
    const safe = Math.atan2(-f.x, -f.z) + (ar < P.ringIn ? Math.PI : 0);     // toward the middle of their range
    turn = Math.sign(wrapPi(safe - f.yaw) || 1) * 5.5;
    f.speed = Math.min(f.speed, want * 0.4 + 0.6);
  }
  f.yaw = wrapPi(f.yaw + turn * dt);
  f.x += Math.sin(f.yaw) * f.speed * dt; f.z += Math.cos(f.yaw) * f.speed * dt;
  f.gait += (f.speed * dt) / (P.stride * f.scale);
  const i = f.trailAt;
  if (Math.hypot(f.x - f.tx[i], f.z - f.tz[i]) >= FOE_STEP) { const j = (i + 1) % FOE_TRAIL; f.tx[j] = f.x; f.tz[j] = f.z; f.trailAt = j; f.trailN = Math.min(FOE_TRAIL, f.trailN + 1); }
}

// A limb segment from (ax,ay,az) to (bx,by,bz), r thick at its root.
function foeLimb(ax, ay, az, bx, by, bz, r) {
  const yx = bx - ax, yy = by - ay, yz = bz - az, len = Math.hypot(yx, yy, yz) || 1e-6;
  // one perpendicular from the cross with world up (or world X when the limb is near vertical), the other from their cross
  let nx, ny, nz;
  if (Math.abs(yy) > 0.95 * len) { nx = 0; ny = yz; nz = -yy; } else { nx = yz; ny = 0; nz = -yx; }
  const nl = r / (Math.hypot(nx, ny, nz) || 1e-6); nx *= nl; ny *= nl; nz *= nl;
  let mx = ny * yz - nz * yy, my = nz * yx - nx * yz, mz = nx * yy - ny * yx;       // n × limb: keeps the faces outward
  const ml = r / (Math.hypot(mx, my, mz) || 1e-6); mx *= ml; my *= ml; mz *= ml;
  _fo.m.set(nx, yx, mx, ax, ny, yy, my, ay, nz, yz, mz, az, 0, 0, 0, 1);
  FOE.limbs.setMatrixAt(_fo.nl++, _fo.m);
}
function foeSpot(x, y, z, r, cr, cg, cb) {
  _fo.m.set(r, 0, 0, x, 0, r, 0, y, 0, 0, r, z, 0, 0, 0, 1);
  FOE.spots.setMatrixAt(_fo.ns, _fo.m); _fo.c.setRGB(cr, cg, cb); FOE.spots.setColorAt(_fo.ns++, _fo.c);
}

function foePose(f, t) {
  const P = FOE.P, S = P.segs, o = _fo, m = o.m, sx = o.sx, sy = o.sy, sz = o.sz;
  if (!f.alive) {       // gone: fold its shapes away to nothing
    m.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1);
    for (let i = 0; i < S; i++) FOE.plates.setMatrixAt(o.np++, m);
    for (let i = 0; i < 4 * S + 10; i++) FOE.limbs.setMatrixAt(o.nl++, m);
    for (let i = 0; i < 2 * S; i++) FOE.spots.setMatrixAt(o.ns++, m);
    return;
  }
  const dying = f.mode === 'dying', struck = f.mode === 'struck';
  const curl = struck ? 0.45 : dying ? 1 - 0.55 * f.fade : 0;            // legs fold in as it dies
  const sc = f.scale * (dying ? 0.3 + 0.7 * f.fade : 1), moving = clamp01(f.speed / 3);
  for (let i = 0; i < S; i++) {
    foeTrail(f, i * P.spacing * f.scale, o.p);
    let x = o.p.x, z = o.p.z;
    if (struck || dying) { const w = Math.sin(t * 36 + i * 1.3) * 0.13 * f.scale * (struck ? 1 : f.fade); x += Math.cos(f.yaw) * w; z -= Math.sin(f.yaw) * w; }
    sx[i] = x; sz[i] = z;
    sy[i] = foeGround(x, z) + (P.clearance + 0.025 * Math.sin(f.gait * Math.PI - i * 0.8) * moving) * sc - (dying ? (1 - f.fade) * 0.22 : 0);
    f.seg[i * 3] = x; f.seg[i * 3 + 1] = sy[i]; f.seg[i * 3 + 2] = z;
  }
  f.y = sy[0]; f.ax = sx[2]; f.ay = sy[2] + 0.12 * sc; f.az = sz[2];
  const lightBase = (struck ? 2 + 9 * f.flash : f.mode === 'flee' ? 3.2 : f.mode === 'scurry' ? 2.1 : 1.6) * (dying ? f.fade : 1) + 4 * f.flash;
  for (let i = 0; i < S; i++) {
    const a = Math.max(i - 1, 0), b = Math.min(i + 1, S - 1);
    let fx = sx[a] - sx[b], fy = sy[a] - sy[b], fz = sz[a] - sz[b];
    const fl = Math.hypot(fx, fy, fz) || 1e-6; fx /= fl; fy /= fl; fz /= fl;
    let rx = fz, rz = -fx; const rl = Math.hypot(rx, rz) || 1e-6; rx /= rl; rz /= rl;      // her left of travel, level
    const ux = fy * rz - 0, uy = fz * rx - fx * rz, uz = -fy * rx;                          // up = forward × right … (right has no y)
    const w = i === 0 ? 1.3 : i >= S - 3 ? [0.86, 0.7, 0.52][i - (S - 3)] : 1 + 0.07 * Math.sin(i * 1.9 + f.id);
    const hw = 0.27 * w * sc, hh = (i === 0 ? 0.13 : 0.11) * sc, hl = (i === 0 ? 0.31 : 0.25) * sc;
    const px = sx[i], py = sy[i], pz = sz[i];
    m.set(rx * hw, ux * hh, fx * hl, px, 0, uy * hh, fy * hl, py, rz * hw, uz * hh, fz * hl, pz, 0, 0, 0, 1);
    FOE.plates.setMatrixAt(o.np++, m);
    const lw = w * sc;
    if (i === 0) {
      for (let s = -1; s <= 1; s += 2) {
        // antennae: five joints each, feeling ahead and to the side
        let ax = px + fx * 0.22 * sc + rx * s * 0.09 * sc, ay = py + 0.05 * sc, az = pz + fz * 0.22 * sc + rz * s * 0.09 * sc;
        for (let k = 0; k < 5; k++) {
          const ang = 0.3 + 0.17 * k + 0.24 * Math.sin(t * 2.7 + k * 0.9 + s * 1.3 + f.id) + (f.mode === 'flee' ? 0.5 : 0), up = 0.42 - 0.17 * k;
          let dx = fx * Math.cos(ang) + rx * s * Math.sin(ang), dy = up, dz = fz * Math.cos(ang) + rz * s * Math.sin(ang);
          const dl = 0.36 * sc / Math.hypot(dx, dy, dz);
          const bx = ax + dx * dl, by = Math.max(ay + dy * dl, py - 0.12 * sc), bz = az + dz * dl;
          foeLimb(ax, ay, az, bx, by, bz, (0.02 - 0.003 * k) * sc); ax = bx; ay = by; az = bz;
        }
        // pincers, working
        const open = 0.5 + 0.5 * Math.sin(t * 6 + f.id), jx = px + fx * 0.2 * sc + rx * s * 0.1 * sc, jy = py - 0.04 * sc, jz = pz + fz * 0.2 * sc + rz * s * 0.1 * sc;
        foeLimb(jx, jy, jz, jx + fx * 0.17 * sc - rx * s * (0.02 + 0.06 * (1 - open)) * sc, jy - 0.01 * sc, jz + fz * 0.17 * sc - rz * s * (0.02 + 0.06 * (1 - open)) * sc, 0.036 * sc);
        // eyes
        foeSpot(px + fx * 0.19 * sc + rx * s * 0.075 * sc, py + 0.07 * sc, pz + fz * 0.19 * sc + rz * s * 0.075 * sc, 0.04 * sc, 1.0 * lightBase, 0.16 * lightBase, 0.05 * lightBase);
      }
      continue;
    }
    const ground = py - P.clearance * sc;
    for (let s = -1; s <= 1; s += 2) {
      // a leg: hip on the plate's edge, knee up and out, foot on the ground; the step runs down the body as a wave
      const ph = f.gait * TAU + i * 1.05 + (s > 0 ? Math.PI : 0);
      const swing = Math.sin(ph) * 0.17 * sc * (0.25 + 0.75 * moving) + 0.012 * Math.sin(t * 5 + i + s), lift = Math.max(0, Math.cos(ph)) * 0.09 * sc * moving;
      const reach = (0.66 * lw + 0.06 * sc) * (1 - 0.62 * curl);
      const hx = px + rx * s * 0.2 * lw, hy = py - 0.03 * sc, hz = pz + rz * s * 0.2 * lw;
      const tx = px + rx * s * reach + fx * swing, ty = ground + lift + curl * 0.24 * sc, tz = pz + rz * s * reach + fz * swing;
      const kx = (hx + tx) / 2 + rx * s * 0.06 * sc, ky = (hy + ty) / 2 + 0.24 * sc * (1 - 0.5 * curl), kz = (hz + tz) / 2 + rz * s * 0.06 * sc;
      foeLimb(hx, hy, hz, kx, ky, kz, 0.036 * sc); foeLimb(kx, ky, kz, tx, ty, tz, 0.027 * sc);
      // a light on each flank; a pulse runs down the body
      const I = lightBase * (0.72 + 0.28 * Math.sin(t * 3.2 - i * 0.7 + f.id));
      foeSpot(px + rx * s * 0.17 * lw + ux * 0.075 * sc, py + uy * 0.075 * sc, pz + rz * s * 0.17 * lw + uz * 0.075 * sc, 0.026 * sc, 1.0 * I, 0.42 * I, 0.06 * I);
      if (i === S - 1) {        // the two tail prongs
        const cx = px - fx * 0.18 * sc + rx * s * 0.07 * sc, cz = pz - fz * 0.18 * sc + rz * s * 0.07 * sc;
        foeLimb(cx, py, cz, cx - fx * 0.55 * sc + rx * s * 0.2 * sc, py + 0.06 * sc, cz - fz * 0.55 * sc + rz * s * 0.2 * sc, 0.028 * sc);
      }
    }
  }
}

function updateFoes(dt) {
  if (!FOE.plates) return;
  // they keep to the home moor: when she is far away there is nothing to run or draw
  const cam = G.camera.position, near = Math.hypot(cam.x, cam.z) < FOE.P.ringOut + 220;
  if (near !== FOE.shown) { FOE.shown = near; FOE.plates.visible = FOE.limbs.visible = FOE.spots.visible = near; }
  if (!near) return;
  _fo.np = 0; _fo.nl = 0; _fo.ns = 0;
  const t = UP.clock;
  for (const f of FOE.list) { if (dt > 0) foeThink(f, dt); foePose(f, t); }
  FOE.plates.instanceMatrix.needsUpdate = true; FOE.limbs.instanceMatrix.needsUpdate = true; FOE.spots.instanceMatrix.needsUpdate = true;
  if (FOE.spots.instanceColor) FOE.spots.instanceColor.needsUpdate = true;
}

// ---- what the aim and the summons ask of them
function foeTargetable(f) { if (f.dragon) return dragonTargetable(); return f.alive && f.mode !== 'struck' && f.mode !== 'dying' && f.mode !== 'gone'; }
// everything the aim may take: the crawlers, and the wyrm when it can be struck
const _foeCand = [];
function foeCandidates() { _foeCand.length = 0; for (const f of FOE.list) _foeCand.push(f); if (DRG.ready && dragonTargetable()) _foeCand.push(DRG.proxy); return _foeCand; }
// the nearest live one with any plate within r of a point
function foeNear(x, y, z, r) {
  let best = null, bd = r;
  for (const f of FOE.list) {
    if (!foeTargetable(f)) continue;
    for (let i = 0; i < FOE.P.segs; i++) {
      const d = Math.hypot(f.seg[i * 3] - x, f.seg[i * 3 + 1] - y, f.seg[i * 3 + 2] - z);
      if (d < bd) { bd = d; best = f; }
    }
  }
  return best || dragonNear(x, y, z, r);
}
// kind: 'viper' | 'fox' — what struck it
function foeHit(f, kind) {
  if (f.dragon) return dragonHit(f, kind);
  if (!foeTargetable(f)) return false;
  f.mode = 'struck'; f.t = 0.42; f.flash = 1; f.killer = kind; FOE.kills++;
  const sp = G.spirits, smoke = sp && sp.smoke, color = kind === 'fox' ? sp.foxSmoke : sp.viperSmoke;
  if (smoke) for (let i = 0; i < FOE.P.segs; i += 2) {
    _fo.v.set(f.seg[i * 3], f.seg[i * 3 + 1] + 0.1, f.seg[i * 3 + 2]); _fo.w.set((Math.random() - 0.5) * 0.8, 0.5 + Math.random() * 0.7, (Math.random() - 0.5) * 0.8);
    smoke.spawn({ position: _fo.v, velocity: _fo.w, life: 1.0, size: 0.55, color, grow: 0.5 });
  }
  audioFoeDeath(clamp01(1.3 - Math.hypot(G.camera.position.x - f.x, G.camera.position.z - f.z) / 80));
  return true;
}

// ============================================================================
// 46 aim — lock on.
//
// Hold F (or the Aim button on a touch screen) and the nearest foe ahead of her
// is taken as the target: the camera swings in behind and above her on the line
// to it and tightens its lens, so she sits low in the frame with the target above,
// and a marker closes on the target until it locks. A summon cast while a
// target is held goes for that target (48 summon). Let go and the camera
// returns to the chase.
//
// Without holding anything, a faint marker still shows which foe would be
// taken, and a summon cast with one almost dead ahead goes for it anyway — so
// you can also aim by pointing her at it.
// ============================================================================

const AIM = {
  held: false, touch: false, blend: 0, lock: 0, locked: false, target: null, soft: null, side: 1, el: null, label: null, shown: '',
  P: {
    range: 80, cone: 0.95, keepCone: 1.35,    // metres; radians off her heading to pick one up, and to keep it
    lockTime: 0.3,
    dist: 2.6, rise: 0.3, side: 0.45, toTarget: 0.6, fov: -13,  // camera distance (× her size), its angle above her line to the target (rad), sideways offset, how far the lens turns from her toward the target
    pointCone: 0.24, pointRange: 45,          // "aim by pointing"
  },
};
let _aimA, _aimB, _aimP;

function setupAim() {
  _aimA = new T.Vector3(); _aimB = new T.Vector3(); _aimP = new T.Vector3();
  const st = document.createElement('style');
  st.textContent = `
    #vf-lock{position:fixed;left:0;top:0;width:0;height:0;z-index:3;pointer-events:none;opacity:0;transition:opacity .12s}
    #vf-lock i{position:absolute;left:0;top:0;width:var(--s,64px);height:var(--s,64px);margin:calc(var(--s,64px) / -2) 0 0 calc(var(--s,64px) / -2);border:1.5px solid rgba(239,230,244,.85);transform:rotate(45deg);box-sizing:border-box}
    #vf-lock b{position:absolute;left:18px;top:-40px;font-size:11px;font-weight:400;letter-spacing:.14em;text-transform:uppercase;color:rgba(239,230,244,.8);white-space:nowrap}
    #vf-lock.locked i{border-color:#ff3a4e;box-shadow:0 0 12px rgba(255,58,78,.6)}
    #vf-lock.locked b{color:#ff8a96}
    #t-aim{grid-column:1 / span 2;height:54px}
    #t-aim.on{border-color:#ff3a4e;color:#ff8a96}`;
  document.head.appendChild(st);
  const el = document.createElement('div'); el.id = 'vf-lock'; el.innerHTML = '<i></i><b></b>';
  document.body.appendChild(el); AIM.el = el; AIM.label = el.querySelector('b');

  // a touch button, above the stock four
  const pad = document.querySelector('.touch-buttons');
  if (pad) {
    const b = document.createElement('button'); b.id = 't-aim'; b.type = 'button'; b.textContent = 'Aim';
    pad.insertBefore(b, pad.firstChild);
    const set = (on) => (e) => { e.preventDefault(); AIM.touch = on; b.classList.toggle('on', on); if (on && b.setPointerCapture && e.pointerId !== undefined) { try { b.setPointerCapture(e.pointerId); } catch (err) { /* not capturable: fine */ } } };
    b.addEventListener('pointerdown', set(true));
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, set(false));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // the aim view rides on the chase camera's own placement
  const chase = G.chase, place0 = chase.place;
  chase.place = function (flight, spiritsOut) { place0.call(this, flight, spiritsOut); aimPlace(this, flight); };
}

function updateAim(dt) {
  if (!AIM.el) return;
  const g = G, f = g.flight, P = AIM.P, bp = f.position;
  const away = g.chase.phase !== 'idle';                       // the camera is off following a summon
  const want = !!g.started && !away && (g.input.keys.has('KeyF') || AIM.touch) && (f.mode === 'flying' || f.mode === 'perched');
  let best = null, bestScore = 1e9, cur = null;
  for (const e of foeCandidates()) {
    if (!foeTargetable(e)) continue;
    const range = e.dragon ? P.range * 1.9 : P.range;                       // the wyrm is big: it can be taken from farther off
    const dx = e.ax - bp.x, dy = e.ay - bp.y, dz = e.az - bp.z, d = Math.hypot(dx, dy, dz), off = Math.abs(wrapPi(Math.atan2(dx, dz) - f.yaw));
    if (e === AIM.target && AIM.held && d < range * 1.25 && off < P.keepCone) cur = e;
    if (d > range || off > P.cone) continue;
    const score = off + (d / range) * 0.6;
    if (score < bestScore) { bestScore = score; best = e; }
  }
  AIM.soft = best;
  if (want) {
    const tgt = cur || best;
    if (tgt !== AIM.target) { AIM.target = tgt; AIM.lock = 0; AIM.locked = false; }
    if (tgt) {
      AIM.lock = Math.min(1, AIM.lock + dt / P.lockTime);
      if (AIM.lock >= 1 && !AIM.locked) { AIM.locked = true; audioLock(); }
      _aimP.set(tgt.ax, tgt.ay, tgt.az);
      AIM.side = damp(AIM.side, Math.sign(wrapPi(Math.atan2(tgt.ax - bp.x, tgt.az - bp.z) - f.yaw)) || 1, 4, dt);
    }
  } else { AIM.target = null; AIM.lock = 0; AIM.locked = false; }
  AIM.held = want;
  AIM.blend = damp(AIM.blend, want && AIM.target ? 1 : 0, want ? 7 : 5, dt);

  // the marker
  const show = away ? null : want ? AIM.target : AIM.soft;
  let state = '';
  if (show && g.started) {
    _aimA.set(show.ax, show.ay, show.az).project(g.camera);
    if (_aimA.z < 1 && Math.abs(_aimA.x) < 1.05 && Math.abs(_aimA.y) < 1.05) {
      const x = (_aimA.x * 0.5 + 0.5) * window.innerWidth, y = (-_aimA.y * 0.5 + 0.5) * window.innerHeight;
      const size = want ? Math.round(lerp(96, 46, smooth(0, 1, AIM.lock))) : 24;
      AIM.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      state = (want ? (AIM.locked ? 'L' : 'A') : 'S') + size;
      if (state !== AIM.shown) {
        AIM.el.style.setProperty('--s', size + 'px'); AIM.el.style.opacity = want ? '1' : '0.4'; AIM.el.classList.toggle('locked', AIM.locked);
      }
      const d = Math.round(Math.hypot(show.ax - bp.x, show.ay - bp.y, show.az - bp.z)), text = want ? (AIM.locked ? 'Locked ' : 'Locking ') + d + ' m' : '';
      if (AIM.label.textContent !== text) AIM.label.textContent = text;
    }
  }
  if (!state && AIM.shown) AIM.el.style.opacity = '0';
  AIM.shown = state;
}

// The aim view. The camera sits behind her on the line from the target through her, raised by a fixed
// angle above her line of sight to it, and points between the two, nearer the target — so on screen
// she is always low in the frame with the target above her, however far, near or far below it is.
function aimPlace(chase, flight) {
  const k = AIM.blend;
  if (k < 0.002) return;
  const P = AIM.P, S = BIRD.scale, n = flight.position;
  let tx = _aimP.x - n.x, tz = _aimP.z - n.z; const D = Math.hypot(tx, tz);
  if (D > 0.5) { tx /= D; tz /= D; } else { tx = Math.sin(flight.yaw); tz = Math.cos(flight.yaw); }
  const phi = clamp(Math.atan2(n.y - _aimP.y, Math.max(D, 0.5)) + P.rise, 0.28, 1.3), R = P.dist * S, side = -AIM.side * P.side * S;
  _aimA.set(n.x - tx * R * Math.cos(phi) + tz * side, n.y + R * Math.sin(phi), n.z - tz * R * Math.cos(phi) - tx * side);
  // the lens: between the direction to her and the direction to the target
  let bx = n.x - _aimA.x, by = n.y - _aimA.y, bz = n.z - _aimA.z; const bl = Math.hypot(bx, by, bz) || 1;
  let ux = _aimP.x - _aimA.x, uy = _aimP.y - _aimA.y, uz = _aimP.z - _aimA.z; const ul = Math.hypot(ux, uy, uz) || 1;
  const w = P.toTarget;
  _aimB.set(bx / bl * (1 - w) + ux / ul * w, by / bl * (1 - w) + uy / ul * w, bz / bl * (1 - w) + uz / ul * w).normalize().multiplyScalar(12).add(_aimA);
  // the stock camera trails its target by (her velocity / its rate): put both points that far ahead so it lands where intended
  if (flight.mode === 'flying') {
    const q = 1 / STOCK_FOLLOW_RATE, v = Math.min(flight.speed, 30), vx = Math.sin(flight.yaw) * Math.cos(flight.pitch) * v * q, vy = (Math.sin(flight.pitch) * v + FLY.vs) * q, vz = Math.cos(flight.yaw) * Math.cos(flight.pitch) * v * q;
    _aimA.x += vx; _aimA.y += vy; _aimA.z += vz; _aimB.x += vx; _aimB.y += vy; _aimB.z += vz;
  }
  chase.desired.lerp(_aimA, k); chase.lookTarget.lerp(_aimB, k);
}

// what a summon cast this instant should go for
function aimPick() {
  if (AIM.held && AIM.target && foeTargetable(AIM.target)) return AIM.target;
  const s = AIM.soft, f = G.flight;
  if (!s || !foeTargetable(s)) return null;
  const dx = s.ax - f.position.x, dz = s.az - f.position.z;
  return Math.abs(wrapPi(Math.atan2(dx, dz) - f.yaw)) < AIM.P.pointCone && Math.hypot(dx, s.ay - f.position.y, dz) < AIM.P.pointRange ? s : null;
}

// ============================================================================
// 48 summon — the leap and the strike.
//
// Stock, a summon appeared in front of her and played a slow set piece in open
// air (the vipers swam for two seconds, coiled, struck at nothing; the foxes
// stalked for four), while the camera watched from a fixed spot and was back on
// her before the strike came. Now a summon attacks at once:
//   • it leaps — fast out of the gate, easing in — to its target: the foe she
//     has locked (46 aim), or one almost dead ahead, or failing that a point
//     ahead of her. A target that moves is followed all the way in.
//   • it stops its own reach short and strikes (the model's Strike / Lunge
//     clip, sped up a little). At the instant the clip connects, anything of
//     a foe's within reach of its head is hit: that is the collision.
//   • the camera goes with it — behind and above the summon, looking past it
//     at where it is going — for the second or so the attack takes, holds a
//     beat on the hit, and comes back to her. She flies level meanwhile (the
//     stock level-assist).
// A free cast that passes close to a foe on the way takes it.
// ============================================================================

const SUM = {
  pending: null, cast: null, casts: 0, hits: 0,
  P: {
    speed: 27, leap: [0.42, 0.85],           // m/s over the leap; its shortest and longest, seconds
    reach: 19,                                // metres ahead when there is nothing to go for
    standOff: { viper: 0.6, fox: 0.8 },       // how far short of the target it stops: the reach of its head in the clip
    hitAt: { viper: 0.1, fox: 0.58 },         // clip time at which the head is furthest forward (measured from the models)
    clipFrom: { viper: 0, fox: 0.15 },        // where in the clip to start (the fox's crouch is shortened)
    clipRate: { viper: 1.0, fox: 1.5 },
    hitRadius: 1.7,
    linger: 0.45, maxHold: 2.4,
    cam: { back: 3.3, up: 1.25, side: 1.0, toTarget: 0.45 },
  },
  cam: { has: false, v: null, prev: null },
};
let _suA, _suB, _suC, _suD;

function setupSummon() {
  const sp = G.spirits, chase = G.chase, any = sp && (sp.vipers[0] || sp.foxes[0]);
  if (!any) return;
  _suA = new T.Vector3(); _suB = new T.Vector3(); _suC = new T.Vector3(); _suD = new T.Vector3();
  SUM.cam.v = new T.Vector3(); SUM.cam.prev = new T.Vector3();

  const proto = Object.getPrototypeOf(any), launch0 = proto.launch, update0 = proto.update, quiet0 = proto.quiet;
  proto.launch = function (pos, heading) { launch0.call(this, pos, heading); this.vf = null; if (SUM.pending) summonBegin(this, SUM.pending, heading); };
  proto.update = function (dt) { if (this.vf) summonStep(this, dt); else update0.call(this, dt); };
  proto.quiet = function () { this.vf = null; quiet0.call(this); };

  const cast0 = sp.cast.bind(sp);
  sp.cast = function (kind, pos, fwd) {
    const c = { kind, foe: aimPick(), from: pos.clone(), fwd: fwd.clone(), n: 0, at: UP.clock, hit: -1, hitFoe: false, spirits: [] };
    SUM.pending = c;
    let focus = null;
    try { focus = cast0(kind, pos, fwd); } finally { SUM.pending = null; }
    if (focus) {
      SUM.cast = c; SUM.casts++; flyEvent('cast', 1, { of: kind });
      // each viper hisses as it goes, a breath apart
      if (kind === 'onryo') c.spirits.forEach((s, i) => audioHiss(Math.max(0, -s.vf.t), s.vf.dur + 0.12, c.spirits.length > 1 ? 0.72 : 1, (i - (c.spirits.length - 1) / 2) * 0.5));
    }
    return focus;
  };

  // the camera goes with the summon instead of watching from where it was cast
  chase.watchSummon = function () {
    if (!SUM.cast) return;
    this.phase = 'in'; this.holdLeft = SUM.P.maxHold; SUM.cam.has = false;
    this.summonPos.copy(this.camPos); this.summonLook.copy(this.look);        // start from where the camera is: no jump
  };
  chase.advanceSummon = function (dt) {
    if (this.phase === 'idle') return;
    const c = SUM.cast, live = !!c && summonFollow(this, c, dt);
    if (this.phase === 'in') { this.blend += (1 - this.blend) * (1 - Math.exp(-dt * 9)); if (this.blend > 0.97) { this.blend = 1; this.phase = 'hold'; } }
    if (this.phase !== 'out') {
      this.holdLeft -= dt;
      if (!live || this.holdLeft <= 0 || (c.hit >= 0 && UP.clock - c.hit > SUM.P.linger)) this.phase = 'out';
    } else {
      this.blend += (0 - this.blend) * (1 - Math.exp(-dt * 4.2));
      if (this.blend < 0.03) { this.blend = 0; this.phase = 'idle'; }
    }
  };
}

function summonDest(a) {
  const c = a.c;
  if (c.foe && foeTargetable(c.foe)) a.dest.set(c.foe.ax, c.foe.ay, c.foe.az);
  else if (!a.set) {
    a.dest.copy(c.from).addScaledVector(c.fwd, SUM.P.reach);
    a.dest.y = Math.max(c.from.y - 0.2, foeGround(a.dest.x, a.dest.z) + 0.5);
  } else return;
  a.set = true;
  a.dest.x += c.fwd.z * a.side * 0.45; a.dest.z -= c.fwd.x * a.side * 0.45;          // they come in fanned, not stacked
}

function summonBegin(sp, c, heading) {
  const viper = sp.kind === 'viper', list = viper ? G.spirits.vipers : G.spirits.foxes, mid = (list.length - 1) / 2, idx = c.n++;
  const a = {
    c, side: idx - mid, phase: 'leap', t: -Math.abs(idx - mid) * 0.07, from: sp.group.position.clone(), dest: new T.Vector3(), end: new T.Vector3(),
    set: false, dur: 0.6, len: 1, hit: false, flash: 0, yaw: heading, pitch: 0, base: viper ? 1.4 : 2.6,
  };
  summonDest(a);
  a.dur = clamp(a.from.distanceTo(a.dest) / SUM.P.speed, SUM.P.leap[0], SUM.P.leap[1]);
  sp.vf = a; sp.phase = 'vf'; sp.phaseLeft = 1e9; c.spirits.push(sp);
  const clip = viper ? 'Swim' : 'Run';
  sp.play(clip, true); if (sp.actions[clip]) sp.actions[clip].timeScale = viper ? 2.4 : 1.8;
}

function summonStep(sp, dt) {
  if (!sp.alive) return;
  sp.mixer.update(dt);
  if (sp.held) return;
  const a = sp.vf, P = SUM.P, kind = sp.kind, g = sp.group;
  a.flash = damp(a.flash, 0, 6, dt);
  if (sp.fading > 0) {                       // the stock fade-out
    sp.fading -= dt;
    const k = Math.max(0, sp.fading / 1.15);
    sp.setOpacity(k); sp.glow = a.base * k;
    if (sp.fading <= 0) sp.quiet();
    return;
  }
  sp.glow = a.base * (1 + 1.8 * a.flash);
  a.t += dt;
  if (a.t < 0) return;
  if (a.phase === 'leap') {
    if (!a.c.foe) { const near = foeNear(g.position.x, g.position.y, g.position.z, 2.6); if (near) a.c.foe = near; }      // a free cast takes what it runs into
    summonDest(a);
    const u = clamp01(a.t / a.dur), e = 1 - (1 - u) * (1 - u);
    _suA.copy(a.dest).sub(a.from); const L = _suA.length() || 1; _suA.multiplyScalar(1 / L);
    a.end.copy(a.dest).addScaledVector(_suA, -Math.min(P.standOff[kind], L * 0.5));
    const px = g.position.x, py = g.position.y, pz = g.position.z;
    g.position.lerpVectors(a.from, a.end, e);
    g.position.y += Math.sin(Math.PI * u) * (kind === 'viper' ? 0.5 : 0.35) * Math.min(1, L / 8);
    const floor = foeGround(g.position.x, g.position.z) + (kind === 'viper' ? 0.3 : 0.05);
    if (g.position.y < floor) g.position.y = floor;
    const vx = g.position.x - px, vy = g.position.y - py, vz = g.position.z - pz, vh = Math.hypot(vx, vz);
    if (vh > 1e-4) { a.yaw = Math.atan2(vx, vz); a.pitch = damp(a.pitch, Math.atan2(vy, vh), 14, dt); }
    g.rotation.set(-a.pitch, a.yaw, 0, 'YXZ'); sp.dir.set(Math.sin(a.yaw), 0, Math.cos(a.yaw));
    if (u >= 1) {
      const clip = kind === 'viper' ? 'Strike' : 'Lunge';
      a.phase = 'strike'; a.t = 0; a.len = (sp.clipDuration(clip) - P.clipFrom[kind]) / P.clipRate[kind];
      summonPlay(sp, clip, P.clipFrom[kind], P.clipRate[kind]);
    }
    return;
  }
  if (a.phase === 'strike') {
    a.pitch = damp(a.pitch, 0, 10, dt);
    const dx = a.dest.x - g.position.x, dz = a.dest.z - g.position.z;
    if (Math.hypot(dx, dz) > 0.2) a.yaw = dampAngle(a.yaw, Math.atan2(dx, dz), 12, dt);
    g.rotation.set(-a.pitch, a.yaw, 0, 'YXZ');
    if (!a.hit && a.t >= (P.hitAt[kind] - P.clipFrom[kind]) / P.clipRate[kind]) { a.hit = true; summonHit(sp, a); }
    if (a.t >= a.len) {
      if (kind === 'viper') { a.phase = 'after'; a.t = 0; sp.play('TongueFlick', true); } else sp.fading = 0.9;
    }
    return;
  }
  if (a.phase === 'after' && a.t > 0.75) sp.fading = 1.0;
}

// Start the attack clip with a short cross-fade (the stock 0.18 s would blur the snap, which is over in a tenth of a second).
function summonPlay(sp, clip, from, rate) {
  const act = sp.actions[clip];
  if (!act) return;
  for (const o of Object.values(sp.actions)) if (o !== act && o.isRunning()) o.fadeOut(0.05);
  act.reset(); act.setLoop(2200 /* LoopOnce */, 1); act.clampWhenFinished = true; act.timeScale = rate; act.time = from;
  act.fadeIn(0.05).play();
}

// the instant the strike connects
function summonHit(sp, a) {
  const c = a.c, hp = _suB;
  if (sp.head) { sp.group.updateMatrixWorld(true); sp.head.getWorldPosition(hp); } else hp.copy(sp.group.position);
  const foe = foeNear(hp.x, hp.y, hp.z, SUM.P.hitRadius + (c.foe ? 0.6 : 0));
  const killed = foe ? foeHit(foe, sp.kind) : false;
  a.flash = 1;
  const smoke = G.spirits.smoke, color = sp.kind === 'viper' ? G.spirits.viperSmoke : G.spirits.foxSmoke;
  if (smoke) for (let i = 0; i < 5; i++) {
    _suA.set((Math.random() - 0.5) * 1.6, 0.4 + Math.random() * 0.9, (Math.random() - 0.5) * 1.6);
    smoke.spawn({ position: hp, velocity: _suA, life: 0.7, size: 0.4, color, grow: 0.45 });
  }
  if (c.hit < 0) { c.hit = UP.clock; audioStrike(sp.kind, 1); } else audioStrike(sp.kind, 0.5);
  if (killed) { c.hitFoe = true; SUM.hits++; }
}

// where the camera rides: behind and above the middle summon, off to one side, looking past it at its target
function summonFollow(chase, c, dt) {
  const lead = c.spirits[Math.floor(c.spirits.length / 2)];
  if (!lead || !lead.alive || !lead.vf) return false;
  const a = lead.vf, g = lead.group.position, P = SUM.P.cam, cam = SUM.cam, striking = a.phase !== 'leap';
  let dx = a.dest.x - a.from.x, dz = a.dest.z - a.from.z; const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
  const back = striking ? P.back * 0.78 : P.back;
  _suC.set(g.x - dx * back + dz * P.side, g.y + P.up, g.z - dz * back - dx * P.side);
  _suD.copy(g).lerp(a.dest, striking ? 0.6 : P.toTarget); _suD.y += 0.15;
  // the stock camera eases toward its target (rate 6.5/s while summoning); lead it by the summon's speed so it keeps up
  if (cam.has && dt > 1e-4) { _suA.copy(g).sub(cam.prev).multiplyScalar(1 / dt); cam.v.lerp(_suA, 1 - Math.exp(-dt * 12)); } else cam.v.set(0, 0, 0);
  cam.prev.copy(g); cam.has = true;
  _suC.addScaledVector(cam.v, 0.75 / 6.5); _suD.addScaledVector(cam.v, 0.75 / 6.5);
  const floor = foeGround(_suC.x, _suC.z) + 0.6; if (_suC.y < floor) _suC.y = floor;
  chase.summonPos.copy(_suC); chase.summonLook.copy(_suD);
  return true;
}

// ============================================================================
// 49 dragon — the mirror wyrm.
//
// models/dragon.glb is a sculpture: 528 triangular mirror panes in a lattice of
// lead came, lying in a hook with its neck reared. It has no skeleton and no
// animation. Here it is three times the size it first had in the game (about
// 110 m from tail to head) and it is alive:
//   • a spine is traced through it (the 53 points below, tail to head, in the
//     model's own units). The lattice is skinned to that spine on the graphics
//     card; every pane is a shard of its own, carried by the spine while it is
//     in place and free to leave it
//   • on the ground it moves as a snake does: the head steers a winding track
//     and every part of the body behind passes through the same points of it
//   • it notices her when she flies within reach, keeps its distance with its
//     head turned to her, and fights (49b): panes leave the lattice and become
//     lances, wheels, dragonflies, a cage of mirrors — or all of it becomes a
//     great glass bird or a sword — and then fly home into the lattice
//   • her summons can strike it: the panes round the strike are knocked out
//     and lie in the grass until it calls them back; strike it often enough
//     and the whole of it bursts, lies scattered, and builds itself again
//   • she cannot fly through it: the body pushes her off
// ============================================================================

const DRAGON_LINE = [-62.44,2.39,-31.52,-60.05,2.34,-28.55,-57.67,2.31,-25.57,-55.3,2.32,-22.58,-52.96,2.36,-19.58,-50.65,2.41,-16.55,-48.42,2.47,-13.46,-46.28,2.53,-10.31,-44.22,2.6,-7.11,-42.19,2.67,-3.88,-40.13,2.75,-0.68,-37.96,2.85,2.46,-35.7,2.95,5.52,-33.33,3.06,8.5,-30.82,3.17,11.37,-28.11,3.29,14.04,-25.19,3.42,16.48,-22.06,3.56,18.64,-18.77,3.71,20.56,-15.35,3.85,22.22,-11.8,3.98,23.61,-8.12,4.13,24.57,-4.34,4.32,24.92,-0.56,4.57,24.6,3.1,4.88,23.61,6.66,5.18,22.29,10.23,5.35,20.96,13.89,5.35,19.91,17.61,5.16,19.14,21.21,4.83,17.96,23.8,4.41,15.33,24.83,4.25,11.69,25.91,4.61,8.07,27.86,5.48,4.93,29.99,6.62,1.99,31.53,7.98,-1.2,32.34,9.55,-4.57,32.72,11.37,-7.9,32.88,13.52,-11.04,32.93,15.94,-13.97,32.76,18.62,-16.67,32.27,21.43,-19.2,31.24,24.28,-21.5,29.63,27.08,-23.49,27.53,29.82,-25.12,25.17,32.52,-26.39,22.66,35.22,-27.33,20.03,37.91,-27.91,17.29,40.55,-28.16,14.41,43.04,-28.12,11.38,45.34,-27.88,8.18,47.36,-27.5,4.87,49.21,-27.06];
const DRAGON_LIFT = 35;                 // the point where the body leaves the ground and becomes neck

const DRG = {
  ready: false, root: null, bones: [], n: DRAGON_LINE.length / 3, s: null, bindInv: null,
  x: 0, z: 0, base: 0, neck: 0, dist: 0, speed: 0, turn: 0, tx: null, tz: null, at: 0, count: 0,
  mood: 'roam', circle: 1, rearX: 0, frozen: false, everHunted: false, everMoved: false,
  pane: [], mesh: null, paneAttr: null, lattice: [], latMat: null, latFade: 1, latWant: 1, latTransparent: false,
  gems: [], gemMats: [], gp: null, gq: null, gemForm: null, eye: 0,
  move: null, cool: 5, last: '', lastWhole: -99, fury: 0, hits: [], shatter: 0, reform: false, clatterAt: 0,
  spine: null, radius: null, herV: null, herP: null,
  proxy: { dragon: true, alive: true, mode: 'idle', x: 0, y: 0, z: 0, ax: 0, ay: 0, az: 0, hx: 0, hy: 0, hz: 0 },
  stats: { moves: {}, knocks: 0, struck: 0, shatters: 0, touches: 0 },
  P: {
    scale: 0.555,                       // model units → metres: about 110 m from tail to head (three times the first version)
    speed: 6.5, huntSpeed: 10.5,        // m/s
    wave: 46, swing: 0.62,              // metres of track per bend; how far its heading swings each way (rad)
    ringIn: 170, ringOut: 430,          // where it roams: metres from the first stone
    rear: 1.1, sway: 2.4,               // how steeply the neck climbs before it arches over (rad); its sway at the head (m)
    notice: 260, forget: 360,           // it takes notice of her within this, and lets her go beyond it
    keep: [55, 100], home: 80,          // the distance it keeps from her; near the first stone she is left alone
    thick: 0.16, lead: 0.17,            // a pane's thickness and the width of the came round it (m)
    gap: [7.5, 4],                      // seconds between moves, calm … furious
    struck: 10,                         // panes within this of a summon's strike are knocked out (m)
  },
};
const DRG_TRAIL = 320, DRG_STEP = 0.6;
const PM_ON = 0, PM_GO = 1, PM_HOLD = 2, PM_BACK = 3, PM_FREE = 4;
let _dr = null;

function setupDragon() {
  fetch('./models/dragon.glb').then((r) => { if (!r.ok) throw new Error('dragon.glb ' + r.status); return r.arrayBuffer(); })
    .then((buf) => { try { buildDragon(buf); } catch (e) { warn('dragon', e); UP.errors && UP.errors.push('dragon: ' + e.message); } })
    .catch((e) => warn('dragon not loaded', e));
}

function buildDragon(buf) {
  const dv = new DataView(buf);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('not a GLB');
  const jl = dv.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 20 + jl + 8;
  const acc = (i) => {
    const a = json.accessors[i], v = json.bufferViews[a.bufferView], off = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type];
    if (a.componentType === 5126) return new Float32Array(buf.slice(off, off + a.count * n * 4));
    if (a.componentType === 5123) return new Uint16Array(buf.slice(off, off + a.count * n * 2));
    if (a.componentType === 5125) return new Uint32Array(buf.slice(off, off + a.count * n * 4));
    throw new Error('accessor type ' + a.componentType);
  };
  const N = DRG.n, L = DRAGON_LINE, P = DRG.P, S = P.scale;
  const s = new Float32Array(N);
  for (let i = 1; i < N; i++) s[i] = s[i - 1] + Math.hypot(L[i * 3] - L[i * 3 - 3], L[i * 3 + 1] - L[i * 3 - 2], L[i * 3 + 2] - L[i * 3 - 1]);
  DRG.s = s;
  // the nearest point on the spine to a point of the sculpture: segment, fraction along it, distance
  const nearest = (x, y, z) => {
    let best = 1e9, bj = 0, bt = 0;
    for (let j = 0; j < N - 1; j++) {
      const ax = L[j * 3], ay = L[j * 3 + 1], az = L[j * 3 + 2], ex = L[j * 3 + 3] - ax, ey = L[j * 3 + 4] - ay, ez = L[j * 3 + 5] - az;
      const u = clamp01(((x - ax) * ex + (y - ay) * ey + (z - az) * ez) / (ex * ex + ey * ey + ez * ez));
      const d = Math.hypot(ax + ex * u - x, ay + ey * u - y, az + ez * u - z);
      if (d < best) { best = d; bj = j; bt = u; }
    }
    return [bj, bt, best];
  };

  // ---- the classes for a skinned mesh, borrowed from the raven (the bundle does not export them by name)
  const anyBone = Object.values(BIRD.bones)[0]; let top = anyBone, skinned = null;
  while (top.parent && !top.parent.isScene) top = top.parent;
  top.traverse((o) => { if (o.isSkinnedMesh && !skinned) skinned = o; });
  if (!skinned) throw new Error('no skinned mesh to borrow classes from');
  const Bone = anyBone.constructor, SkinnedMesh = skinned.constructor, Skeleton = skinned.skeleton.constructor;

  // ---- bones along the spine, posed as the sculpture was made
  _dr = {
    m: new T.Matrix4(), q: new Float32Array(N * 3), t: new T.Vector3(), b: new T.Vector3(), n: new T.Vector3(), p: { x: 0, z: 0 },
    be: new Float32Array(N * 16), tc: new T.Vector3(), tq: new T.Quaternion(), v: new T.Vector3(), w: new T.Vector3(), u: new T.Vector3(),
    q2: new T.Quaternion(), q3: new T.Quaternion(), s3: new T.Vector3(),
  };
  DRG.spine = new Float32Array(N * 3); DRG.radius = new Float32Array(N).fill(2.6);
  DRG.herV = new T.Vector3(); DRG.herP = new T.Vector3(); DRG.gp = new T.Vector3(); DRG.gq = new T.Quaternion();
  const root = new T.Group(); root.name = 'violet-dragon'; root.scale.setScalar(S);
  const bones = [];
  for (let i = 0; i < N; i++) { const b = new Bone(); b.name = 'spine' + i; root.add(b); bones.push(b); }
  DRG.root = root; DRG.bones = bones;
  dragonFrames(L, 1);
  root.updateMatrixWorld(true);
  DRG.bindInv = bones.map((b) => b.matrixWorld.clone().invert());
  const skeleton = new Skeleton(bones);

  // ---- the sculpture: mirror panes (one triangle each), the lattice of came, and the eyes
  const lat = { pos: [], nor: [], si: [], sw: [], idx: [], count: 0, mi: 6 }, gemParts = [], radiusSamples = Array.from({ length: N }, () => []);
  for (const node of json.nodes) {
    if (node.mesh === undefined) continue;
    const name = node.name || '', t = node.translation || [0, 0, 0];
    const isLead = /Leading/.test(name), isGem = /^(Eye|Nostril)/.test(name), isHead = /^Head/.test(name), region = /^Fins/.test(name) ? 1 : isHead ? 2 : 0;
    for (const prim of json.meshes[node.mesh].primitives) {
      const pos = acc(prim.attributes.POSITION), nor = acc(prim.attributes.NORMAL), idx = acc(prim.indices), mi = prim.material || 0;
      if (isGem) { gemParts.push({ pos, nor, idx, mi, t }); continue; }
      if (isLead) {
        lat.mi = mi;
        const n = pos.length / 3;
        for (let i = 0; i < n; i++) {
          const x = pos[i * 3] + t[0], y = pos[i * 3 + 1] + t[1], z = pos[i * 3 + 2] + t[2];
          lat.pos.push(x, y, z); lat.nor.push(nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]);
          if (isHead) { lat.si.push(N - 1, 0, 0, 0); lat.sw.push(1, 0, 0, 0); continue; }
          const [bj, bt] = nearest(x, y, z); lat.si.push(bj, bj + 1, 0, 0); lat.sw.push(1 - bt, bt, 0, 0);
        }
        for (let i = 0; i < idx.length; i++) lat.idx.push(idx[i] + lat.count);
        lat.count += n;
        continue;
      }
      const src = json.materials[mi] || {}, pbr = src.pbrMetallicRoughness || {}, c = pbr.baseColorFactor || [1, 1, 1, 1];
      for (let f = 0; f < idx.length; f += 3) {
        const vv = [];
        for (let k = 0; k < 3; k++) { const j = idx[f + k]; vv.push(pos[j * 3] + t[0], pos[j * 3 + 1] + t[1], pos[j * 3 + 2] + t[2]); }
        DRG.pane.push(makePane(vv, region, c, pbr.roughnessFactor === undefined ? 0.06 : pbr.roughnessFactor, nearest, radiusSamples));
      }
    }
  }
  // how thick the body is at each point of the spine (for what she can fly into, and what a summon can hit)
  for (let i = 0; i < N; i++) { const r = radiusSamples[i].sort((a, b) => a - b); if (r.length) DRG.radius[i] = r[Math.floor(r.length * 0.6)] * S; else if (i > 0) DRG.radius[i] = DRG.radius[i - 1]; }

  // ---- the lattice: skinned to the spine as before
  {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array(lat.pos), 3));
    geo.setAttribute('normal', new T.BufferAttribute(new Float32Array(lat.nor), 3));
    geo.setAttribute('skinIndex', new T.BufferAttribute(new Uint16Array(lat.si), 4));
    geo.setAttribute('skinWeight', new T.BufferAttribute(new Float32Array(lat.sw), 4));
    geo.setIndex(new T.BufferAttribute(lat.count > 65535 ? new Uint32Array(lat.idx) : new Uint16Array(lat.idx), 1));
    const mat = gltfMaterial(json.materials[lat.mi] || {});
    mat.envMapIntensity = 1.2;
    const mesh = new SkinnedMesh(geo, mat);
    mesh.frustumCulled = false; mesh.castShadow = UP.tier.name !== 'low'; mesh.receiveShadow = false; mesh.name = 'violet-wyrm-lattice';
    root.add(mesh); mesh.bind(skeleton);
    DRG.lattice.push(mesh); DRG.latMat = mat; DRG.latEmissive = mat.emissive.clone();
  }
  G.scene.add(root);

  // ---- the eyes and the glow in the nostrils: carried by the head, or by whatever the wyrm has become
  for (const g of gemParts) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(g.pos, 3));
    geo.setAttribute('normal', new T.BufferAttribute(g.nor, 3));
    geo.setIndex(new T.BufferAttribute(g.idx, 1));
    const mat = gltfMaterial(json.materials[g.mi] || {});
    const mesh = new T.Mesh(geo, mat);
    mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false;
    mesh.userData.offset = new T.Vector3(g.t[0] * S, g.t[1] * S, g.t[2] * S).applyMatrix4(DRG.bindInv[N - 1]);     // in the head bone's own units
    mesh.userData.glow = mat.emissiveIntensity;
    G.scene.add(mesh); DRG.gems.push(mesh);
  }
  bones[N - 1].matrixWorld.decompose(DRG.gp, DRG.gq, _dr.s3);

  buildShards();

  // ---- somewhere to start, with its body laid out behind it
  DRG.tx = new Float32Array(DRG_TRAIL); DRG.tz = new Float32Array(DRG_TRAIL);
  for (let tries = 0; tries < 120; tries++) {
    const a = Math.random() * TAU, r = lerp(P.ringIn + 40, P.ringOut - 40, Math.random());
    DRG.x = Math.cos(a) * r; DRG.z = Math.sin(a) * r; DRG.base = a + Math.PI / 2 + (Math.random() < 0.5 ? 0 : Math.PI);       // along the ring
    if (dragonGround(DRG.x, DRG.z)) break;
  }
  DRG.neck = DRG.base; DRG.speed = P.speed; DRG.at = 0; DRG.count = DRG_TRAIL;
  for (let k = 0; k < DRG_TRAIL; k++) { const i = (DRG_TRAIL - k) % DRG_TRAIL; DRG.tx[i] = DRG.x - Math.sin(DRG.base) * k * DRG_STEP; DRG.tz[i] = DRG.z - Math.cos(DRG.base) * k * DRG_STEP; }
  DRG.ready = true;
  updateDragon(0);
}

// A material from the file's own description of it.
function gltfMaterial(src) {
  const pbr = src.pbrMetallicRoughness || {}, c = pbr.baseColorFactor || [1, 1, 1, 1];
  const mat = new T.MeshStandardMaterial({ color: new T.Color(c[0], c[1], c[2]), metalness: pbr.metallicFactor === undefined ? 1 : pbr.metallicFactor, roughness: pbr.roughnessFactor === undefined ? 1 : pbr.roughnessFactor });
  if (src.emissiveFactor) {
    mat.emissive = new T.Color(src.emissiveFactor[0], src.emissiveFactor[1], src.emissiveFactor[2]);
    const es = src.extensions && src.extensions.KHR_materials_emissive_strength; mat.emissiveIntensity = es ? es.emissiveStrength : 1;
  }
  mat.name = src.name || 'wyrm';
  return mat;
}

// Is this a place it can lie? Dry ground, out of the storm, clear of the other creatures' haunts.
function dragonGround(x, z) {
  if (landHeight(x, z) < WORLD.water + 0.5 || snowAt(x, z) > 0.04) return false;
  const ink = CRE.P.ink, sw = CRE.P.swarm;
  return Math.hypot(x - ink.x, z - ink.z) > 70 && Math.hypot(x - sw.x, z - sw.z) > sw.radius + 40;
}

// One pane: its three corners bound to the spine, and its own shape in a frame of its own (centroid,
// toward its sharpest corner, face normal), so it can be carried rigidly when it leaves.
function makePane(vv, region, col, rough, nearest, radiusSamples) {
  const N = DRG.n, S = DRG.P.scale, v = _dr.v;
  const p = {
    region, vb: new Int16Array(6), vw: new Float32Array(6), vl: new Float32Array(18), loc: new Float32Array(9), asm: new Float32Array(9), v9: new Float32Array(9),
    mode: PM_ON, c: new T.Vector3(), q: new T.Quaternion(), c0: new T.Vector3(), q0: new T.Quaternion(), arc: new T.Vector3(), vel: new T.Vector3(), spin: new T.Vector3(),
    t0: 0, dur: 1, started: true, fromOn: false, owner: null, slot: 0, rest: 0, ground: false, glow: 0, gx: 1e9, gz: 1e9, gh: 0,
    tip: 0, bone: 0, area: 0, size: 0, sharp: 0, tint: new T.Color(col[0], col[1], col[2]), rough,
  };
  const W = vv.map((x) => x * S);
  let boneSum = 0;
  for (let k = 0; k < 3; k++) {
    let j0 = N - 1, j1 = N - 1, w0 = 1, w1 = 0;
    if (region !== 2) {
      const [bj, bt, d] = nearest(vv[k * 3], vv[k * 3 + 1], vv[k * 3 + 2]);
      j0 = bj; j1 = bj + 1; w0 = 1 - bt; w1 = bt;
      if (region === 0) radiusSamples[bt < 0.5 ? bj : bj + 1].push(d);
    }
    boneSum += w0 * j0 + w1 * j1;
    p.vb[k * 2] = j0; p.vb[k * 2 + 1] = j1; p.vw[k * 2] = w0; p.vw[k * 2 + 1] = w1;
    for (let h = 0; h < 2; h++) {
      v.set(W[k * 3], W[k * 3 + 1], W[k * 3 + 2]).applyMatrix4(DRG.bindInv[h ? j1 : j0]);
      p.vl[(k * 2 + h) * 3] = v.x; p.vl[(k * 2 + h) * 3 + 1] = v.y; p.vl[(k * 2 + h) * 3 + 2] = v.z;
    }
  }
  p.bone = boneSum / 3;
  // its sharpest corner, which leads when it flies
  const ang = [0, 1, 2].map((k) => {
    const a = k * 3, b = ((k + 1) % 3) * 3, c = ((k + 2) % 3) * 3;
    const ux = W[b] - W[a], uy = W[b + 1] - W[a + 1], uz = W[b + 2] - W[a + 2], wx = W[c] - W[a], wy = W[c + 1] - W[a + 1], wz = W[c + 2] - W[a + 2];
    return Math.acos(clamp((ux * wx + uy * wy + uz * wz) / (Math.hypot(ux, uy, uz) * Math.hypot(wx, wy, wz) || 1), -1, 1));
  });
  p.tip = ang.indexOf(Math.min(...ang)); p.sharp = Math.min(...ang);
  const gx = (W[0] + W[3] + W[6]) / 3, gy = (W[1] + W[4] + W[7]) / 3, gz = (W[2] + W[5] + W[8]) / 3;
  const e1x = W[3] - W[0], e1y = W[4] - W[1], e1z = W[5] - W[2], e2x = W[6] - W[0], e2y = W[7] - W[1], e2z = W[8] - W[2];
  let nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x; const nl = Math.hypot(nx, ny, nz) || 1;
  p.area = nl / 2; nx /= nl; ny /= nl; nz /= nl;
  let tx = W[p.tip * 3] - gx, ty = W[p.tip * 3 + 1] - gy, tz = W[p.tip * 3 + 2] - gz; const d = tx * nx + ty * ny + tz * nz;
  tx -= d * nx; ty -= d * ny; tz -= d * nz; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
  const yx = ny * tz - nz * ty, yy = nz * tx - nx * tz, yz = nx * ty - ny * tx;
  for (let k = 0; k < 3; k++) {
    const rx = W[k * 3] - gx, ry = W[k * 3 + 1] - gy, rz = W[k * 3 + 2] - gz;
    p.loc[k * 3] = rx * tx + ry * ty + rz * tz; p.loc[k * 3 + 1] = rx * yx + ry * yy + rz * yz; p.loc[k * 3 + 2] = rx * nx + ry * ny + rz * nz;
  }
  p.size = Math.max(Math.hypot(e1x, e1y, e1z), Math.hypot(e2x, e2y, e2z), Math.hypot(W[6] - W[3], W[7] - W[4], W[8] - W[5]));
  return p;
}

// All 528 panes are one instanced mesh of a thin triangular slab. Each instance's matrix maps the unit
// slab onto its pane: its first two columns are two edges of the pane, the third is its normal times
// the thickness. The shader puts the face normals right (the matrix shears) and draws the lead came
// as a pale rim of constant width round every pane.
function buildShards() {
  const n = DRG.pane.length, pos = [], nor = [], side = [];
  const add = (x, y, z, nx, ny, nz, sd) => { pos.push(x, y, z); nor.push(nx, ny, nz); side.push(sd); };
  add(0, 0, 0.5, 0, 0, 1, 0); add(1, 0, 0.5, 0, 0, 1, 0); add(0, 1, 0.5, 0, 0, 1, 0);           // top
  add(0, 0, -0.5, 0, 0, -1, 1); add(0, 1, -0.5, 0, 0, -1, 1); add(1, 0, -0.5, 0, 0, -1, 1);     // bottom
  const quad = (ax, ay, bx, by, sd, nx, ny) => {                                                  // a side
    add(ax, ay, -0.5, nx, ny, 0, sd); add(bx, by, -0.5, nx, ny, 0, sd); add(bx, by, 0.5, nx, ny, 0, sd);
    add(ax, ay, -0.5, nx, ny, 0, sd); add(bx, by, 0.5, nx, ny, 0, sd); add(ax, ay, 0.5, nx, ny, 0, sd);
  };
  quad(0, 0, 1, 0, 2, 0, -1); quad(1, 0, 0, 1, 3, 0.7071, 0.7071); quad(0, 1, 0, 0, 4, -1, 0);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  geo.setAttribute('aSide', new T.Float32BufferAttribute(side, 1));
  const paneAttr = new T.InstancedBufferAttribute(new Float32Array(n * 2), 2);
  paneAttr.setUsage(35048 /* dynamic */);
  geo.setAttribute('aPane', paneAttr);
  const U = { uLead: { value: DRG.P.lead }, uLeadCol: { value: new T.Color(0.72, 0.70, 0.85) }, uGlowCol: { value: new T.Color(0.55, 0.30, 1.0) }, uLeadGlow: { value: new T.Color(0.12, 0.09, 0.245) } };
  const mat = new T.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.06 });
  mat.envMapIntensity = 1.5;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSide; attribute vec2 aPane;\nvarying vec3 vEdge; varying float vSideF; varying vec2 vPane;')
      .replace('#include <defaultnormal_vertex>', /* glsl */ `#include <defaultnormal_vertex>
        #ifdef USE_INSTANCING
          vec3 shE1 = instanceMatrix[0].xyz, shE2 = instanceMatrix[1].xyz, shN = normalize(instanceMatrix[2].xyz + vec3(0.0, 1e-7, 0.0));
          vec3 shW = shN;
          if (aSide > 0.5 && aSide < 1.5) shW = -shN;
          else if (aSide > 1.5) { vec3 ed = aSide < 2.5 ? shE1 : (aSide < 3.5 ? shE2 - shE1 : -shE2); shW = normalize(cross(ed, shN)); }
          transformedNormal = normalMatrix * shW;
          float shA2 = length(cross(shE1, shE2));
          vEdge = aSide > 1.5 ? vec3(0.0) : vec3(position.y * shA2 / max(length(shE1), 1e-4), (1.0 - position.x - position.y) * shA2 / max(length(shE2 - shE1), 1e-4), position.x * shA2 / max(length(shE2), 1e-4));
        #else
          vEdge = vec3(1.0);
        #endif
        vSideF = aSide; vPane = aPane;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vEdge; varying float vSideF; varying vec2 vPane;\nuniform float uLead; uniform vec3 uLeadCol; uniform vec3 uGlowCol; uniform vec3 uLeadGlow;\nfloat shLead;')
      .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
        float shD = min(min(vEdge.x, vEdge.y), vEdge.z);
        shLead = vSideF > 1.5 ? 1.0 : 1.0 - smoothstep(uLead * 0.55, uLead, shD);
        diffuseColor.rgb = mix(diffuseColor.rgb, uLeadCol, shLead);`)
      .replace('#include <roughnessmap_fragment>', /* glsl */ `#include <roughnessmap_fragment>
        roughnessFactor = mix(vPane.x, 0.34, shLead);
        roughnessFactor = max(roughnessFactor, 0.45 * smoothstep(150.0, 480.0, length(vViewPosition)));   // far off, a mirror is a pixel of moon: dull it`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = mix(1.0, 0.9, shLead);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uLeadGlow * shLead + uGlowCol * vPane.y * (0.35 + 0.65 * shLead);');
  };
  mat.customProgramCacheKey = () => 'violet-wyrm-shard-1';
  const mesh = new T.InstancedMesh(geo, mat, n);
  mesh.frustumCulled = false; mesh.castShadow = UP.tier.name !== 'low'; mesh.receiveShadow = false; mesh.name = 'violet-wyrm-shards';
  mesh.instanceMatrix.setUsage(35048);
  DRG.pane.forEach((p, i) => { mesh.setColorAt(i, p.tint); paneAttr.array[i * 2] = p.rough; });
  mesh.instanceColor.needsUpdate = true;
  G.scene.add(mesh);
  DRG.mesh = mesh; DRG.paneAttr = paneAttr; DRG.shardMat = mat;
}

// Set every bone from a spine given as x,y,z triples (in units of 1/scale metres). The frame at each
// point: its forward is along the spine; on the ground its up is the world's, squared to the spine;
// up the neck the frame is carried along without twisting. The same rule poses the sculpture and
// the living thing, which is what keeps its belly down and its crest up.
function dragonFrames(q, unit) {
  const N = DRG.n, o = _dr, m = o.m, t = o.t, b = o.b, n = o.n;
  for (let i = 0; i < N; i++) {
    const a = Math.max(i - 1, 0), c = Math.min(i + 1, N - 1);
    t.set(q[c * 3] - q[a * 3], q[c * 3 + 1] - q[a * 3 + 1], q[c * 3 + 2] - q[a * 3 + 2]).normalize();
    if (i <= DRAGON_LIFT) b.set(0, 1, 0);
    b.addScaledVector(t, -b.dot(t)).normalize();
    n.crossVectors(b, t);
    m.makeBasis(n, b, t);
    const bone = DRG.bones[i];
    bone.quaternion.setFromRotationMatrix(m);
    bone.position.set(q[i * 3] * unit, q[i * 3 + 1] * unit, q[i * 3 + 2] * unit);
  }
}

function dragonTrail(D, out) {
  let x0 = DRG.x, z0 = DRG.z, acc = 0;
  for (let k = 0; k < DRG.count; k++) {
    const i = (DRG.at - k + DRG_TRAIL) % DRG_TRAIL, x1 = DRG.tx[i], z1 = DRG.tz[i], d = Math.hypot(x1 - x0, z1 - z0);
    if (acc + d >= D) { const u = d > 1e-6 ? (D - acc) / d : 0; out.x = x0 + (x1 - x0) * u; out.z = z0 + (z1 - z0) * u; return; }
    acc += d; x0 = x1; z0 = z1;
  }
  out.x = x0; out.z = z0;
}

function updateDragon(dt) {
  if (!DRG.ready) return;
  const t0 = performance.now(), t = UP.clock, f = G.flight;
  // her velocity, for leading a throw
  if (dt > 1e-4) { _dr.v.copy(f.position).sub(DRG.herP).multiplyScalar(1 / dt); if (_dr.v.lengthSq() < 4000) DRG.herV.lerp(_dr.v, 1 - Math.exp(-dt * 6)); }
  DRG.herP.copy(f.position);
  if (dt > 0) { dragonMind(dt, t); if (!DRG.frozen) dragonWalk(dt, t); }
  dragonPose(t);
  dragonSkin();
  dragonPanes(dt, t);
  dragonDraw();
  dragonLook(dt);
  if (dt > 0) dragonTouch();
  DRG.cost = lerp(DRG.cost || 0, performance.now() - t0, 0.1);         // ms a frame, smoothed (debug)
}

// ---------------------------------------------------------------- where it goes
function dragonWalk(dt, t) {
  const P = DRG.P, bp = G.flight.position, hunting = DRG.mood === 'hunt';
  let turn;
  if (hunting) {
    const toB = Math.atan2(bp.x - DRG.x, bp.z - DRG.z), d = Math.hypot(bp.x - DRG.x, bp.z - DRG.z);
    let want = toB;
    if (d < P.keep[0]) want = toB + Math.PI * 0.8 * DRG.circle; else if (d < P.keep[1]) want = toB + Math.PI * 0.5 * DRG.circle;
    turn = clamp(wrapPi(want - DRG.base) * 0.8, -0.42, 0.42);
  } else turn = (vnoise2(t * 0.05, 3.3, 71) - 0.5) * 0.35;
  // stay on dry ground, out of the storm and the other creatures' haunts, inside its range
  const r = Math.hypot(DRG.x, DRG.z), lo = hunting ? 125 : P.ringIn, hi = hunting ? WORLD.R * 0.86 : P.ringOut;
  let blocked = r > hi || r < lo;
  for (const d of [24, 48]) {
    if (blocked) break;
    const ax = DRG.x + Math.sin(DRG.base) * d, az = DRG.z + Math.cos(DRG.base) * d, ar = Math.hypot(ax, az);
    blocked = ar > hi || ar < lo || !dragonGround(ax, az);
  }
  if (blocked) {
    const mid = (lo + hi) / 2, want = Math.atan2(-DRG.x, -DRG.z) + (r < mid ? Math.PI : 0);
    if (!DRG.turn) DRG.turn = Math.sign(wrapPi(want - DRG.base)) || 1;
    turn = DRG.turn * 0.45;
  } else DRG.turn = 0;
  DRG.base = wrapPi(DRG.base + turn * dt);
  const want = (hunting ? P.huntSpeed : P.speed) * (0.85 + 0.3 * vnoise2(t * 0.11, 9.1, 73)) * (DRG.move && DRG.move.slow ? 0.4 : 1);
  DRG.speed = damp(DRG.speed, want, 0.8, dt);
  DRG.dist += DRG.speed * dt;
  const psi = DRG.base + P.swing * Math.sin((DRG.dist / P.wave) * TAU);
  DRG.x += Math.sin(psi) * DRG.speed * dt; DRG.z += Math.cos(psi) * DRG.speed * dt;
  const toHer = clamp(wrapPi(Math.atan2(bp.x - DRG.x, bp.z - DRG.z) - DRG.base), -1.3, 1.3);
  DRG.neck = dampAngle(DRG.neck, DRG.base + (hunting ? toHer : 0.3 * P.swing * Math.sin((DRG.dist / P.wave) * TAU)), hunting ? 1.5 : 1.0, dt);
  const i = DRG.at;
  if (Math.hypot(DRG.x - DRG.tx[i], DRG.z - DRG.tz[i]) >= DRG_STEP) { const j = (i + 1) % DRG_TRAIL; DRG.tx[j] = DRG.x; DRG.tz[j] = DRG.z; DRG.at = j; DRG.count = Math.min(DRG_TRAIL, DRG.count + 1); }
  // the head lifts to meet her when she is high, and a move may ask for more
  const ground = landHeight(DRG.x, DRG.z), rearWant = (hunting ? clamp((bp.y - ground - 30) / 90, -0.2, 0.32) : 0) + (DRG.move && DRG.move.rear ? DRG.move.rear : 0);
  DRG.rearX = damp(DRG.rearX, rearWant, 1.2, dt);
}

// ---------------------------------------------------------------- the spine and the bones
function dragonPose(t) {
  const P = DRG.P, k = P.scale, N = DRG.n, L = DRAGON_LINE, q = _dr.q, sL = DRG.s[DRAGON_LIFT], inv = 1 / k, p = _dr.p;
  let liftY = 0;
  for (let i = 0; i <= DRAGON_LIFT; i++) {
    dragonTrail((sL - DRG.s[i]) * k, p);
    const y = Math.max(landHeight(p.x, p.z), LAND.waterLevel - 0.3) + L[i * 3 + 1] * k;
    q[i * 3] = p.x * inv; q[i * 3 + 1] = y * inv; q[i * 3 + 2] = p.z * inv;
    if (i === DRAGON_LIFT) liftY = y;
  }
  const fx = Math.sin(DRG.neck), fz = Math.cos(DRG.neck), top = DRG.s[N - 1] - sL;
  const sway = P.sway * (Math.sin(t * 0.5) + 0.35 * Math.sin(t * 1.3 + 1));
  // the neck leaves the ground, climbs, and arches over at the top, so the head rides level and looks where it is going.
  // Each joint keeps its own length; only the angle it climbs at changes along the neck.
  const rear = P.rear + DRG.rearX + 0.09 * Math.sin(t * 0.31);
  let ahead = 0, up = 0;
  for (let i = DRAGON_LIFT + 1; i < N; i++) {
    const u = (DRG.s[i] - sL) / top, um = ((DRG.s[i] + DRG.s[i - 1]) / 2 - sL) / top, ds = (DRG.s[i] - DRG.s[i - 1]) * k;
    const climb = rear * smooth(0, 0.18, um) * (1 - 1.5 * smooth(0.5, 0.97, um));
    ahead += Math.cos(climb) * ds; up += Math.sin(climb) * ds;
    const w = Math.pow(u, 1.6);
    const x = DRG.x + fx * ahead + fz * sway * w, z = DRG.z + fz * ahead - fx * sway * w;
    q[i * 3] = x * inv; q[i * 3 + 1] = (liftY + up + 0.25 * w * Math.sin(t * 0.8)) * inv; q[i * 3 + 2] = z * inv;
  }
  dragonFrames(q, 1);
  DRG.root.updateMatrixWorld(true);
  const be = _dr.be, sp = DRG.spine;
  for (let i = 0; i < N; i++) { be.set(DRG.bones[i].matrixWorld.elements, i * 16); sp[i * 3] = q[i * 3] * k; sp[i * 3 + 1] = q[i * 3 + 1] * k; sp[i * 3 + 2] = q[i * 3 + 2] * k; }
}

// Where every pane would be if it were in its place: linear blend of the two spine bones it hangs from.
function dragonSkin() {
  const B = _dr.be;
  for (const p of DRG.pane) {
    for (let k = 0; k < 3; k++) {
      let x = 0, y = 0, z = 0;
      for (let h = 0; h < 2; h++) {
        const w = p.vw[k * 2 + h]; if (w <= 0) continue;
        const o = p.vb[k * 2 + h] * 16, l = (k * 2 + h) * 3, lx = p.vl[l], ly = p.vl[l + 1], lz = p.vl[l + 2];
        x += w * (B[o] * lx + B[o + 4] * ly + B[o + 8] * lz + B[o + 12]);
        y += w * (B[o + 1] * lx + B[o + 5] * ly + B[o + 9] * lz + B[o + 13]);
        z += w * (B[o + 2] * lx + B[o + 6] * ly + B[o + 10] * lz + B[o + 14]);
      }
      p.asm[k * 3] = x; p.asm[k * 3 + 1] = y; p.asm[k * 3 + 2] = z;
    }
  }
}

// ---------------------------------------------------------------- the panes
// A pane's pose in its place: centroid, and its frame from its own corners.
function paneAsmPose(p, c, q) {
  const a = p.asm;
  const cx = (a[0] + a[3] + a[6]) / 3, cy = (a[1] + a[4] + a[7]) / 3, cz = (a[2] + a[5] + a[8]) / 3;
  const e1x = a[3] - a[0], e1y = a[4] - a[1], e1z = a[5] - a[2], e2x = a[6] - a[0], e2y = a[7] - a[1], e2z = a[8] - a[2];
  c.set(cx, cy, cz);
  return frameQ(q, a[p.tip * 3] - cx, a[p.tip * 3 + 1] - cy, a[p.tip * 3 + 2] - cz, e1y * e2z - e1z * e2y, e1z * e2x - e1x * e2z, e1x * e2y - e1y * e2x);
}

// A rotation that turns a pane's sharpest corner toward (xx, xy, xz) and its face toward (nx, ny, nz).
function frameQ(q, xx, xy, xz, nx, ny, nz) {
  let l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
  const d = xx * nx + xy * ny + xz * nz; xx -= d * nx; xy -= d * ny; xz -= d * nz; l = Math.hypot(xx, xy, xz);
  if (l < 1e-6) { if (Math.abs(nx) < 0.9) { xx = 0; xy = -nz; xz = ny; } else { xx = -nz; xy = 0; xz = nx; } l = Math.hypot(xx, xy, xz) || 1; }
  xx /= l; xy /= l; xz /= l;
  const yx = ny * xz - nz * xy, yy = nz * xx - nx * xz, yz = nx * xy - ny * xx;
  _dr.m.set(xx, yx, nx, 0, xy, yy, ny, 0, xz, yz, nz, 0, 0, 0, 0, 1);
  return q.setFromRotationMatrix(_dr.m);
}

// Send a pane to slot `slot` of a move, starting after `delay` s and taking `dur` s, its path bowed by (ax, ay, az).
function paneGo(p, owner, slot, delay, dur, ax, ay, az) {
  p.fromOn = p.mode === PM_ON;
  p.mode = PM_GO; p.owner = owner; p.slot = slot; p.t0 = UP.clock + delay; p.dur = dur; p.started = false; p.arc.set(ax, ay, az);
}
// Call a pane home.
function paneBack(p, delay, dur) {
  if (p.mode === PM_ON) return;
  if (p.mode === PM_GO && !p.started && p.fromOn) { p.mode = PM_ON; p.owner = null; return; }
  p.mode = PM_BACK; p.owner = null; p.t0 = UP.clock + delay; p.dur = dur; p.started = false; p.fromOn = false;
  p.arc.set((Math.random() - 0.5) * 10, 5 + Math.random() * 9, (Math.random() - 0.5) * 10);
}
// Throw a pane: it flies, tumbles, falls, lies where it lands, and after `rest` s goes home.
function paneFree(p, vx, vy, vz, spin, rest) {
  if (p.mode === PM_ON || (p.mode === PM_GO && !p.started && p.fromOn)) paneAsmPose(p, p.c, p.q);
  p.mode = PM_FREE; p.owner = null; p.vel.set(vx, vy, vz); p.rest = rest; p.ground = false;
  p.spin.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(spin);
}

// The drawn corners from a rigid pose.
function paneRigid(p) {
  const q = p.q, x = q.x, y = q.y, z = q.z, w = q.w;
  const r00 = 1 - 2 * (y * y + z * z), r01 = 2 * (x * y - z * w), r02 = 2 * (x * z + y * w);
  const r10 = 2 * (x * y + z * w), r11 = 1 - 2 * (x * x + z * z), r12 = 2 * (y * z - x * w);
  const r20 = 2 * (x * z - y * w), r21 = 2 * (y * z + x * w), r22 = 1 - 2 * (x * x + y * y);
  const L = p.loc, v = p.v9, c = p.c;
  for (let k = 0; k < 3; k++) {
    const lx = L[k * 3], ly = L[k * 3 + 1], lz = L[k * 3 + 2];
    v[k * 3] = c.x + r00 * lx + r01 * ly + r02 * lz; v[k * 3 + 1] = c.y + r10 * lx + r11 * ly + r12 * lz; v[k * 3 + 2] = c.z + r20 * lx + r21 * ly + r22 * lz;
  }
}

function dragonPanes(dt, t) {
  const tc = _dr.tc, tq = _dr.tq;
  for (const p of DRG.pane) {
    p.glow = p.glow > 0.002 ? p.glow * Math.exp(-dt * 2.5) : 0;
    if (p.mode === PM_ON) { p.v9.set(p.asm); continue; }
    if (p.mode === PM_HOLD) { p.owner.slot(p.slot, p.c, p.q); paneRigid(p); continue; }
    if (p.mode === PM_GO || p.mode === PM_BACK) {
      if (!p.started) {
        if (t < p.t0) { if (p.fromOn) p.v9.set(p.asm); else paneRigid(p); continue; }
        if (p.fromOn) paneAsmPose(p, p.c0, p.q0); else { p.c0.copy(p.c); p.q0.copy(p.q); }
        p.started = true;
      }
      const u = clamp01((t - p.t0) / Math.max(p.dur, 1e-3)), e = u * u * (3 - 2 * u), a = 1 - e;
      if (p.mode === PM_GO) p.owner.slot(p.slot, tc, tq); else paneAsmPose(p, tc, tq);
      // a curve from where it was, bowed by its arc, to where its place is now
      p.c.set(a * a * p.c0.x + 2 * a * e * (p.c0.x + p.arc.x) + e * e * tc.x, a * a * p.c0.y + 2 * a * e * (p.c0.y + p.arc.y) + e * e * tc.y, a * a * p.c0.z + 2 * a * e * (p.c0.z + p.arc.z) + e * e * tc.z);
      p.q.slerpQuaternions(p.q0, tq, e);
      paneRigid(p);
      if (p.mode === PM_BACK && u > 0.8) { const w = smooth(0.8, 1, u); for (let k = 0; k < 9; k++) p.v9[k] += (p.asm[k] - p.v9[k]) * w; }
      if (u >= 1) {
        if (p.mode === PM_GO) p.mode = PM_HOLD;
        else { p.mode = PM_ON; p.v9.set(p.asm); if (t - DRG.clatterAt > 0.12) { DRG.clatterAt = t; wyrmSound('ping', p.c.x, p.c.z, 0.35); } }
      }
      continue;
    }
    // PM_FREE: thrown glass. It falls, tumbles, skids, and settles flat where it lands.
    if (!p.ground) {
      p.vel.y -= 12 * dt; p.vel.multiplyScalar(Math.exp(-dt * 0.35));
      p.c.addScaledVector(p.vel, dt);
      const sl = p.spin.length();
      if (sl > 1e-3) { _dr.q2.setFromAxisAngle(_dr.u.copy(p.spin).multiplyScalar(1 / sl), sl * dt); p.q.premultiply(_dr.q2); }
      if (Math.abs(p.c.x - p.gx) + Math.abs(p.c.z - p.gz) > 2.5) { p.gx = p.c.x; p.gz = p.c.z; p.gh = landHeight(p.c.x, p.c.z); }      // the ground under it, asked again only when it has moved
      const floor = p.gh + 0.1;
      if (p.c.y < floor) {
        p.c.y = floor;
        if (p.vel.y < -3) { p.vel.y *= -0.22; p.vel.x *= 0.5; p.vel.z *= 0.5; p.spin.multiplyScalar(0.45); }
        else { p.ground = true; p.vel.set(0, 0, 0); }
        if (t - DRG.clatterAt > 0.09) { DRG.clatterAt = t; wyrmSound('ping', p.c.x, p.c.z, 0.45); }
      }
    } else {
      const x = _dr.v.set(1, 0, 0).applyQuaternion(p.q), n = _dr.w.set(0, 0, 1).applyQuaternion(p.q);
      frameQ(_dr.q3, x.x, 0, x.z, 0, n.y < 0 ? -1 : 1, 0);
      p.q.slerp(_dr.q3, 1 - Math.exp(-dt * 6));
    }
    paneRigid(p);
    p.rest -= dt;
    if (p.rest <= 0) paneBack(p, 0, 1.2 + Math.random() * 0.9);
  }
}

function dragonDraw() {
  const arr = DRG.mesh.instanceMatrix.array, pa = DRG.paneAttr.array, th = DRG.P.thick;
  for (let i = 0; i < DRG.pane.length; i++) {
    const p = DRG.pane[i], v = p.v9, o = i * 16;
    const ax = v[0], ay = v[1], az = v[2], e1x = v[3] - ax, e1y = v[4] - ay, e1z = v[5] - az, e2x = v[6] - ax, e2y = v[7] - ay, e2z = v[8] - az;
    let nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x; const k = th / (Math.hypot(nx, ny, nz) || 1);
    arr[o] = e1x; arr[o + 1] = e1y; arr[o + 2] = e1z; arr[o + 3] = 0;
    arr[o + 4] = e2x; arr[o + 5] = e2y; arr[o + 6] = e2z; arr[o + 7] = 0;
    arr[o + 8] = nx * k; arr[o + 9] = ny * k; arr[o + 10] = nz * k; arr[o + 11] = 0;
    arr[o + 12] = ax; arr[o + 13] = ay; arr[o + 14] = az; arr[o + 15] = 1;
    pa[i * 2 + 1] = p.glow;
  }
  DRG.mesh.instanceMatrix.needsUpdate = true; DRG.paneAttr.needsUpdate = true;
}

// ---------------------------------------------------------------- the lattice, the eyes, and what she can aim at
function dragonLook(dt) {
  const P = DRG.P, N = DRG.n;
  // the lattice fades when all its glass has gone into another shape, and glows as it goes and comes back
  DRG.latFade = damp(DRG.latFade, DRG.latWant, 2.4, dt);
  const fade = DRG.latFade, wantT = fade < 0.995, mat = DRG.latMat;
  if (wantT !== DRG.latTransparent) { DRG.latTransparent = wantT; mat.transparent = wantT; mat.needsUpdate = true; }
  mat.opacity = fade; mat.depthWrite = fade > 0.5;
  mat.emissive.copy(DRG.latEmissive).multiplyScalar(1 + 5 * (1 - fade) * fade * 4 + 2.5 * DRG.eye * 0.3);
  for (const m of DRG.lattice) m.visible = fade > 0.01;
  // the eyes: in the head, or in whatever the wyrm has become
  const B = DRG.bones[N - 1].matrixWorld;
  if (DRG.gemForm && DRG.gemForm(_dr.tc, _dr.tq)) { /* the move says where */ } else { B.decompose(_dr.tc, _dr.tq, _dr.s3); }
  const k = DRG.gemForm ? 1 - Math.exp(-dt * 3) : 1 - Math.exp(-dt * 6);
  DRG.gp.lerp(_dr.tc, dt > 0 ? k : 1); DRG.gq.slerp(_dr.tq, dt > 0 ? k : 1);
  const want = DRG.mood === 'hunt' ? 1 : 0;
  DRG.eye = damp(DRG.eye, want + (DRG.move ? 0.6 : 0), 2, dt);
  for (const g of DRG.gems) {
    g.position.copy(g.userData.offset).multiplyScalar(P.scale).applyQuaternion(DRG.gq).add(DRG.gp);
    g.quaternion.copy(DRG.gq); g.scale.setScalar(P.scale);
    g.material.emissiveIntensity = g.userData.glow * (1 + 1.8 * DRG.eye);
    g.visible = DRG.shatter <= 0 || DRG.reform;
  }
  // what a summon aims at: the nearest part of the body to her
  const bp = G.flight.position, sp = DRG.spine, pr = DRG.proxy;
  let best = N - 1, bd = 1e18;
  for (let i = 0; i < N; i += 2) { const d = (bp.x - sp[i * 3]) ** 2 + (bp.y - sp[i * 3 + 1]) ** 2 + (bp.z - sp[i * 3 + 2]) ** 2; if (d < bd) { bd = d; best = i; } }
  pr.x = DRG.x; pr.y = sp[1]; pr.z = DRG.z;
  pr.ax = sp[best * 3]; pr.ay = sp[best * 3 + 1] + DRG.radius[best] * 0.4; pr.az = sp[best * 3 + 2];
}

// She cannot fly through it: the body shoulders her off.
function dragonTouch() {
  const f = G.flight;
  if (!G.started || f.mode !== 'flying' || DRG.frozen || DRG.latFade < 0.6) return;
  const bp = f.position, sp = DRG.spine, N = DRG.n;
  for (let i = 0; i < N; i++) {
    const dx = bp.x - sp[i * 3], dy = bp.y - sp[i * 3 + 1], dz = bp.z - sp[i * 3 + 2], r = DRG.radius[i] + 1.1, d2 = dx * dx + dy * dy + dz * dz;
    if (d2 >= r * r) continue;
    const d = Math.sqrt(d2) || 1;
    bp.x = sp[i * 3] + dx / d * r; bp.y = sp[i * 3 + 1] + dy / d * r; bp.z = sp[i * 3 + 2] + dz / d * r;
    if (dragonKnock(dx / d, dy / d + 0.4, dz / d, 0.3, 'touch')) DRG.stats.touches++;
  }
}

// Something of the wyrm's struck her.
function dragonKnock(dx, dy, dz, s, why) {
  if (!G.started || !knockBird(dx, dy, dz, s)) return false;
  DRG.stats.knocks++; flyEvent('knock', s, { why });
  audioGlass('hit', Math.min(1, 0.45 + s * 0.6), { pan: 0 });
  return true;
}

// ---------------------------------------------------------------- its mind
function dragonMind(dt, t) {
  const P = DRG.P, f = G.flight, bp = f.position, N = DRG.n, sp = DRG.spine;
  const hx = sp[(N - 1) * 3], hz = sp[(N - 1) * 3 + 2], d = Math.hypot(bp.x - hx, bp.z - hz), dHome = Math.hypot(bp.x, bp.z);
  const flying = f.mode === 'flying';
  if (DRG.mood === 'roam') {
    if (G.started && flying && d < P.notice && dHome > P.home && DRG.shatter <= 0) {
      DRG.mood = 'hunt'; DRG.circle = Math.random() < 0.5 ? -1 : 1; DRG.cool = Math.min(DRG.cool, DRG.everHunted ? 2.5 : 3.2); DRG.everHunted = true;
      wyrmSound('notice', hx, hz, 1);
    }
  } else if (!G.started || d > P.forget || dHome < P.home * 0.8) DRG.mood = 'roam';

  if (DRG.shatter > 0) {
    DRG.shatter -= dt;
    if (DRG.shatter < 2.6 && !DRG.reform) {
      DRG.reform = true; DRG.latWant = 1;
      for (const p of DRG.pane) if (p.mode === PM_FREE) p.rest = Math.min(p.rest, Math.random() * 0.9);
      wyrmSound('gather', DRG.x, DRG.z, 0.7, { dur: 2.2 });
    }
    if (DRG.shatter <= 0) { DRG.shatter = 0; DRG.reform = false; DRG.frozen = false; DRG.cool = 3; }
  }
  if (DRG.move) {
    if (DRG.move.update(dt, t)) {
      const m = DRG.move; DRG.stats.moves[m.name] = (DRG.stats.moves[m.name] || 0) + 1; DRG.last = m.name; DRG.move = null;
      if (m.whole) { DRG.frozen = false; DRG.latWant = 1; DRG.gemForm = null; }
      DRG.cool = lerp(P.gap[0], P.gap[1], DRG.fury) * (0.8 + 0.4 * Math.random());
    }
  } else if (DRG.mood === 'hunt' && DRG.shatter <= 0 && flying) {
    DRG.cool -= dt;
    if (DRG.cool <= 0) { const m = wyrmChoose(d); if (m) { DRG.move = m; DRG.everMoved = true; } else DRG.cool = 1; }
  }
  DRG.fury = Math.max(0, DRG.fury - dt * 0.015);
}

// ---------------------------------------------------------------- struck by a summon
function dragonTargetable() { return DRG.ready && !DRG.frozen && DRG.shatter <= 0 && DRG.latFade > 0.8; }

// what a summon at (x, y, z) has run into, if it is the wyrm
function dragonNear(x, y, z, r) {
  if (!dragonTargetable()) return null;
  const sp = DRG.spine, N = DRG.n; let best = -1, bd = 1e9;
  for (let i = 0; i < N; i++) { const d = Math.hypot(x - sp[i * 3], y - sp[i * 3 + 1], z - sp[i * 3 + 2]) - DRG.radius[i]; if (d < bd) { bd = d; best = i; } }
  if (bd > r) return null;
  const pr = DRG.proxy; pr.hx = sp[best * 3]; pr.hy = sp[best * 3 + 1]; pr.hz = sp[best * 3 + 2];
  return pr;
}

function dragonHit(pr, kind) {
  if (!dragonTargetable()) return false;
  const P = DRG.P, t = UP.clock;
  for (const p of DRG.pane) {
    if (p.mode !== PM_ON) continue;
    const a = p.asm, cx = (a[0] + a[3] + a[6]) / 3, cy = (a[1] + a[4] + a[7]) / 3, cz = (a[2] + a[5] + a[8]) / 3;
    const dx = cx - pr.hx, dy = cy - pr.hy, dz = cz - pr.hz, d = Math.hypot(dx, dy, dz);
    if (d > P.struck) continue;
    const k = 1 - d / P.struck, v = 5 + 13 * k, l = d || 1;
    paneFree(p, dx / l * v + (Math.random() - 0.5) * 4, Math.abs(dy / l) * v * 0.5 + 4 + Math.random() * 6, dz / l * v + (Math.random() - 0.5) * 4, 3 + 6 * Math.random(), 2.6 + Math.random() * 1.8);
    p.glow = 1;
  }
  DRG.hits = DRG.hits.filter((h) => t - h < 25); DRG.hits.push(t);
  DRG.fury = Math.min(1, DRG.fury + 0.22); DRG.cool = Math.min(DRG.cool, 1.4); DRG.stats.struck++;
  wyrmSound('crack', pr.hx, pr.hz, 1);
  if (DRG.mood === 'roam') { DRG.mood = 'hunt'; DRG.everHunted = true; }
  if (DRG.hits.length >= 6) dragonShatter();
  return true;
}

// Struck once too often: the whole wyrm bursts, its glass lies across the moor, and it rebuilds itself.
function dragonShatter() {
  if (DRG.move) { wyrmAbort(DRG.move); DRG.move = null; }
  const sp = DRG.spine;
  for (const p of DRG.pane) {
    if (p.mode !== PM_ON && p.mode !== PM_BACK && p.mode !== PM_FREE) continue;
    if (p.mode === PM_BACK) { p.mode = PM_FREE; p.ground = false; }
    const j = Math.round(p.bone) * 3, a = p.asm, cx = (a[0] + a[3] + a[6]) / 3, cy = (a[1] + a[4] + a[7]) / 3, cz = (a[2] + a[5] + a[8]) / 3;
    let dx = cx - sp[j], dy = cy - sp[j + 1], dz = cz - sp[j + 2]; const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
    const v = 8 + Math.random() * 16;
    paneFree(p, dx * v, Math.abs(dy) * v * 0.6 + 6 + Math.random() * 8, dz * v, 3 + Math.random() * 7, 6.2 + Math.random() * 1.2);
    p.glow = 1;
  }
  DRG.hits = []; DRG.shatter = 8.5; DRG.reform = false; DRG.frozen = true; DRG.latWant = 0; DRG.stats.shatters++; DRG.fury = 0.3;
  wyrmSound('crash', DRG.x, DRG.z, 1); wyrmSound('rain', DRG.x, DRG.z, 0.8, { dur: 2.6, delay: 0.4 });
}

// ============================================================================
// 49b wyrm — what the mirror wyrm does with its glass.
//
// Every move borrows panes from the lattice, flies them to the places of a
// shape, works the shape, and sends the glass home. The panes never change:
// each shape is made of the same mirror triangles as the wyrm, set edge on,
// face on or point first.
//   lances        a fan of panes off the neck turns point-first and is thrown
//                 at her, one after another; those that miss stand in the moor
//   rose wheels   rings of panes off the tail spin up into stained-glass saws
//                 and fly at her in boomerang loops
//   dragonflies   the fins come away in fours, swarm her, and dart in
//   mirror cage   the body's panes gather into a ball of mirrors round her and
//                 close; get out before it shuts, or be thrown when it bursts
//   great bird    all of it leaves the lattice and becomes a mirror raven some
//                 ninety metres across, which passes over her, circles, and
//                 dives through where she is
//   glass sword   all of it becomes a sword the length of the wyrm, held up
//                 over the moor, laid flat at her height and swept round
// What strikes her throws her off her line (20 flight: knockBird). She has no
// health to lose: the fight is in keeping her line.
// ============================================================================

const WYRM = { faces: null, bird: null, sword: null };
const _wy = { a: null, b: null, c: null, d: null, e: null, m: null };
function wyrmScratch() { if (!_wy.a) { _wy.a = new T.Vector3(); _wy.b = new T.Vector3(); _wy.c = new T.Vector3(); _wy.d = new T.Vector3(); _wy.e = new T.Vector3(); _wy.m = new T.Matrix4(); } }

// A sound of the wyrm's, made at (x, z): fainter with distance, placed left or right of the camera.
function wyrmSound(kind, x, z, s, more) {
  const c = G.camera;
  if (!c) return;
  const dx = x - c.position.x, dz = z - c.position.z, d = Math.hypot(dx, dz), e = c.matrixWorld.elements;
  const level = clamp(1.25 - d / 300, 0.06, 1) * (s === undefined ? 1 : s);
  audioGlass(kind, level, Object.assign({ pan: d > 1 ? clamp((dx * e[0] + dz * e[2]) / d, -0.85, 0.85) : 0 }, more));
}

function wyrmHead(out) { const s = DRG.spine, i = (DRG.n - 1) * 3; return out.set(s[i], s[i + 1], s[i + 2]); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function halton(i, b) { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }
function segDist3(px, py, pz, ax, ay, az, bx, by, bz) {
  const ex = bx - ax, ey = by - ay, ez = bz - az, l2 = ex * ex + ey * ey + ez * ez;
  const u = l2 > 1e-9 ? clamp01(((px - ax) * ex + (py - ay) * ey + (pz - az) * ez) / l2) : 0;
  return Math.hypot(ax + ex * u - px, ay + ey * u - py, az + ez * u - pz);
}
// panes in their places that pass a test, sorted by a key or shuffled
function wyrmPick(test, count, key) {
  const out = [];
  for (const p of DRG.pane) if (p.mode === PM_ON && test(p)) out.push(p);
  if (key) out.sort((a, b) => key(a) - key(b)); else shuffle(out);
  return out.slice(0, count);
}
function wyrmAllHome(m) { for (const p of m.panes) if (p.owner === m) return false; return true; }
function wyrmRecall(m, spread, dur) { for (const p of m.panes) if (p.owner === m) paneBack(p, Math.random() * spread, dur * (0.85 + 0.3 * Math.random())); }
function wyrmAbort(m) { wyrmRecall(m, 0.3, 1.3); if (m.whole) { DRG.frozen = false; DRG.latWant = 1; DRG.gemForm = null; } }

// Which move next: by how far off she is, never the same twice running, the whole-body shapes seldom.
function wyrmChoose(d) {
  const all = DRG.pane.length, on = DRG.pane.reduce((n, p) => n + (p.mode === PM_ON ? 1 : 0), 0), her = G.flight.position;
  if (!DRG.everMoved) return moveLances();
  const high = her.y - landHeight(her.x, her.z), whole = on >= all * 0.97 && UP.clock - DRG.lastWhole > 26;
  const opts = [
    ['lances', d > 25 && d < 200 ? 3 : 0, moveLances],
    ['wheels', d > 20 && d < 170 ? 2.4 : 0, moveWheels],
    ['dragonflies', d < 180 ? 2.4 : 0, moveDragonflies],
    ['cage', d < 160 && high < 90 ? 2 : 0, moveCage],
    ['bird', whole && d < 240 ? 1.6 : 0, moveBird],
    ['sword', whole && d > 20 && d < 115 ? 1.6 : 0, moveSword],
  ].filter((o) => o[1] > 0 && o[0] !== DRG.last);
  while (opts.length) {
    let sum = 0; for (const o of opts) sum += o[1];
    let r = Math.random() * sum, i = 0;
    while (i < opts.length - 1 && r > opts[i][1]) { r -= opts[i][1]; i++; }
    const m = opts[i][2]();
    if (m) return m;
    opts.splice(i, 1);
  }
  return null;
}

// ---------------------------------------------------------------- lances
function moveLances() {
  wyrmScratch();
  const panes = wyrmPick((p) => p.region === 0 && p.bone >= 20, 14, (p) => p.sharp);
  if (panes.length < 6) return null;
  const n = panes.length;
  const m = {
    name: 'lances', panes, t: 0, slow: true, rear: 0.25, speed: 80,
    fire: new Float32Array(n).fill(-1), stuck: new Float32Array(n).fill(-1), hit: new Uint8Array(n),
    from: panes.map(() => new T.Vector3()), dir: panes.map(() => new T.Vector3()), at: panes.map(() => new T.Vector3()), q: panes.map(() => new T.Quaternion()),
  };
  panes.forEach((p, k) => paneGo(p, m, k, 0.06 * k, 0.9 + 0.3 * Math.random(), (Math.random() - 0.5) * 10, 10 + Math.random() * 8, (Math.random() - 0.5) * 10));
  const h0 = wyrmHead(_wy.a); wyrmSound('peel', h0.x, h0.z, 1, { n });
  m.slot = (k, c, q) => {
    if (m.stuck[k] >= 0) { c.copy(m.at[k]); q.copy(m.q[k]); return; }
    if (m.fire[k] >= 0) {
      // in flight: point first, its face turning about its line
      const tt = m.t - m.fire[k], d = m.dir[k];
      c.copy(m.from[k]).addScaledVector(d, m.speed * tt);
      let sx = -d.z, sz = d.x; const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl;
      const ux = -sz * d.y, uy = sz * d.x - sx * d.z, uz = sx * d.y, r = tt * 10 + k, cr = Math.cos(r), sr = Math.sin(r);
      frameQ(q, d.x, d.y, d.z, sx * cr + ux * sr, uy * sr, sz * cr + uz * sr);
      return;
    }
    // in the fan over the head, every one pointing at her, face up
    const h = wyrmHead(_wy.b), her = G.flight.position;
    let fx = her.x - h.x, fz = her.z - h.z; const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
    const a = (k / Math.max(1, n - 1) - 0.5) * 2.3, r = 16;
    c.set(h.x - fx * 5 - fz * Math.sin(a) * r, h.y + 8 + Math.cos(a) * 6 + 0.5 * Math.sin(UP.clock * 3 + k), h.z - fz * 5 + fx * Math.sin(a) * r);
    let dx = her.x - c.x, dy = her.y - c.y, dz = her.z - c.z; const dl = Math.hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
    frameQ(q, dx, dy, dz, -dx * dy, 1 - dy * dy, -dz * dy);
  };
  m.update = (dt) => {
    m.t += dt;
    const her = G.flight.position, V = DRG.herV;
    for (let k = 0; k < n; k++) {
      const p = panes[k];
      if (p.owner !== m) continue;
      if (m.fire[k] < 0) {
        if (p.mode === PM_HOLD) {
          p.glow = Math.max(p.glow, 0.5 * smooth(1.0, 2.0, m.t));
          if (m.t >= 2.0 + 0.13 * k) {
            // thrown at where she will be when it arrives
            const f = m.from[k].copy(p.c), lead = f.distanceTo(her) / m.speed;
            m.dir[k].set(her.x + V.x * lead - f.x, her.y + V.y * lead - f.y, her.z + V.z * lead - f.z).normalize();
            m.fire[k] = m.t; p.glow = 1;
            wyrmSound('whoosh', f.x, f.z, 0.75, { dur: 0.55, f0: 2600, f1: 800 });
          }
        }
        continue;
      }
      if (m.stuck[k] >= 0) { if (m.t - m.stuck[k] > 2.6) paneBack(p, 0, 1.3 + 0.5 * Math.random()); continue; }
      const tt = m.t - m.fire[k], d = m.dir[k], cx = m.from[k].x + d.x * m.speed * tt, cy = m.from[k].y + d.y * m.speed * tt, cz = m.from[k].z + d.z * m.speed * tt;
      if (!m.hit[k] && segDist3(her.x, her.y, her.z, cx - d.x * m.speed * dt, cy - d.y * m.speed * dt, cz - d.z * m.speed * dt, cx, cy, cz) < 2.4) { m.hit[k] = 1; dragonKnock(d.x, d.y, d.z, 0.55, 'lance'); }
      // its point in the ground: it stands there, a third of it buried
      const reach = p.size * 0.55, tx = cx + d.x * reach, ty = cy + d.y * reach, tz = cz + d.z * reach;
      if (ty < landHeight(tx, tz)) {
        m.at[k].set(cx + d.x * reach * 0.35, cy + d.y * reach * 0.35, cz + d.z * reach * 0.35); m.q[k].copy(p.q); m.stuck[k] = m.t;
        wyrmSound('thunk', tx, tz, 0.9);
      } else if (m.speed * tt > 280) paneBack(p, 0, 1.8);
    }
    if (m.t > 2.0 + 0.13 * n + 7) wyrmRecall(m, 0.4, 1.4);
    return m.t > 1 && wyrmAllHome(m);
  };
  return m;
}

// ---------------------------------------------------------------- rose wheels
function moveWheels() {
  wyrmScratch();
  const per = 9, pool = wyrmPick((p) => p.region === 0 && p.bone <= 22, per * 3, null), nw = Math.floor(pool.length / per);
  if (nw < 2) return null;
  const panes = pool.slice(0, nw * per), m = { name: 'wheels', panes, t: 0, w: [] };
  for (let i = 0; i < nw; i++) m.w.push({ c: new T.Vector3(), home: new T.Vector3(), start: new T.Vector3(), aim: new T.Vector3(), axis: new T.Vector3(1, 0, 0), fwd: new T.Vector3(0, 0, 1), spin: Math.random() * TAU, t0: 2.1 + i * 0.6, t1: 0, dur: 3, side: i % 2 ? 1 : -1, r: 6.2, thrown: false, hit: false, done: false, armed: false });
  // where each wheel spins up: beside the body a third of the way along, toward her
  const homeOf = (i, out) => {
    const sp = DRG.spine, j = 18 * 3, her = G.flight.position;
    let fx = her.x - sp[j], fz = her.z - sp[j + 2]; const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l;
    const o = (i - (nw - 1) / 2) * 17;
    return out.set(sp[j] + fx * 12 - fz * o, sp[j + 1] + 10 + (i % 2) * 5, sp[j + 2] + fz * 12 + fx * o);
  };
  for (let i = 0; i < nw; i++) homeOf(i, m.w[i].c);
  panes.forEach((p, k) => paneGo(p, m, k, 0.035 * k, 1.0 + 0.3 * Math.random(), (Math.random() - 0.5) * 8, 6 + Math.random() * 6, (Math.random() - 0.5) * 8));
  wyrmSound('peel', DRG.spine[54], DRG.spine[56], 0.9, { n: 12 });
  m.slot = (k, c, q) => {
    const i = Math.floor(k / per), j = k % per, w = m.w[i], ax = w.axis;
    let ux = -ax.z, uz = ax.x; let ul = Math.hypot(ux, uz);
    if (ul < 1e-4) { ux = 1; uz = 0; ul = 1; }
    ux /= ul; uz /= ul;
    const vx = ax.y * uz, vy = ax.z * ux - ax.x * uz, vz = -ax.y * ux;            // axis × u
    const a = w.spin + (j / per) * TAU, ca = Math.cos(a), sa = Math.sin(a);
    const rx = ux * ca + vx * sa, ry = vy * sa, rz = uz * ca + vz * sa;           // out from the hub
    const rr = Math.max(1.5, w.r - panes[k].size * 0.25);
    c.set(w.c.x + rx * rr, w.c.y + ry * rr, w.c.z + rz * rr);
    frameQ(q, rx, ry, rz, ax.x, ax.y, ax.z);                                      // points out: the teeth of a saw
  };
  m.update = (dt) => {
    m.t += dt;
    const her = G.flight.position;
    for (let i = 0; i < nw; i++) {
      const w = m.w[i];
      homeOf(i, w.home);
      if (!w.thrown) {
        // spinning up with its face to her, a rose window turning faster and faster
        w.c.lerp(w.home, 1 - Math.exp(-dt * 4));
        w.spin += lerp(0.6, 13, smooth(0.8, w.t0, m.t)) * dt;
        const fx = her.x - w.c.x, fz = her.z - w.c.z, fl = Math.hypot(fx, fz) || 1;
        w.axis.set(fx / fl, 0, fz / fl);
        for (let j = 0; j < per; j++) { const p = panes[i * per + j]; if (p.mode === PM_HOLD) p.glow = Math.max(p.glow, 0.3 * smooth(w.t0 - 1, w.t0, m.t)); }
        if (!w.armed && m.t > w.t0 - 1.2) { w.armed = true; wyrmSound('whirr', w.c.x, w.c.z, 0.8, { dur: 5 }); }
        if (m.t >= w.t0) {
          w.thrown = true; w.start.copy(w.c); w.t1 = m.t;
          // aimed where she will be when it gets there: halfway round its loop
          const V = DRG.herV; let lead = clamp(w.start.distanceTo(her) / 24, 2.4, 4.6) / 2;
          w.aim.set(her.x + V.x * lead, her.y + V.y * lead, her.z + V.z * lead);
          w.dur = clamp(w.start.distanceTo(w.aim) / 24, 2.4, 4.6); lead = w.dur / 2;
          w.aim.set(her.x + V.x * lead, her.y + V.y * lead, her.z + V.z * lead);
        }
        continue;
      }
      if (w.done) continue;
      // out through where she was, round in a loop, and back
      const s = clamp01((m.t - w.t1) / w.dur), dx = w.aim.x - w.start.x, dy = w.aim.y - w.start.y, dz = w.aim.z - w.start.z, L = Math.hypot(dx, dz) || 1;
      const out = Math.sin(Math.PI * s), side = Math.sin(TAU * s) * 0.4 * L * w.side, px = w.c.x, py = w.c.y, pz = w.c.z;
      const hb = smooth(0.5, 1, s);                                                // out from where it was thrown; back to where the body is now
      w.c.set(lerp(w.start.x, w.home.x, hb) + dx * out - dz / L * side, lerp(w.start.y, w.home.y, hb) + dy * out, lerp(w.start.z, w.home.z, hb) + dz * out + dx / L * side);
      w.c.y = Math.max(w.c.y, landHeight(w.c.x, w.c.z) + w.r + 1);
      w.fwd.set(w.c.x - px, w.c.y - py, w.c.z - pz);
      const fl = w.fwd.length();
      if (fl > 1e-4) { w.fwd.multiplyScalar(1 / fl); _wy.c.set(-w.fwd.z, 0.35 * w.side, w.fwd.x).normalize(); w.axis.lerp(_wy.c, 1 - Math.exp(-dt * 5)).normalize(); }   // it cuts on its edge
      w.spin += 15 * dt;
      const hx = her.x - w.c.x, hy = her.y - w.c.y, hz = her.z - w.c.z, along = hx * w.axis.x + hy * w.axis.y + hz * w.axis.z;
      const rad = Math.sqrt(Math.max(0, hx * hx + hy * hy + hz * hz - along * along));
      if (!w.hit && Math.abs(along) < 2.4 && rad < w.r + 2.5) { w.hit = true; dragonKnock(w.fwd.x, w.fwd.y + 0.25, w.fwd.z, 0.6, 'wheel'); }
      if (s >= 1) {
        w.done = true;
        for (let j = 0; j < per; j++) { const p = panes[i * per + j]; if (p.owner === m) paneBack(p, j * 0.03, 0.8 + Math.random() * 0.3); }
        wyrmSound('clatter', w.c.x, w.c.z, 0.7);
      }
    }
    if (m.t > 16) wyrmRecall(m, 0.3, 1.2);
    return m.t > 2.5 && wyrmAllHome(m);
  };
  return m;
}

// ---------------------------------------------------------------- dragonflies
function moveDragonflies() {
  wyrmScratch();
  const pool = wyrmPick((p) => p.region === 1, 80, (p) => p.bone), nf = Math.min(20, Math.floor(pool.length / 4));
  if (nf < 5) return null;
  const panes = pool.slice(0, nf * 4), m = { name: 'dragonflies', panes, t: 0, f: [], rear: 0.1, called: false };
  for (let i = 0; i < nf; i++) {
    const a = panes[i * 4].asm;
    m.f.push({
      p: new T.Vector3((a[0] + a[3] + a[6]) / 3, (a[1] + a[4] + a[7]) / 3 + 2, (a[2] + a[5] + a[8]) / 3), v: new T.Vector3(0, 6, 0), fwd: new T.Vector3(0, 0, 1), up: new T.Vector3(0, 1, 0),
      ph: Math.random() * TAU, rad: 10 + Math.random() * 9, w: (Math.random() < 0.5 ? -1 : 1) * (0.9 + Math.random() * 0.7), h: -3 + Math.random() * 10, dive: 4.4 + i * 0.36, diving: 0, dove: false, hit: false,
    });
  }
  panes.forEach((p, k) => paneGo(p, m, k, 0.02 * k, 0.6 + 0.3 * Math.random(), 0, 3, 0));
  wyrmSound('peel', m.f[0].p.x, m.f[0].p.z, 0.7, { n: 10 });
  audioGlass('flutter', 0.55, { dur: 9.5, delay: 0.8 });
  m.slot = (k, c, q) => {
    const fl = m.f[k >> 2], j = k & 3, fore = j < 2, side = j & 1 ? 1 : -1, f = fl.fwd, u = fl.up;
    const rx = f.y * u.z - f.z * u.y, ry = f.z * u.x - f.x * u.z, rz = f.x * u.y - f.y * u.x;          // its right
    const flap = 0.55 * Math.sin(m.t * TAU * 5.5 + fl.ph + (fore ? 0 : 1.3)) + 0.12, sweep = fore ? 0.22 : -0.3, cf = Math.cos(flap), sf = Math.sin(flap);
    // a wing: out to its side, swept forward or back, lifted by the beat
    let wx = rx * side * cf + u.x * sf + f.x * sweep, wy = ry * side * cf + u.y * sf + f.y * sweep, wz = rz * side * cf + u.z * sf + f.z * sweep;
    const wl = Math.hypot(wx, wy, wz) || 1; wx /= wl; wy /= wl; wz /= wl;
    const off = fore ? 0.7 : -0.6, reach = panes[k].size * 0.34;
    c.set(fl.p.x + f.x * off + wx * reach, fl.p.y + f.y * off + wy * reach, fl.p.z + f.z * off + wz * reach);
    frameQ(q, wx, wy, wz, u.x * cf - rx * side * sf, u.y * cf - ry * side * sf, u.z * cf - rz * side * sf);
  };
  m.update = (dt) => {
    m.t += dt;
    const her = G.flight.position, home = m.t > 9.6;
    for (const fl of m.f) {
      const px = fl.p.x, py = fl.p.y, pz = fl.p.z;
      if (fl.diving > 0) {
        fl.diving -= dt;
        if (fl.diving > 0.5) { _wy.b.set(her.x - fl.p.x, her.y - fl.p.y, her.z - fl.p.z).normalize().multiplyScalar(42); fl.v.lerp(_wy.b, 1 - Math.exp(-dt * 2)); }
      }
      else {
        let tx, ty, tz;
        if (home) { const h = wyrmHead(_wy.a); tx = h.x; ty = h.y + 6; tz = h.z; }
        else { const a = fl.ph + m.t * fl.w; tx = her.x + Math.cos(a) * fl.rad; ty = her.y + fl.h + 2.5 * Math.sin(m.t * 1.7 + fl.ph); tz = her.z + Math.sin(a) * fl.rad; }
        const dx = tx - fl.p.x, dy = ty - fl.p.y, dz = tz - fl.p.z, d = Math.hypot(dx, dy, dz) || 1, sp = Math.min(30, d * 2.4);
        _wy.b.set(dx / d * sp + (vnoise2(m.t * 2.1, fl.ph, 31) - 0.5) * 10, dy / d * sp + (vnoise2(m.t * 2.3, fl.ph + 5, 37) - 0.5) * 6, dz / d * sp + (vnoise2(m.t * 1.9, fl.ph + 9, 41) - 0.5) * 10);
        fl.v.lerp(_wy.b, 1 - Math.exp(-dt * 3.2));
        if (!fl.dove && !home && m.t >= fl.dive) {
          // a dart at where she is going, half allowed for: a steady line is caught, a turn slips it
          fl.dove = true; fl.diving = 0.85;
          const lead = 0.5 * fl.p.distanceTo(her) / 42, V = DRG.herV;
          fl.v.set(her.x + V.x * lead - fl.p.x, her.y + V.y * lead - fl.p.y, her.z + V.z * lead - fl.p.z).normalize().multiplyScalar(42);
          wyrmSound('zip', fl.p.x, fl.p.z, 0.6);
        }
      }
      fl.p.addScaledVector(fl.v, dt);
      const g = landHeight(fl.p.x, fl.p.z) + 1.5; if (fl.p.y < g) { fl.p.y = g; if (fl.v.y < 0) fl.v.y = 0; }
      if (fl.diving > 0 && !fl.hit && segDist3(her.x, her.y, her.z, px, py, pz, fl.p.x, fl.p.y, fl.p.z) < 1.8) { fl.hit = true; dragonKnock(fl.v.x, fl.v.y, fl.v.z, 0.3, 'dragonfly'); }
      const vl = fl.v.length();
      if (vl > 0.5) { _wy.c.copy(fl.v).multiplyScalar(1 / vl); fl.fwd.lerp(_wy.c, 1 - Math.exp(-dt * 8)).normalize(); }
      fl.up.set(0, 1, 0).addScaledVector(fl.fwd, -fl.fwd.y).normalize();
    }
    if (m.t > 10.6 && !m.called) { m.called = true; wyrmRecall(m, 0.5, 1.0); }
    return m.t > 2 && wyrmAllHome(m);
  };
  return m;
}

// ---------------------------------------------------------------- mirror cage
// The faces of an icosahedron divided twice: 320 triangles on a ball, one for each pane that comes.
function icoFaces() {
  if (WYRM.faces) return WYRM.faces;
  const g = (1 + Math.sqrt(5)) / 2, nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
  const V = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map(nrm);
  let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let s = 0; s < 2; s++) {
    const cache = new Map(), mid = (a, b) => {
      const k = a < b ? a + ',' + b : b + ',' + a;
      if (!cache.has(k)) { V.push(nrm([(V[a][0] + V[b][0]) / 2, (V[a][1] + V[b][1]) / 2, (V[a][2] + V[b][2]) / 2])); cache.set(k, V.length - 1); }
      return cache.get(k);
    };
    const F2 = [];
    for (const [a, b, c] of F) { const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a); F2.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); }
    F = F2;
  }
  WYRM.faces = F.map(([a, b, c]) => ({ c: nrm([V[a][0] + V[b][0] + V[c][0], V[a][1] + V[b][1] + V[c][1], V[a][2] + V[b][2] + V[c][2]]), a: V[a] }));
  return WYRM.faces;
}

function moveCage() {
  wyrmScratch();
  const pool = wyrmPick((p) => p.region === 0, 300, null);
  if (pool.length < 220) return null;
  const her0 = G.flight.position, C = new T.Vector3().copy(her0);
  C.y = Math.max(C.y, landHeight(C.x, C.z) + 15);
  const m = { name: 'cage', panes: pool, t: 0, C, R: 64, rot: 0, faces: shuffle(icoFaces().slice()), sealed: false, trapped: false, burst: false, sang: false, slow: true, rear: 0.2 };
  pool.forEach((p, k) => paneGo(p, m, k, Math.random() * 0.8, 1.7 + Math.random() * 0.8, (Math.random() - 0.5) * 30, 15 + Math.random() * 25, (Math.random() - 0.5) * 30));
  wyrmSound('peel', DRG.x, DRG.z, 1, { n: 14 });
  m.slot = (k, c, q) => {
    const f = m.faces[k], cr = Math.cos(m.rot), sr = Math.sin(m.rot);
    const dx = f.c[0] * cr + f.c[2] * sr, dy = f.c[1], dz = -f.c[0] * sr + f.c[2] * cr;
    const ax = f.a[0] * cr + f.a[2] * sr, ay = f.a[1], az = -f.a[0] * sr + f.a[2] * cr;
    c.set(m.C.x + dx * m.R, m.C.y + dy * m.R, m.C.z + dz * m.R);
    frameQ(q, ax - dx, ay - dy, az - dz, -dx, -dy, -dz);                          // the mirrors face in
  };
  m.update = (dt) => {
    m.t += dt; m.rot += dt * (0.25 + 0.5 * smooth(2.6, 5.4, m.t));
    const her = G.flight.position;
    if (m.t < 3.6) {
      // while it gathers it follows her, a little behind; then it holds still and shuts
      const V = DRG.herV; _wy.a.set(her.x + V.x * 0.6, Math.max(her.y + V.y * 0.6, landHeight(her.x, her.z) + 15), her.z + V.z * 0.6);
      m.C.lerp(_wy.a, 1 - Math.exp(-dt * 1.6));
    }
    m.R = lerp(64, 13, smooth(2.6, 5.4, m.t)) + (m.t > 5.4 && m.t < 6.8 ? 0.8 * Math.sin((m.t - 5.4) * 10) : 0);
    if (!m.sang && m.t > 2.4) { m.sang = true; wyrmSound('close', m.C.x, m.C.z, 1, { dur: 3.2 }); }
    if (!m.sealed && m.R < 22) { m.sealed = true; m.trapped = her.distanceTo(m.C) < m.R + 1; wyrmSound('seal', m.C.x, m.C.z, 1); }
    if (m.trapped && !m.burst && G.flight.mode === 'flying') {
      // the walls hold her
      const d = her.distanceTo(m.C), lim = Math.max(4, m.R - 2.5);
      if (d > lim) { const k = lim / d; her.x = m.C.x + (her.x - m.C.x) * k; her.y = m.C.y + (her.y - m.C.y) * k; her.z = m.C.z + (her.z - m.C.z) * k; dragonKnock(m.C.x - her.x, m.C.y - her.y, m.C.z - her.z, 0.15, 'wall'); }
    }
    if (!m.burst) for (const p of m.panes) if (p.owner === m && p.mode === PM_HOLD) p.glow = Math.max(p.glow, 0.3 * smooth(4.4, 6.8, m.t));
    if (!m.burst && m.t >= 6.8) {
      m.burst = true;
      for (const p of m.panes) {
        if (p.owner !== m) continue;
        const dx = p.c.x - m.C.x, dy = p.c.y - m.C.y, dz = p.c.z - m.C.z, d = Math.hypot(dx, dy, dz) || 1, v = 24 + Math.random() * 16;
        paneFree(p, dx / d * v, dy / d * v + 5, dz / d * v, 4 + Math.random() * 6, 1.2 + Math.random() * 1.2); p.glow = 1;
      }
      wyrmSound('crash', m.C.x, m.C.z, 1);
      if (m.trapped) { const d = her.distanceTo(m.C) || 1; dragonKnock((her.x - m.C.x) / d, 0.6, (her.z - m.C.z) / d, 1.0, 'cage'); }
    }
    return m.burst && m.t > 7.2;
  };
  return m;
}

// ---------------------------------------------------------------- whole-body shapes: shared parts
// Fill a shape's places with the panes made for them: head panes where the shape has a head (or hilt),
// the fins' long slivers where it has fingers or edges, the body's big panes everywhere else.
function wyrmFill(L) {
  const panes = DRG.pane.slice(), slotOf = new Int16Array(panes.length), slots = [], by = [[], [], []];
  panes.forEach((p, k) => by[p.region].push(k));
  const put = (list, places) => { shuffle(list); list.forEach((k, j) => { slotOf[k] = slots.length; slots.push(places[j % places.length]); }); };
  put(by[0], L.body); put(by[1], L.fin); put(by[2], L.head);
  return { panes, slotOf, slots };
}
// a frame (x across, y up, z forward) into a quaternion
function basisQ(q, ax, ay, az, ux, uy, uz, fx, fy, fz) { _wy.m.set(ax, ux, fx, 0, ay, uy, fy, 0, az, uz, fz, 0, 0, 0, 0, 1); return q.setFromRotationMatrix(_wy.m); }

// ---------------------------------------------------------------- great bird
function birdLayout() {
  if (WYRM.bird) return WYRM.bird;
  const head = [], fin = [], body = [], SPAN = 50, ROOT = 3.4;
  const le = (s) => 6 - 5.5 * s * s, te = (s) => -11 + 5 * Math.pow(s, 1.3);
  for (const side of [-1, 1]) {
    // the arm and hand: big panes, pointing back and a little out, like coverts
    for (let i = 1; i <= 96; i++) {
      const s = Math.pow(halton(i, 2), 0.85), u = halton(i, 3), x = ROOT + s * (SPAN * 0.82 - ROOT);
      body.push({ p: [side * x, 0.35 * u - 0.2 * s, lerp(te(s), le(s), u)], x: [side * 0.3, 0, -1], n: [0, 1, 0], wing: side, s: x / SPAN });
    }
    // the fingers: the fins' slivers splayed at the wingtip
    for (let k = 0; k < 24; k++) {
      const a = 0.25 + (k / 23) * 1.0, fx = Math.cos(a), fz = -Math.sin(a), r = SPAN * 0.78 + (k % 3) * 1.2;
      fin.push({ p: [side * (r + fx * 2.2), 0.1 + (k % 2) * 0.15, -2 + fz * 4], x: [side * fx, 0, fz], n: [0, 1, 0], wing: side, s: 0.95 });
    }
  }
  // the body: a spindle from tail to neck, its panes pointing aft
  for (let i = 1; body.length < 244; i++) {
    const zt = halton(i, 2), th = halton(i, 3) * TAU, z = lerp(-18, 15, zt), r = 4.6 * Math.pow(Math.sin(Math.PI * (0.08 + 0.84 * zt)), 0.7), cx = Math.cos(th), cy = Math.sin(th);
    body.push({ p: [cx * r, cy * r * 0.8, z], x: [0, 0, -1], n: [cx, cy, 0], wing: 0, s: 0 });
  }
  // the tail: a wedge, fanned
  for (let i = 1; body.length < 300; i++) {
    const u = halton(i, 2), v = halton(i, 3), z = lerp(-17, -35, u), hw = lerp(2.5, 10, u), x = lerp(-hw, hw, v);
    body.push({ p: [x, 0, z], x: [x * 0.04, 0, -1], n: [0, 1, 0], wing: 0, s: 0 });
  }
  for (let k = 0; k < 32; k++) { const v = k / 31, x = lerp(-10.5, 10.5, v); fin.push({ p: [x, 0.05, -36.5 - Math.sin(v * Math.PI) * 1.5], x: [x * 0.06, 0, -1], n: [0, 1, 0], wing: 0, s: 0 }); }
  // the head and the beak: the wyrm's own head panes
  for (let i = 1; head.length < 100; i++) {
    const u = halton(i, 2) * 2 - 1, th = halton(i, 3) * TAU, r = Math.sqrt(1 - u * u), nx = r * Math.cos(th), ny = u, nz = r * Math.sin(th);
    head.push({ p: [nx * 3.4, ny * 3 + 1, 18 + nz * 3.6], x: [0, 0, 1], n: [nx, ny, nz], wing: 0, s: 0 });
  }
  for (let i = 1; head.length < 148; i++) {
    const u = halton(i, 2), th = halton(i, 3) * TAU, z = 21 + u * 8, r = 1.6 * (1 - u);
    head.push({ p: [Math.cos(th) * r, Math.sin(th) * r * 0.7 + 0.6, z], x: [0, 0, 1], n: [Math.cos(th), Math.sin(th), 0.3], wing: 0, s: 0 });
  }
  return (WYRM.bird = { head, fin, body, le, te, SPAN, ROOT });
}

function moveBird() {
  wyrmScratch();
  if (DRG.pane.some((p) => p.mode !== PM_ON)) return null;
  const L = birdLayout(), { panes, slotOf, slots } = wyrmFill(L), sp = DRG.spine, her0 = G.flight.position;
  const mid = new T.Vector3(sp[75], sp[76], sp[77]);
  const m = {
    name: 'bird', whole: true, panes, slots, slotOf, t: 0, phase: 'vortex', mid, top: new T.Vector3(mid.x, mid.y + 58, mid.z),
    B: new T.Vector3(), F: new T.Vector3(0, 0, 1), U: new T.Vector3(0, 1, 0), Lf: new T.Vector3(1, 0, 0), speed: 12, bank: 0, flap: 0, sweep: 0, beat: -1,
    leg: 'pass', legT: 0, dir: Math.random() < 0.5 ? -1 : 1, hit: false, t0: 0,
  };
  m.B.copy(m.top); m.F.set(her0.x - mid.x, 0, her0.z - mid.z).normalize();
  DRG.frozen = true; DRG.lastWhole = UP.clock;
  // the tail lifts first and the head last: a spiral of glass climbing off the lattice
  panes.map((p, k) => k).sort((a, b) => panes[a].bone - panes[b].bone).forEach((k, j) => paneGo(panes[k], m, k, 0.5 + (j / panes.length) * 1.1, 1.0 + Math.random() * 0.5, (Math.random() - 0.5) * 8, 8 + Math.random() * 10, (Math.random() - 0.5) * 8));
  wyrmSound('gather', mid.x, mid.z, 1, { dur: 3.2 });
  m.slot = (k, c, q) => {
    if (m.phase === 'vortex') {
      const h = 10 + (k / panes.length) * 50, a = k * 2.399 + m.t * 2.4, r = 12 + 6 * Math.sin(k * 0.7 + m.t);
      c.set(m.mid.x + Math.cos(a) * r, m.mid.y + h, m.mid.z + Math.sin(a) * r);
      frameQ(q, -Math.sin(a), 0.4, Math.cos(a), Math.cos(a), 0, Math.sin(a));
      return;
    }
    const s = m.slots[m.slotOf[k]];
    let px = s.p[0], py = s.p[1], pz = s.p[2], xx = s.x[0], xy = s.x[1], xz = s.x[2], nx = s.n[0], ny = s.n[1], nz = s.n[2];
    if (s.wing) {
      // the wing beats about its shoulder (the outer wing more), and sweeps back in the dive
      const th = m.flap * (0.55 + 0.75 * s.s) * s.wing, ct = Math.cos(th), st = Math.sin(th), ox = px - s.wing * L.ROOT;
      let rx = ox * ct - py * st; py = ox * st + py * ct;
      let t1 = xx * ct - xy * st; xy = xx * st + xy * ct; xx = t1;
      t1 = nx * ct - ny * st; ny = nx * st + ny * ct; nx = t1;
      const ps = m.sweep * s.wing, cp = Math.cos(ps), spn = Math.sin(ps);
      t1 = rx * cp + pz * spn; pz = -rx * spn + pz * cp; rx = t1;
      t1 = xx * cp + xz * spn; xz = -xx * spn + xz * cp; xx = t1;
      t1 = nx * cp + nz * spn; nz = -nx * spn + nz * cp; nx = t1;
      px = rx + s.wing * L.ROOT;
    }
    const B = m.B, F = m.F, U = m.U, Lf = m.Lf;
    c.set(B.x + Lf.x * px + U.x * py + F.x * pz, B.y + Lf.y * px + U.y * py + F.y * pz, B.z + Lf.z * px + U.z * py + F.z * pz);
    frameQ(q, Lf.x * xx + U.x * xy + F.x * xz, Lf.y * xx + U.y * xy + F.y * xz, Lf.z * xx + U.z * xy + F.z * xz, Lf.x * nx + U.x * ny + F.x * nz, Lf.y * nx + U.y * ny + F.y * nz, Lf.z * nx + U.z * ny + F.z * nz);
  };
  DRG.gemForm = (pos, quat) => {
    if (m.phase === 'vortex') { pos.copy(m.top); basisQ(quat, m.F.z, 0, -m.F.x, 0, 1, 0, m.F.x, 0, m.F.z); return true; }
    pos.copy(m.B).addScaledVector(m.F, 17.5).addScaledVector(m.U, -2.6);
    basisQ(quat, m.Lf.x, m.Lf.y, m.Lf.z, m.U.x, m.U.y, m.U.z, m.F.x, m.F.y, m.F.z);
    return true;
  };
  m.update = (dt) => {
    m.t += dt;
    const her = G.flight.position;
    if (m.phase === 'vortex') {
      if (m.t > 0.6) DRG.latWant = 0;
      for (const p of panes) if (p.mode === PM_HOLD) p.glow = Math.max(p.glow, 0.25);
      if (m.t >= 3.0) {
        m.phase = 'form'; m.t0 = m.t;
        m.F.set(her.x - m.top.x, 0, her.z - m.top.z).normalize();
        for (let k = 0; k < panes.length; k++) paneGo(panes[k], m, k, Math.random() * 0.4, 1.3 + Math.random() * 0.5, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12);
      }
      return false;
    }
    const ft = m.t - m.t0;
    if (ft > 1.7) {
      // over her, round her, and through her
      let tx, ty, tz;
      const ahead = (her.x - m.B.x) * m.F.x + (her.y - m.B.y) * m.F.y + (her.z - m.B.z) * m.F.z;
      if (m.leg === 'pass') { tx = her.x; ty = her.y + 18; tz = her.z; if ((ahead < 0 && Math.hypot(her.x - m.B.x, her.z - m.B.z) < 70) || m.legT > 7) { m.leg = 'circle'; m.legT = 0; } }
      else if (m.leg === 'circle') {
        const a = Math.atan2(m.B.x - her.x, m.B.z - her.z) + 0.55 * m.dir; tx = her.x + Math.sin(a) * 120; ty = her.y + 30; tz = her.z + Math.cos(a) * 120;
        if (m.legT > 6) { m.leg = 'dive'; m.legT = 0; wyrmSound('dive', m.B.x, m.B.z, 1, { dur: 2.2 }); }
      } else if (m.leg === 'dive') { tx = her.x; ty = her.y; tz = her.z; if ((m.legT > 1 && ahead < -20) || m.legT > 5) { m.leg = 'out'; m.legT = 0; } }
      else {
        tx = m.B.x + m.F.x * 50; ty = m.B.y + 30; tz = m.B.z + m.F.z * 50;
        if (m.legT > 1.3) {
          // it bursts into its glass, which rains down and finds its way home
          for (const p of panes) if (p.owner === m) {
            const dx = p.c.x - m.B.x, dy = p.c.y - m.B.y, dz = p.c.z - m.B.z, d = Math.hypot(dx, dy, dz) || 1, v = 8 + Math.random() * 14, k = m.speed * 0.5;
            paneFree(p, m.F.x * k + dx / d * v, m.F.y * k + dy / d * v + 4, m.F.z * k + dz / d * v, 3 + Math.random() * 6, 1.0 + Math.random() * 1.6); p.glow = 1;
          }
          wyrmSound('crash', m.B.x, m.B.z, 1); wyrmSound('rain', m.B.x, m.B.z, 0.7, { dur: 2.2, delay: 0.3 });
          return true;
        }
      }
      m.legT += dt;
      const yaw0 = Math.atan2(m.F.x, m.F.z);
      _wy.a.set(tx - m.B.x, ty - m.B.y, tz - m.B.z).normalize();
      m.F.lerp(_wy.a, 1 - Math.exp(-dt * (m.leg === 'dive' ? 1.6 : 0.75))).normalize();
      const yawRate = wrapPi(Math.atan2(m.F.x, m.F.z) - yaw0) / Math.max(dt, 1e-4);
      m.bank = damp(m.bank, clamp(-yawRate * 1.3, -0.75, 0.75), 2, dt);
      m.speed = damp(m.speed, m.leg === 'dive' ? 46 : 30, 1.2, dt);
      m.B.addScaledVector(m.F, m.speed * dt);
      const g = landHeight(m.B.x, m.B.z) + 14; if (m.B.y < g) m.B.y = g;
    }
    // its frame: forward, the world's up rolled by its bank, and its left
    _wy.b.set(0, 1, 0).addScaledVector(m.F, -m.F.y).normalize();
    m.Lf.crossVectors(_wy.b, m.F).normalize();
    m.U.copy(_wy.b).multiplyScalar(Math.cos(m.bank)).addScaledVector(m.Lf, Math.sin(m.bank)).normalize();
    m.Lf.crossVectors(m.U, m.F).normalize();
    // the wingbeat
    const beating = m.leg !== 'dive';
    m.flap = beating ? 0.45 * Math.sin(ft * TAU / 2.3) : damp(m.flap, -0.12, 3, dt);
    m.sweep = damp(m.sweep, m.leg === 'dive' ? 0.65 : 0, 3, dt);
    if (beating && ft > 0.3) { const ph = Math.floor(ft / 2.3 + 0.25); if (ph !== m.beat) { m.beat = ph; wyrmSound('wing', m.B.x, m.B.z, 1); } }
    // anything inside its shape is struck
    if (!m.hit && ft > 1.7) {
      const rx = her.x - m.B.x, ry = her.y - m.B.y, rz = her.z - m.B.z;
      const lx = rx * m.Lf.x + ry * m.Lf.y + rz * m.Lf.z, ly = rx * m.U.x + ry * m.U.y + rz * m.U.z, lz = rx * m.F.x + ry * m.F.y + rz * m.F.z;
      const ax = Math.abs(lx), s = clamp01((ax - L.ROOT) / (L.SPAN - L.ROOT));
      const inWing = ax > L.ROOT && ax < L.SPAN * 0.92 && lz < L.le(s) + 2 && lz > L.te(s) - 3, inBody = ax < 6 && lz > -37 && lz < 29;
      if (Math.abs(ly - (ax > L.ROOT ? Math.sin(m.flap) * (ax - L.ROOT) : 0)) < 6 && (inWing || inBody)) { m.hit = true; dragonKnock(m.F.x, m.F.y + 0.3, m.F.z, 0.85, 'bird'); }
    }
    return false;
  };
  return m;
}

// ---------------------------------------------------------------- glass sword
function swordLayout() {
  if (WYRM.sword) return WYRM.sword;
  const LEN = 100, head = [], fin = [], body = [];
  const hw = (y) => (y < 84 ? 4.9 - 1.3 * (y / 84) : 3.6 * (1 - (y - 84) / 16));
  // the blade: both faces of it
  for (const face of [1, -1]) for (let i = 1; i <= 150; i++) {
    const y = 1 + halton(i, 2) * (LEN - 2), u = halton(i, 3) * 2 - 1;
    body.push({ p: [u * hw(y) * 0.9, y, face * 0.5], x: [0, 1, 0], n: [0, 0, face] });
  }
  // its edges: the fins' slivers, all pointing to the tip
  for (let k = 0; k < 80; k++) { const side = k & 1 ? 1 : -1, y = 2 + ((k >> 1) / 39) * (LEN - 5); fin.push({ p: [side * hw(y), y, 0], x: [side * 0.12, 1, 0], n: [0, 0, 1] }); }
  // the guard, swept toward the blade at its ends; the grip; the pommel
  for (let i = 1; head.length < 100; i++) { const u = halton(i, 2) * 2 - 1, v = halton(i, 3), face = i & 1 ? 1 : -1; head.push({ p: [u * 15, -3.6 + v * 3.6 + 2.2 * u * u, face * 0.9], x: [Math.sign(u) || 1, 0, 0], n: [0, 0, face] }); }
  for (let i = 1; head.length < 130; i++) { const y = -4 - halton(i, 2) * 13, th = halton(i, 3) * TAU; head.push({ p: [Math.cos(th) * 1.5, y, Math.sin(th) * 1.5], x: [0, -1, 0], n: [Math.cos(th), 0, Math.sin(th)] }); }
  for (let i = 1; head.length < 148; i++) { const u = halton(i, 2) * 2 - 1, th = halton(i, 3) * TAU, r = Math.sqrt(1 - u * u); head.push({ p: [r * Math.cos(th) * 2.6, -19.5 + u * 2.6, r * Math.sin(th) * 2.6], x: [0, -1, 0], n: [r * Math.cos(th), u, r * Math.sin(th)] }); }
  return (WYRM.sword = { head, fin, body, LEN });
}

function moveSword() {
  wyrmScratch();
  if (DRG.pane.some((p) => p.mode !== PM_ON)) return null;
  const L = swordLayout(), { panes, slotOf, slots } = wyrmFill(L), sp = DRG.spine, her0 = G.flight.position;
  const mid = new T.Vector3(sp[75], sp[76], sp[77]);
  const m = {
    name: 'sword', whole: true, panes, slots, slotOf, t: 0, mid, H: new T.Vector3(mid.x, mid.y + 14, mid.z), D: new T.Vector3(0, 1, 0), N: new T.Vector3(), N0: new T.Vector3(),
    alt: 0, phi0: 0, phi: 0, dir: Math.random() < 0.5 ? -1 : 1, hit: false, sang: false, aimed: false, swung: false, h0: 0, ground: 0,
  };
  m.N.set(her0.x - mid.x, 0, her0.z - mid.z).normalize(); m.N0.copy(m.N);
  DRG.frozen = true; DRG.lastWhole = UP.clock;
  panes.map((p, k) => k).sort((a, b) => panes[a].bone - panes[b].bone).forEach((k, j) => paneGo(panes[k], m, k, 0.4 + (j / panes.length) * 1.2, 1.2 + Math.random() * 0.5, (Math.random() - 0.5) * 10, 6 + Math.random() * 10, (Math.random() - 0.5) * 10));
  wyrmSound('gather', mid.x, mid.z, 1, { dur: 3 });
  m.slot = (k, c, q) => {
    const s = m.slots[m.slotOf[k]], D = m.D, N = m.N;
    const Wx = D.y * N.z - D.z * N.y, Wy = D.z * N.x - D.x * N.z, Wz = D.x * N.y - D.y * N.x;           // across the blade
    const px = s.p[0], py = s.p[1], pz = s.p[2];
    c.set(m.H.x + Wx * px + D.x * py + N.x * pz, m.H.y + Wy * px + D.y * py + N.y * pz, m.H.z + Wz * px + D.z * py + N.z * pz);
    frameQ(q, Wx * s.x[0] + D.x * s.x[1] + N.x * s.x[2], Wy * s.x[0] + D.y * s.x[1] + N.y * s.x[2], Wz * s.x[0] + D.z * s.x[1] + N.z * s.x[2],
      Wx * s.n[0] + D.x * s.n[1] + N.x * s.n[2], Wy * s.n[0] + D.y * s.n[1] + N.y * s.n[2], Wz * s.n[0] + D.z * s.n[1] + N.z * s.n[2]);
  };
  DRG.gemForm = (pos, quat) => {
    // the eyes are set in the guard
    const D = m.D, N = m.N;
    pos.copy(m.H).addScaledVector(D, -4.2).addScaledVector(N, 0.4);
    basisQ(quat, D.y * N.z - D.z * N.y, D.z * N.x - D.x * N.z, D.x * N.y - D.y * N.x, D.x, D.y, D.z, N.x, N.y, N.z);
    return true;
  };
  // the sword's pose from where it points (phi round, tilt from upright) and which way its flat faces
  const pose = (phi, tilt, flat) => {
    m.D.set(Math.sin(phi) * Math.sin(tilt), Math.cos(tilt), Math.cos(phi) * Math.sin(tilt));
    m.N.copy(m.N0).lerp(_wy.a.set(0, 1, 0), flat);
    m.N.addScaledVector(m.D, -m.N.dot(m.D)).normalize();
  };
  m.update = (dt) => {
    m.t += dt;
    const her = G.flight.position, t = m.t, LEN = L.LEN;
    if (t > 0.5) DRG.latWant = 0;
    if (t < 3.2) {
      // gathering upright over the body, its face turning to her
      m.N0.set(her.x - m.mid.x, 0, her.z - m.mid.z).normalize();
      m.H.set(m.mid.x, m.mid.y + 14 + 6 * smooth(0, 3.2, t), m.mid.z); pose(0, 0, 0);
    } else if (t < 4.8) {
      // it stands over the moor and sings; its edges kindle
      if (!m.sang) { m.sang = true; wyrmSound('sing', m.mid.x, m.mid.z, 1, { dur: 3.2 }); }
      m.N0.set(her.x - m.mid.x, 0, her.z - m.mid.z).normalize();
      m.H.y = m.mid.y + 20 + 2 * Math.sin((t - 3.2) * 2); pose(0, 0, 0);
      for (const p of panes) if (p.region === 1 && p.owner === m) p.glow = Math.max(p.glow, 0.7 * smooth(3.4, 4.6, t));
    } else if (t < 6.1) {
      // it lies down at her height, drawn back for the sweep
      if (!m.aimed) {
        m.aimed = true; m.alt = Math.max(her.y, landHeight(her.x, her.z) + 3); m.h0 = m.H.y; m.hx = m.H.x; m.hz = m.H.z;
        // it steps toward her so that she is two-thirds of the way along the blade
        const dx = her.x - m.mid.x, dz = her.z - m.mid.z, d = Math.hypot(dx, dz) || 1, k = Math.max(0, d - LEN * 0.62) / d;
        m.px = m.mid.x + dx * k; m.pz = m.mid.z + dz * k;
        m.phi0 = Math.atan2(her.x - m.px, her.z - m.pz) - m.dir * 1.45;
      }
      const u = smooth(4.8, 6.1, t);
      m.H.set(lerp(m.hx, m.px, u), lerp(m.h0, m.alt, u), lerp(m.hz, m.pz, u)); pose(m.phi0, u * Math.PI / 2, u);
      for (const p of panes) if (p.region === 1 && p.owner === m) p.glow = Math.max(p.glow, 0.8);
    } else if (t < 7.5) {
      // the sweep
      if (!m.swung) { m.swung = true; wyrmSound('swing', m.mid.x, m.mid.z, 1, { dur: 1.4 }); m.phi = m.phi0; }
      const prev = m.phi; m.phi = m.phi0 + m.dir * 2.9 * smooth(6.1, 7.5, t);
      m.H.set(m.px, m.alt, m.pz); pose(m.phi, Math.PI / 2, 1);
      if (!m.hit) {
        const rx = her.x - m.H.x, rz = her.z - m.H.z, r = Math.hypot(rx, rz), b = Math.atan2(rx, rz);
        const a0 = wrapPi(b - prev) * m.dir, a1 = wrapPi(b - m.phi) * m.dir;
        if (Math.abs(her.y - m.alt) < 6 && r > 5 && r < LEN + 3 && a0 >= -0.02 && a1 <= 0.02) {
          m.hit = true; dragonKnock(Math.cos(m.phi) * m.dir, 0.3, -Math.sin(m.phi) * m.dir, 1.0, 'sword');
        }
      }
    } else if (t < 8.6) {
      // carried round, slowing, rising
      const u = smooth(7.5, 8.6, t);
      m.phi = m.phi0 + m.dir * (2.9 + 0.45 * u); m.H.set(lerp(m.px, m.mid.x, u), m.alt + 10 * u, lerp(m.pz, m.mid.z, u)); pose(m.phi, Math.PI / 2 - 0.7 * u, 1 - u);
      m.ground = landHeight(m.mid.x, m.mid.z);
    } else if (t < 9.6) {
      // it turns point-down over the body and falls
      const u = smooth(8.6, 9.2, t), fall = Math.pow(clamp01((t - 9.2) / 0.4), 2);
      pose(m.phi, lerp(Math.PI / 2 - 0.7, Math.PI, u), 0);
      const top = Math.max(m.alt + 10, m.ground + LEN + 25);
      m.H.set(m.mid.x, lerp(lerp(m.alt + 10, top, u), m.ground + LEN - 12, fall), m.mid.z);
    } else {
      // into the moor, and it breaks
      for (const p of panes) if (p.owner === m) {
        const dx = p.c.x - m.mid.x, dz = p.c.z - m.mid.z, d = Math.hypot(dx, dz) || 1, v = 6 + Math.random() * 14;
        paneFree(p, dx / d * v, 4 + Math.random() * 10, dz / d * v, 3 + Math.random() * 6, 1.2 + Math.random() * 1.6); p.glow = 1;
      }
      wyrmSound('thunk', m.mid.x, m.mid.z, 1); wyrmSound('crash', m.mid.x, m.mid.z, 1); wyrmSound('rain', m.mid.x, m.mid.z, 0.7, { dur: 2, delay: 0.3 });
      return true;
    }
    return false;
  };
  return m;
}

const WYRM_MOVES = { lances: moveLances, wheels: moveWheels, dragonflies: moveDragonflies, cage: moveCage, bird: moveBird, sword: moveSword };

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
// 58 world — the shape of the land, in one place.
//
// The stock game was a 210 m disc of low moor. The world is now five times as
// far across: the same moor at its heart (unchanged, so the stones stand where
// they stood), rolling ground and crags beyond it, a long lake lying toward
// the moon, and a rim of foothills rising to mountains where the map ends.
//
// The land is one function, landHeight(x, z), written twice with the same
// numbers:
//   • in JavaScript — what she, the camera, the crawlers and the dragon stand
//     on and collide with
//   • in GLSL — run once at start-up on the graphics card to bake two maps
//     (near: the whole flyable world; far: the mountains around it), each
//     holding height, grass cover and the ground's normal. Everything drawn —
//     terrain, water, grass — reads those maps, so they agree with each other
//     to the texel and with the JavaScript to a few centimetres.
// The noise is integer-hashed, so the two versions match bit for bit apart
// from float rounding (window.__violet.up.worldCheck() measures it).
// There is one water level: wherever the land dips below it there is water.
// ============================================================================

const WORLD = {
  R: 1050,                         // how far she can fly from the home stone
  half: 1280, far: 7168,           // half-widths of the near and the far map, metres
  water: -1.7,
  lake: { x: -190, z: -610, a: 420, b: 250, rot: 0.42 },
  isles: [[-250, -655, 46, 6.5], [-95, -565, 23, 3.4], [-330, -530, 15, 2.1]],       // x, z, reach, height above the water
  snow: { x: 330, z: 640, r: 250 },                                                  // the high basin where the storm sits
  nearRT: null, farRT: null,
};

// ---- the stock game's own value noise (cubic fade, same integer hash), needed for its fine relief
function stockNoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), u), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v);
}
function stockFbm(x, y, oct) { let n = 0, i = 0.5, r = 1, a = 0; for (let o = 0; o < oct; o++) { n += i * stockNoise(x * r, y * r); a += i; r *= 2.03; i *= 0.5; } return n / a; }

// The land. Keep this and WORLD_GLSL's landHeight identical, line for line.
function landHeight(x, z) {
  const W = WORLD, wl = W.water, r = Math.hypot(x, z);
  let h = CTX.heightAt(x, z);
  // rolling ground and crags: none at home, growing outward; an open valley runs from the stones to the lake
  const out = smooth(170, 520, r);
  if (out > 0) {
    const ll = Math.hypot(W.lake.x, W.lake.z), lx = W.lake.x / ll, lz = W.lake.z / ll;
    const valley = smooth(160, 45, Math.abs(x * lz - z * lx)) * smooth(-40, 80, x * lx + z * lz);
    let hill = fbm2(x / 310 + 5.3, z / 310 + 1.7, 4, 57) - 0.45;
    if (hill < 0) hill *= 0.25;                      // swells, not hollows: the low ground stays just above the water
    const crag = ridged2(x / 520 + 11.3, z / 520 + 5.7, 4, 131);
    h += out * (1 - 0.85 * valley) * (2.2 + 46 * hill + 34 * Math.pow(crag, 2.2) * smooth(300, 800, r));
  }
  // the rim: foothills from 780 m, mountains beyond the edge of the map
  const m = smooth(780, 1900, r);
  if (m > 0) {
    const th = Math.atan2(x, z);
    const amp = 170 + 260 * fbm2(Math.cos(th) * 1.7 + 4.1, Math.sin(th) * 1.7 + 2.3, 3, 77);
    const ridge = ridged2(x / 1500 + 3.1, z / 1500 + 7.7, 5, 211);
    h += m * (amp * Math.pow(ridge, 1.5) + 45) + 0.035 * Math.max(r - 1100, 0);
  }
  // the pass and the high basin: a floor that climbs between two shoulders to a bowl under the mountains
  {
    const sd = Math.hypot(W.snow.x, W.snow.z), ax = W.snow.x / sd, az = W.snow.z / sd, along = x * ax + z * az, across = Math.abs(x * az - z * ax);
    const dsn = Math.hypot(x - W.snow.x, z - W.snow.z), Rb = W.snow.r;
    if (along > 200 && (across < 300 || dsn < Rb * 1.8)) {
      const floorH = 3 + 39 * smooth(250, 600, along) + 4 * (fbm2(x / 55 + 7.3, z / 55 + 1.9, 3, 151) - 0.5);
      const inPass = smooth(90, 32, across) * smooth(240, 330, along) * (1 - smooth(560, 640, along));
      const inBasin = smooth(Rb * 1.05, Rb * 0.7, dsn);
      h = lerp(h, floorH, Math.max(inPass, inBasin));
      const rough = fbm2(x / 90 + 2.7, z / 90 + 8.8, 3, 157);
      const shoulder = smooth(45, 115, across) * smooth(250, 150, across) * smooth(250, 340, along) * (1 - smooth(520, 620, along));
      const gx = (x - W.snow.x) / Math.max(dsn, 1), gz = (z - W.snow.z) / Math.max(dsn, 1);
      const rim = smooth(Rb * 0.8, Rb * 1.08, dsn) * smooth(Rb * 1.75, Rb * 1.25, dsn) * (1 - smooth(0.80, 0.93, -(gx * ax + gz * az)));
      h += shoulder * (14 + 26 * smooth(250, 600, along)) * (0.6 + 0.8 * rough) + rim * (26 + 34 * rough);
    }
  }
  // the lake: an uneven oval basin, shelving at its margin and deep in the middle, with three islets
  const cs = Math.cos(W.lake.rot), sn = Math.sin(W.lake.rot), ex0 = x - W.lake.x, ez0 = z - W.lake.z;
  const ex = (ex0 * cs + ez0 * sn) / W.lake.a, ez = (-ex0 * sn + ez0 * cs) / W.lake.b, d0 = Math.hypot(ex, ez);
  if (d0 < 1.8) {
    const d = d0 + 0.20 * (fbm2(x / 170 + 2.1, z / 170 + 9.4, 3, 91) - 0.5) + 0.05 * (vnoise2(x / 37, z / 37, 97) - 0.5);
    const u = d - 1, k = smooth(0.42, 0.06, u);
    if (k > 0) {
      const detail = 0.5 * (stockFbm(x * 0.045 + 8, z * 0.045, 3) - 0.5);
      const prof = u < 0 ? -(0.75 * smooth(0, -0.10, u) + 8.2 * Math.pow(smooth(-0.07, -0.6, u), 1.2)) : 13 * Math.pow(u, 1.25);
      let hl = wl + prof + detail * (0.35 + 0.65 * smooth(-0.02, 0.2, u));
      for (const [ix, iz, ir, ih] of W.isles) {
        const di = Math.hypot(x - ix, z - iz) * (1 + 0.3 * (vnoise2(x / 19 + 3.3, z / 19 + 7.1, 173) - 0.5));
        if (di < ir * 1.3) hl = lerp(hl, wl + 0.3 + ih * Math.pow(smooth(ir * 0.78, ir * 0.12, di), 1.4) + detail * 1.2, smooth(ir * 1.3, ir * 0.66, di));
      }
      h = lerp(h, hl, k);
    }
  }
  // the pools of the home moor get a real bed
  if (h < wl) h = wl - (wl - h) * lerp(1, 2.4, 1 - smooth(230, 330, r));
  return h;
}

// How deep in the storm a place is: 0 on the moor, rising up the pass, 1 in the basin.
function snowAt(x, z) {
  const W = WORLD, sd = Math.hypot(W.snow.x, W.snow.z), ax = W.snow.x / sd, az = W.snow.z / sd, along = x * ax + z * az, across = Math.abs(x * az - z * ax);
  const dx = x - W.snow.x, dz = z - W.snow.z, dsn = Math.hypot(dx, dz), R = W.snow.r;
  const wide = 1 - smooth(0.55, 0.9, -(dx * ax + dz * az) / Math.max(dsn, 1));          // everywhere but the side that opens on the pass
  return Math.max(smooth(330, 520, along) * smooth(150, 70, across) * (1 - smooth(600, 700, along)), smooth(R * (1.3 + 0.6 * wide), R * (0.85 + 0.5 * wide), dsn));
}
// the same in GLSL; sm is a smoothstep that also takes its edges high-to-low
const snowBody = (sm, C, D, R) => `
    float along = dot(p, ${D}), across = abs(p.x * ${D}.y - p.y * ${D}.x);
    vec2 sd = p - ${C}; float dsn = length(sd);
    float wide = 1.0 - ${sm}(0.55, 0.9, -dot(sd, ${D}) / max(dsn, 1.0));
    return max(${sm}(330.0, 520.0, along) * ${sm}(150.0, 70.0, across) * (1.0 - ${sm}(600.0, 700.0, along)), ${sm}(${R} * (1.3 + 0.6 * wide), ${R} * (0.85 + 0.5 * wide), dsn));`;

const WORLD_GLSL = /* glsl */ `
  const float W_WATER = ${WORLD.water.toFixed(3)};
  const vec2 LAKE_C = vec2(${WORLD.lake.x.toFixed(1)}, ${WORLD.lake.z.toFixed(1)});
  const vec2 LAKE_DIR = vec2(${(WORLD.lake.x / Math.hypot(WORLD.lake.x, WORLD.lake.z)).toFixed(8)}, ${(WORLD.lake.z / Math.hypot(WORLD.lake.x, WORLD.lake.z)).toFixed(8)});
  const vec2 LAKE_CS = vec2(${Math.cos(WORLD.lake.rot).toFixed(8)}, ${Math.sin(WORLD.lake.rot).toFixed(8)});
  const vec2 LAKE_AB = vec2(${WORLD.lake.a.toFixed(1)}, ${WORLD.lake.b.toFixed(1)});
  const vec2 SNOW_C = vec2(${WORLD.snow.x.toFixed(1)}, ${WORLD.snow.z.toFixed(1)});
  const vec2 SNOW_DIR = vec2(${(WORLD.snow.x / Math.hypot(WORLD.snow.x, WORLD.snow.z)).toFixed(8)}, ${(WORLD.snow.z / Math.hypot(WORLD.snow.x, WORLD.snow.z)).toFixed(8)});
  const float SNOW_R = ${WORLD.snow.r.toFixed(1)};
  float lhash(int x, int y, int seed) {
    uint h = uint(x) * 374761393u + uint(y) * 668265263u + uint(seed) * 1442695041u;
    h = (h ^ (h >> 13u)) * 1274126177u;
    h ^= h >> 16u;
    return float(h) / 4294967296.0;
  }
  float lsm(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
  float lvn(vec2 p, int seed) {
    vec2 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    int x = int(i.x), y = int(i.y);
    return mix(mix(lhash(x, y, seed), lhash(x + 1, y, seed), u.x), mix(lhash(x, y + 1, seed), lhash(x + 1, y + 1, seed), u.x), u.y);
  }
  float lvc(vec2 p) {
    vec2 i = floor(p), f = p - i, u = f * f * (3.0 - 2.0 * f);
    int x = int(i.x), y = int(i.y);
    return mix(mix(lhash(x, y, 0), lhash(x + 1, y, 0), u.x), mix(lhash(x, y + 1, 0), lhash(x + 1, y + 1, 0), u.x), u.y);
  }
  float lfbm(vec2 p, int oct, int seed) { float s = 0.0, a = 0.5, n = 0.0, f = 1.0; for (int i = 0; i < oct; i++) { s += a * lvn(p * f, seed + i * 17); n += a; a *= 0.5; f *= 2.0; } return s / n; }
  float lridged(vec2 p, int oct, int seed) { float s = 0.0, a = 0.5, n = 0.0, f = 1.0; for (int i = 0; i < oct; i++) { float v = 1.0 - abs(lvn(p * f, seed + i * 31) * 2.0 - 1.0); s += a * v * v; n += a; a *= 0.5; f *= 2.0; } return s / n; }
  float lstock(vec2 p, int oct) { float n = 0.0, i = 0.5, r = 1.0, a = 0.0; for (int o = 0; o < oct; o++) { n += i * lvc(p * r); a += i; r *= 2.03; i *= 0.5; } return n / a; }
  float stockHeight(vec2 p) { return (lstock(vec2(p.x * 0.012 + 2.2, p.y * 0.012 - 0.7), 4) - 0.42) * 5.5 + (lstock(vec2(p.x * 0.045 + 8.0, p.y * 0.045), 3) - 0.5) * 1.15; }
  float landHeight(vec2 p) {
    float r = length(p);
    float h = stockHeight(p);
    float outw = lsm(170.0, 520.0, r);
    if (outw > 0.0) {
      float valley = lsm(160.0, 45.0, abs(p.x * LAKE_DIR.y - p.y * LAKE_DIR.x)) * lsm(-40.0, 80.0, dot(p, LAKE_DIR));
      float hill = lfbm(p / 310.0 + vec2(5.3, 1.7), 4, 57) - 0.45;
      if (hill < 0.0) hill *= 0.25;
      float crag = lridged(p / 520.0 + vec2(11.3, 5.7), 4, 131);
      h += outw * (1.0 - 0.85 * valley) * (2.2 + 46.0 * hill + 34.0 * pow(crag, 2.2) * lsm(300.0, 800.0, r));
    }
    float m = lsm(780.0, 1900.0, r);
    if (m > 0.0) {
      float th = atan(p.x, p.y);
      float amp = 170.0 + 260.0 * lfbm(vec2(cos(th), sin(th)) * 1.7 + vec2(4.1, 2.3), 3, 77);
      float ridge = lridged(p / 1500.0 + vec2(3.1, 7.7), 5, 211);
      h += m * (amp * pow(ridge, 1.5) + 45.0) + 0.035 * max(r - 1100.0, 0.0);
    }
    {
      float along = dot(p, SNOW_DIR), across = abs(p.x * SNOW_DIR.y - p.y * SNOW_DIR.x), dsn = distance(p, SNOW_C);
      if (along > 200.0 && (across < 300.0 || dsn < SNOW_R * 1.8)) {
        float floorH = 3.0 + 39.0 * lsm(250.0, 600.0, along) + 4.0 * (lfbm(p / 55.0 + vec2(7.3, 1.9), 3, 151) - 0.5);
        float inPass = lsm(90.0, 32.0, across) * lsm(240.0, 330.0, along) * (1.0 - lsm(560.0, 640.0, along));
        float inBasin = lsm(SNOW_R * 1.05, SNOW_R * 0.7, dsn);
        h = mix(h, floorH, max(inPass, inBasin));
        float rough = lfbm(p / 90.0 + vec2(2.7, 8.8), 3, 157);
        float shoulder = lsm(45.0, 115.0, across) * lsm(250.0, 150.0, across) * lsm(250.0, 340.0, along) * (1.0 - lsm(520.0, 620.0, along));
        vec2 gd = (p - SNOW_C) / max(dsn, 1.0);
        float rim = lsm(SNOW_R * 0.8, SNOW_R * 1.08, dsn) * lsm(SNOW_R * 1.75, SNOW_R * 1.25, dsn) * (1.0 - lsm(0.80, 0.93, -dot(gd, SNOW_DIR)));
        h += shoulder * (14.0 + 26.0 * lsm(250.0, 600.0, along)) * (0.6 + 0.8 * rough) + rim * (26.0 + 34.0 * rough);
      }
    }
    vec2 e0 = p - LAKE_C;
    vec2 e = vec2(e0.x * LAKE_CS.x + e0.y * LAKE_CS.y, -e0.x * LAKE_CS.y + e0.y * LAKE_CS.x) / LAKE_AB;
    float d0 = length(e);
    if (d0 < 1.8) {
      float d = d0 + 0.20 * (lfbm(p / 170.0 + vec2(2.1, 9.4), 3, 91) - 0.5) + 0.05 * (lvn(p / 37.0, 97) - 0.5);
      float u = d - 1.0, k = lsm(0.42, 0.06, u);
      if (k > 0.0) {
        float detail = 0.5 * (lstock(vec2(p.x * 0.045 + 8.0, p.y * 0.045), 3) - 0.5);
        float prof = u < 0.0 ? -(0.75 * lsm(0.0, -0.10, u) + 8.2 * pow(lsm(-0.07, -0.6, u), 1.2)) : 13.0 * pow(u, 1.25);
        float hl = W_WATER + prof + detail * (0.35 + 0.65 * lsm(-0.02, 0.2, u));
        float isleWarp = 1.0 + 0.3 * (lvn(p / 19.0 + vec2(3.3, 7.1), 173) - 0.5);
${WORLD.isles.map(([ix, iz, ir, ih]) => `        { float di = distance(p, vec2(${ix.toFixed(1)}, ${iz.toFixed(1)})) * isleWarp; if (di < ${(ir * 1.3).toFixed(2)}) hl = mix(hl, W_WATER + 0.3 + ${ih.toFixed(2)} * pow(lsm(${(ir * 0.78).toFixed(2)}, ${(ir * 0.12).toFixed(2)}, di), 1.4) + detail * 1.2, lsm(${(ir * 1.3).toFixed(2)}, ${(ir * 0.66).toFixed(2)}, di)); }`).join('\n')}
        h = mix(h, hl, k);
      }
    }
    if (h < W_WATER) h = W_WATER - (W_WATER - h) * mix(1.0, 2.4, 1.0 - lsm(230.0, 330.0, r));
    return h;
  }
  float snowAt(vec2 p) {${snowBody('lsm', 'SNOW_C', 'SNOW_DIR', 'SNOW_R')}
  }`;

// the storm's reach, for shaders that do not carry the whole land function
const SNOW_GLSL = /* glsl */ `
  const vec2 SNOWF_C = vec2(${WORLD.snow.x.toFixed(1)}, ${WORLD.snow.z.toFixed(1)});
  const vec2 SNOWF_D = vec2(${(WORLD.snow.x / Math.hypot(WORLD.snow.x, WORLD.snow.z)).toFixed(8)}, ${(WORLD.snow.z / Math.hypot(WORLD.snow.x, WORLD.snow.z)).toFixed(8)});
  const float SNOWF_R = ${WORLD.snow.r.toFixed(1)};
  float snowSm(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
  float snowAt(vec2 p) {${snowBody('snowSm', 'SNOWF_C', 'SNOWF_D', 'SNOWF_R')}
  }`;

// what every shader that needs the land includes: the two maps, and how to read them
const WORLD_TAP_GLSL = /* glsl */ `
  uniform sampler2D uWorld; uniform sampler2D uWorldFar; uniform vec2 uWorldHalf;
  // rgba = height, grass cover, normal.x, normal.z
  vec4 worldTap(vec2 p) {
    vec4 a = texture2D(uWorld, p / (2.0 * uWorldHalf.x) + 0.5);
    vec4 b = texture2D(uWorldFar, p / (2.0 * uWorldHalf.y) + 0.5);
    return mix(a, b, smoothstep(uWorldHalf.x - 170.0, uWorldHalf.x - 30.0, max(abs(p.x), abs(p.y))));
  }
  vec3 worldNormal(vec4 t) { return vec3(t.b, sqrt(max(1.0 - t.b * t.b - t.a * t.a, 0.0)), t.a); }`;

// Bake the two maps on the graphics card. Runs once, at start-up, in a few milliseconds on real hardware.
function bakeWorld() {
  const r = G.renderer, N = UP.tier.worldMap || 1024, HALF = 1016;
  const make = (n) => {
    const rt = new T.WebGLRenderTarget(n, n, { type: HALF, depthBuffer: false });
    rt.texture.minFilter = 1006; rt.texture.magFilter = 1006; rt.texture.wrapS = rt.texture.wrapT = 1001; rt.texture.generateMipmaps = false;
    return rt;
  };
  const stones = []; for (let i = 0; i < 32; i++) { const s = LAND.stones[i]; stones.push(s ? new T.Vector3(s.x, s.z, s.radius) : new T.Vector3(0, 0, -1)); }
  const mat = new T.ShaderMaterial({
    uniforms: { uHalf: { value: 1 }, uStep: { value: 1 }, uStones: { value: stones } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      ${WORLD_GLSL}
      uniform float uHalf; uniform float uStep; uniform vec3 uStones[32];
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv * 2.0 - 1.0) * uHalf;
        float h = landHeight(p), hx = landHeight(p + vec2(uStep, 0.0)), hz = landHeight(p + vec2(0.0, uStep));
        vec3 n = normalize(vec3(h - hx, uStep, h - hz));
        // where grass grows: patchy, thinning on dry knolls and high ground, none in the water or against a stone
        float c = lsm(0.30, 0.52, lfbm(p * 0.045 + vec2(9.1, 2.7), 3, 23)) * (0.55 + 0.45 * lsm(0.25, 0.6, lfbm(p * 0.011, 2, 5)));
        c *= lsm(W_WATER + 0.03, W_WATER + 0.22, h) * (1.0 - 0.85 * lsm(24.0, 60.0, h)) * (1.0 - lsm(0.25, 0.7, snowAt(p)));
        for (int i = 0; i < 32; i++) { vec3 s = uStones[i]; if (s.z > 0.0) c *= lsm(s.z + 0.05, s.z + 0.6, distance(p, s.xy)); }
        gl_FragColor = vec4(h, c, n.x, n.z);
      }`,
  });
  const quad = new T.FullScreenQuad(mat), keep = r.getRenderTarget();
  WORLD.nearRT = make(N); WORLD.farRT = make(512);
  for (const [rt, half] of [[WORLD.nearRT, WORLD.half], [WORLD.farRT, WORLD.far]]) {
    mat.uniforms.uHalf.value = half; mat.uniforms.uStep.value = Math.max(0.6, half / rt.width);       // half a texel
    r.setRenderTarget(rt); quad.render(r);
  }
  r.setRenderTarget(keep);
  mat.dispose();
}

// How closely the baked map agrees with landHeight(), in metres, around a few places.
function worldCheck() {
  const rt = WORLD.nearRT, n = rt.width, cell = (2 * WORLD.half) / n, K = 24, buf = new Uint16Array(K * K * 4), out = [];
  for (const [cx, cz] of [[0, 0], [60, -40], [WORLD.lake.x, WORLD.lake.z], [-250, -655], [-380, -330], [400, 300], [-600, 200], [330, 640], [900, -300], [-700, -700]]) {
    const i0 = clamp(Math.floor((cx + WORLD.half) / cell) - K / 2, 0, n - K), j0 = clamp(Math.floor((cz + WORLD.half) / cell) - K / 2, 0, n - K);
    G.renderer.readRenderTargetPixels(rt, i0, j0, K, K, buf);
    let worst = 0, mean = 0, lo = 1e9, hi = -1e9;
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) {
      const hg = T.DataUtils.fromHalfFloat(buf[(j * K + i) * 4]), hj = landHeight(-WORLD.half + (i0 + i + 0.5) * cell, -WORLD.half + (j0 + j + 0.5) * cell), e = Math.abs(hg - hj);
      worst = Math.max(worst, e); mean += e / (K * K); lo = Math.min(lo, hj); hi = Math.max(hi, hj);
    }
    out.push({ at: [cx, cz], heights: [+lo.toFixed(1), +hi.toFixed(1)], worst: +worst.toFixed(3), mean: +mean.toFixed(4) });
  }
  return out;
}

// ============================================================================
// 60 land — the moor, drawn.
//
// Stock: one 500 m plane at 4 m per quad with a flat grey material, nine
// truncated cones for stones, nothing beyond the fog. Here, on the land that
// 58 world defines:
//   • terrain as rings of mesh that follow the camera: 2 m quads underfoot,
//     doubling ring by ring out to the mountains. Each ring sits on a lattice
//     fixed in the world and melts into the next coarser one at its edge, so
//     nothing swims or pops as she flies; height, grass cover and the shading
//     normal all come from the baked maps, so the light does not change with
//     the mesh
//   • water wherever the land is below the one water level: the tarn in the
//     hollow the stones stand in, and the lake — mirroring sky and moon
//   • the nine stones rebuilt as weathered menhirs (same places, same perch
//     heights), a few more around the water, and scattered boulders
//   • moor grass around the camera, moving in the wind and flattened by her wingbeats
// ============================================================================

const LAND = {
  waterLevel: -1e9,          // set in setupLand; the flight floor and camera read it
  groundUnder: 0,            // terrain height under the bird (for sound and grass wash)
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
  beacon: 0.4,               // how bright the light over the first stone is from far off (0 = none)
};

// how much a place belongs to the lake: 1 at and inside its shoreline, 0 from about 150 m back
const LAKE_GLSL = /* glsl */ `
  float lakeNear(vec2 p) {
    vec2 e0 = p - vec2(${WORLD.lake.x.toFixed(1)}, ${WORLD.lake.z.toFixed(1)});
    vec2 e = vec2(e0.x * ${Math.cos(WORLD.lake.rot).toFixed(6)} + e0.y * ${Math.sin(WORLD.lake.rot).toFixed(6)}, -e0.x * ${Math.sin(WORLD.lake.rot).toFixed(6)} + e0.y * ${Math.cos(WORLD.lake.rot).toFixed(6)}) / vec2(${WORLD.lake.a.toFixed(1)}, ${WORLD.lake.b.toFixed(1)});
    return 1.0 - smoothstep(1.08, 1.5, length(e));
  }`;

function setupLand() {
  const g = G, scene = g.scene, tier = UP.tier;
  LAND.waterLevel = WORLD.water;
  LAND.washPos = new T.Vector3();

  // ---- take the stock ground and stones out
  const stockStones = [];
  for (const o of scene.children.slice()) {
    if (!o.isMesh || !o.geometry) continue;
    if (o.geometry.type === 'PlaneGeometry' && o.material && o.material.vertexColors) { scene.remove(o); o.geometry.dispose(); }
    else if (o.geometry.type === 'CylinderGeometry') { stockStones.push(o); scene.remove(o); }
  }

  stage('land.stones.plan', () => planStones(stockStones));
  stage('land.world', bakeWorld);
  LAND.uniforms = {
    uWorld: { value: WORLD.nearRT.texture }, uWorldFar: { value: WORLD.farRT.texture }, uWorldHalf: { value: new T.Vector2(WORLD.half, WORLD.far) },
    uWaterLevel: { value: LAND.waterLevel }, uCamXZ: { value: new T.Vector2() },
    uDetail: { value: null }, uWind: { value: new T.Vector2(LP.windDir[0], LP.windDir[1]) },
    uBird: { value: new T.Vector3() }, uWash: { value: 0 },
  };
  stage('land.detail', () => { LAND.uniforms.uDetail.value = makeDetailTexture(256); });
  stage('land.terrain', buildTerrain);
  stage('land.stones', buildStones);
  stage('land.rocks', buildRocks);
  stage('land.beacon', buildBeacon);
  if (tier.water) stage('land.water', buildWater);
  if (tier.grass > 0) stage('land.grass', () => buildGrass(false));
  if (tier.reeds > 0) stage('land.reeds', () => buildGrass(true));
  for (const s of stockStones) { if (s.geometry) s.geometry.dispose(); }

  // What she flies over and cannot fly through: the land (the stock floor was the old moor alone), the water,
  // the perches and the stones.
  g.world.height = function (x, z) {
    let h = Math.max(landHeight(x, z) + 1.05, LAND.waterLevel + 1.0);
    for (const p of this.perches) if (Math.hypot(x - p.x, z - p.z) < 1.25) h = Math.max(h, p.surface + 0.85);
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
  LAND.groundUnder = Math.max(landHeight(f.position.x, f.position.z), LAND.waterLevel);
  u.uCamXZ.value.set(G.camera.position.x, G.camera.position.z);
  LAND.wash = damp(LAND.wash, 0, 3.2, dt);
  if (LAND.beacon) {
    const b = LAND.beacon, d = Math.hypot(G.camera.position.x - b.mesh.position.x, G.camera.position.z - b.mesh.position.z), glow = smooth(190, 400, d);
    b.mesh.visible = glow > 0.01 && !UP.graphicsFallback;
    if (b.mesh.visible) { const r = Math.max(0.45, d * 0.003); b.uniforms.uGlow.value = glow * LP.beacon; b.mesh.scale.set(r, 55 + d * 0.06, r); }     // wider with distance, so it never thins to nothing
  }
  u.uWash.value = LAND.wash; u.uBird.value.copy(LAND.washPos);
  if (LAND.grass) {
    // keep the grass patch under what the camera is looking at
    const cam = G.camera, R = LAND.grass.radius;
    cam.getWorldDirection(_landV);
    const k = Math.hypot(_landV.x, _landV.z) || 1;
    LAND.grass.uniforms.uCenter.value.set(cam.position.x + (_landV.x / k) * R * 0.62, cam.position.z + (_landV.z / k) * R * 0.62);
    if (LAND.reeds) {
      // the reeds only matter by the lake: nothing to draw elsewhere
      const lk = WORLD.lake, Rr = LAND.reeds.radius, ex0 = cam.position.x - lk.x, ez0 = cam.position.z - lk.z, cs = Math.cos(lk.rot), sn = Math.sin(lk.rot);
      const nearLake = Math.hypot((ex0 * cs + ez0 * sn) / (lk.a * 1.1 + 1.7 * Rr + 40), (-ex0 * sn + ez0 * cs) / (lk.b * 1.1 + 1.7 * Rr + 40)) < 1;      // inside the lake's oval, with room for the patch and the uneven shore
      LAND.reeds.mesh.visible = nearLake && !UP.graphicsFallback;
      if (nearLake) LAND.reeds.uniforms.uCenter.value.set(cam.position.x + (_landV.x / k) * Rr * 0.62, cam.position.z + (_landV.z / k) * Rr * 0.62);
    }
  }
  if (LAND.water) {
    const wu = LAND.water.uniforms, now = UP.clock;
    for (let i = 0; i < 4; i++) { const r = LAND.rings[i]; if (r) wu.uRings.value[i].set(r.x, r.z, now - r.t, r.s); else wu.uRings.value[i].set(0, 0, 99, 0); }
  }
}
let _landV = null;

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
  // Rings of M × M quads; ring k has quads of 2 m · 2^k and a hole in its middle where ring k−1 lies.
  // A vertex holds only its lattice numbers (i, j) and its ring's spacing factor; the shader places it.
  const tier = UP.tier, M = tier.terrainM || 64, s0 = 2, half = M / 2, H = M / 4 - 2;
  let levels = 1; while (half * s0 * Math.pow(2, levels - 1) < WORLD.far + 400) levels++;
  const pos = [], idx = [];
  for (let k = 0; k < levels; k++) {
    const base = pos.length / 3, sp = Math.pow(2, k), at = (i, j) => base + (j + half) * (M + 1) + (i + half);
    for (let j = -half; j <= half; j++) for (let i = -half; i <= half; i++) pos.push(i, sp, j);
    for (let j = -half; j < half; j++) for (let i = -half; i < half; i++) {
      if (k > 0 && i >= -H && i < H && j >= -H && j < H) continue;
      const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1);
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
  geo.setIndex(new T.BufferAttribute(new Uint32Array(idx), 1));
  // Toward its outer edge a ring's odd lattice points slide onto the even ones, which makes it the
  // next ring's lattice exactly; that must be complete where the next ring's hole can begin.
  const mEnd = 1 - 12.5 / M, grid = new T.Vector4(s0, half, mEnd - 0.26, mEnd);

  const mat = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.95, metalness: 0.0 });
  mat.specularIntensity = 0.22;                     // a sward glints a little against the moon; it is not a mirror
  mat.envMapIntensity = 1.0;
  const U = LAND.uniforms;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uNoise: SKY.uniforms ? SKY.uniforms.uNoise : { value: null }, uDetail: U.uDetail, uWorld: U.uWorld, uWorldFar: U.uWorldFar, uWorldHalf: U.uWorldHalf, uWaterLevel: U.uWaterLevel, uCamXZ: U.uCamXZ, uGrid: { value: grid } });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWPos; uniform vec2 uCamXZ; uniform vec4 uGrid;\n${WORLD_TAP_GLSL}`)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
      .replace('#include <begin_vertex>', /* glsl */ `
        float cS = uGrid.x * position.y;                                      // this ring's quad size
        vec2 cO = floor(uCamXZ / (2.0 * cS) + 0.5) * (2.0 * cS);              // the ring's centre, on its own lattice
        vec2 cP = cO + position.xz * cS;
        float cD = max(abs(cP.x - uCamXZ.x), abs(cP.y - uCamXZ.y)) / (uGrid.y * cS);
        cP -= fract(position.xz * 0.5) * 2.0 * cS * smoothstep(uGrid.z, uGrid.w, cD);
        vec3 transformed = vec3(cP.x, worldTap(cP).r, cP.y);
        vWPos = transformed;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos;
        uniform sampler2D uNoise; uniform sampler2D uDetail; uniform float uWaterLevel;
        ${WORLD_TAP_GLSL}
        ${SNOW_GLSL}
        ${LAKE_GLSL}
        float landWet; float landDist; vec3 landN; float landSnow;`)
      .replace('#include <map_fragment>', /* glsl */ `
        vec2 wp = vWPos.xz;
        landDist = length(vViewPosition);
        float n1 = texture2D(uNoise, wp * 0.0037).r;
        float n2 = texture2D(uNoise, wp * 0.019).g;
        float n3 = texture2D(uNoise, wp * 0.083).r;
        vec4 det = texture2D(uDetail, wp * 0.42);
        vec4 det2 = texture2D(uDetail, wp * 0.061);
        vec4 wt = worldTap(wp);
        landN = worldNormal(wt);
        float slope = clamp(1.0 - landN.y, 0.0, 1.0);
        float cover = wt.g;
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
        // by the lake the sward is lusher, and open banks are shingle
        float byLake = lakeNear(wp), above = vWPos.y - uWaterLevel;
        alb = mix(alb, alb * vec3(0.78, 1.06, 0.80), byLake * (1.0 - bare));
        float shingle = smoothstep(0.50, 0.64, texture2D(uNoise, wp * 0.013 + 0.61).r) * smoothstep(1.4, 0.3, above) * smoothstep(-0.25, 0.05, above) * byLake;
        alb = mix(alb, vec3(0.105, 0.100, 0.095) * (0.5 + 1.0 * det.a), shingle);
        landWet = smoothstep(uWaterLevel + 0.38, uWaterLevel + 0.04, vWPos.y);
        alb *= mix(1.0, 0.42, landWet);
        // the storm's ground: frost creeping in over the grass up the pass, then snow
        vec2 wr = vec2(wp.x * 0.7986 - wp.y * 0.6018, wp.x * 0.6018 + wp.y * 0.7986);                // a second lattice, turned, so the two never line up
        float rime = 0.5 * texture2D(uNoise, wp * 0.137).b + 0.5 * texture2D(uNoise, wr * 0.083).g;
        landSnow = smoothstep(0.22, 0.72, snowAt(wp) + (n2 - 0.5) * 0.45 + (rime - 0.45) * 0.55);
        alb = mix(alb, vec3(0.43, 0.47, 0.56) * (0.88 + 0.24 * det2.b), landSnow);
        diffuseColor.rgb = alb;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(mix(0.95, 0.3, landWet), 0.6, landSnow);')
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
        {
          normal = normalize(mat3(viewMatrix) * landN);           // the ground's own normal, from the map: the same at any mesh density
          float fade = 1.0 - smoothstep(30.0, 150.0, landDist);
          vec2 d1 = (texture2D(uDetail, vWPos.xz * 0.42).rg - 0.5) * 1.5 * fade;
          vec2 d2 = (texture2D(uDetail, vWPos.xz * 0.061).rg - 0.5) * 1.1 * (1.0 - smoothstep(150.0, 600.0, landDist));
          vec2 d3 = (texture2D(uDetail, vWPos.xz * 0.0071).rg - 0.5) * 0.6;
          vec2 dd = (d1 + d2 + d3) * (1.0 - 0.75 * landWet) * (1.0 - 0.8 * landSnow);
          normal = normalize(normal + mat3(viewMatrix) * vec3(dd.x, 0.0, dd.y));
        }`);
  };
  mat.customProgramCacheKey = () => 'violet-terrain-4';
  const mesh = new T.Mesh(geo, mat);
  mesh.receiveShadow = true; mesh.castShadow = false; mesh.name = 'violet-terrain'; mesh.frustumCulled = false;
  G.scene.add(mesh);
  LAND.terrain = mesh;
  LAND.terrainInfo = { rings: levels, quadsAcross: M, verts: pos.length / 3, tris: idx.length / 3 };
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
  // further afield: [x, z, height, girth, lean, perch heading or null]
  const sd = Math.hypot(WORLD.snow.x, WORLD.snow.z), ax = WORLD.snow.x / sd, az = WORLD.snow.z / sd, far = [];
  far.push([WORLD.isles[0][0] + 3, WORLD.isles[0][1] - 2, 2.5, 0.85, 0.05, 0.4]);                     // on the island
  { // the near shore of the lake: walk from the stones toward the lake until the ground meets the water
    const ll = Math.hypot(WORLD.lake.x, WORLD.lake.z), lx = WORLD.lake.x / ll, lz = WORLD.lake.z / ll;
    let t = 260; while (t < ll && landHeight(lx * t, lz * t) > WORLD.water - 0.05) t += 2;       // the water's edge
    while (t > 200 && landHeight(lx * t, lz * t) < WORLD.water + 0.6) t -= 1;                  // back up on to dry ground
    LAND.shore = { x: lx * t, z: lz * t, dx: lx, dz: lz };
    far.push([lx * t + 5, lz * t, 1.9, 0.75, -0.08, Math.atan2(lx, lz)]);
  }
  far.push([ax * 350 + az * 21, az * 350 - ax * 21, 6.4, 1.15, -0.07, Math.atan2(ax, az)]);         // the gate: two tall stones either side of the way up
  far.push([ax * 352 - az * 21, az * 352 + ax * 21, 5.6, 1.05, 0.08, null]);
  far.push([WORLD.snow.x - 30, WORLD.snow.z + 12, 2.3, 0.9, 0.1, Math.atan2(-ax, -az)]);              // in the basin, in the storm
  for (const [x, z, h, girth, lean, heading] of far) {
    const ground = landHeight(x, z);
    let perch = null;
    if (heading !== null) {
      perch = { id: 'stone-' + world.perches.length, x, z, surface: ground + h, yaw: heading, radius: 6.5, position: new T.Vector3(x, ground + h, z) };
      world.perches.push(perch);
    }
    list.push({ x, z, base: ground, height: h, rTop: girth * 0.72, rBot: girth * 1.05, perch, lean, seed: list.length + 1 });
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
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos; varying vec3 vWNormal; uniform sampler2D uDetail;\n' + SNOW_GLSL + '\nvec3 rockBlend; vec4 rockTap(float sc) { return texture2D(uDetail, vWPos.zy * sc) * rockBlend.x + texture2D(uDetail, vWPos.xz * sc) * rockBlend.y + texture2D(uDetail, vWPos.xy * sc) * rockBlend.z; }')
      .replace('#include <map_fragment>', /* glsl */ `
        vec3 wN = normalize(vWNormal);
        rockBlend = pow(abs(wN), vec3(4.0)); rockBlend /= (rockBlend.x + rockBlend.y + rockBlend.z);
        vec4 rk = rockTap(0.9); vec4 rk2 = rockTap(0.21);
        diffuseColor.rgb *= 0.32 + 1.15 * rk.a * (0.45 + 0.8 * rk2.a);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.43, 0.47, 0.56), snowAt(vWPos.xz) * smoothstep(0.25, 0.7, wN.y + (rk2.a - 0.5) * 0.3));`)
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
  mat.customProgramCacheKey = () => 'violet-stone-2';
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
    const ground = landHeight(x, z);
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
// If this device will not compile the land's shaders, the ring terrain has no shape at all: its vertex shader
// is what lifts it. Then the land is built once on the processor instead. It is coarse and plainly lit, but it
// lies where she collides, and the lake has water in it.
function buildFallbackTerrain() {
  const N = 240, half = 2000, geo = new T.PlaneGeometry(2 * half, 2 * half, N, N);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = -pos.getY(i), h = landHeight(x, z), s = smooth(0.25, 0.7, snowAt(x, z)), wet = smooth(WORLD.water + 0.4, WORLD.water - 0.2, h);
    pos.setXYZ(i, x, h, z);
    col[i * 3] = lerp(lerp(0.050, 0.43, s), 0.02, wet); col[i * 3 + 1] = lerp(lerp(0.058, 0.47, s), 0.022, wet); col[i * 3 + 2] = lerp(lerp(0.040, 0.56, s), 0.03, wet);
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const land = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }));
  land.receiveShadow = true; land.name = 'violet-terrain-plain';
  const sheet = new T.PlaneGeometry(2 * half, 2 * half); sheet.rotateX(-Math.PI / 2);
  const water = new T.Mesh(sheet, new T.MeshStandardMaterial({ color: new T.Color(0.012, 0.016, 0.03), roughness: 0.22, metalness: 0 }));
  water.position.y = WORLD.water; water.name = 'violet-water-plain';
  G.scene.add(land); G.scene.add(water);
  LAND.plain = { land, water };
}

// A thin violet light over the first stone, seen only from far off. The moor is five times wider than
// it was and the stones are small in the dark; this is how she finds her way back. It fades out as she
// comes home, so the stones themselves look as they always did.
function buildBeacon() {
  const geo = new T.CylinderGeometry(1, 1, 1, 12, 1, true); geo.translate(0, 0.5, 0);
  const uniforms = { uGlow: { value: 0 } };
  const mat = new T.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: 2 /* additive */, side: 2, fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV; varying float vH;
      void main() {
        vH = position.y;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalMatrix * normal; vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uGlow; varying vec3 vN; varying vec3 vV; varying float vH;
      void main() {
        float core = pow(abs(dot(normalize(vN), normalize(vV))), 3.0);                   // bright through its middle, nothing at its edges
        float a = core * (1.0 - smoothstep(0.2, 1.0, vH)) * smoothstep(0.0, 0.03, vH) * uGlow;
        gl_FragColor = vec4(vec3(0.42, 0.24, 0.95) * a, a);
      }`,
  });
  const mesh = new T.Mesh(geo, mat), p = G.world.perches[0];
  mesh.frustumCulled = false; mesh.visible = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.name = 'violet-beacon'; mesh.renderOrder = 5;
  mesh.position.set(p.x, p.surface + 1.0, p.z);
  G.scene.add(mesh);
  LAND.beacon = { mesh, uniforms };
}

function buildWater() {
  const geo = new T.PlaneGeometry(2 * WORLD.half, 2 * WORLD.half, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const uniforms = Object.assign({
    uLevel: { value: LAND.waterLevel }, uWorld: LAND.uniforms.uWorld, uWorldFar: LAND.uniforms.uWorldFar, uWorldHalf: LAND.uniforms.uWorldHalf,
    uMoonColor: { value: new T.Color(0.74, 0.82, 1.0) },
    uRings: { value: [new T.Vector4(0, 0, 99, 0), new T.Vector4(0, 0, 99, 0), new T.Vector4(0, 0, 99, 0), new T.Vector4(0, 0, 99, 0)] },
    uReedFar: { value: UP.tier.reedRadius || 45 },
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
      ${WORLD_TAP_GLSL}
      ${LAKE_GLSL}
      uniform float uLevel; uniform vec3 uMoonColor; uniform vec4 uRings[4]; uniform float uReedFar;
      varying vec3 vWPos;
      void main() {
        vec2 wp = vWPos.xz;
        float depth = uLevel - worldTap(wp).r;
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
        // reed beds in the shallows, too far off for their stems to be drawn: a dull band that takes no reflection
        float beds = smoothstep(0.46, 0.60, texture2D(uNoise, wp * 0.0105 + 0.21).r) * (1.0 - smoothstep(0.55, 0.85, depth)) * lakeNear(wp);
        float reedFar = beds * smoothstep(uReedFar * 0.62, uReedFar, dist) * 0.9;
        col = mix(col, vec3(0.030, 0.031, 0.019) * (1.0 + 1.6 * max(uMoonDir.y, 0.0)), reedFar);
        gl_FragColor = vec4(col, shore);
      }`,
  });
  mat.toneMapped = false;
  // far off, depth cannot tell water from the shore it laps: let the water win there and the map's shoreline decide
  mat.polygonOffset = true; mat.polygonOffsetFactor = -1; mat.polygonOffsetUnits = -2;
  const mesh = new T.Mesh(geo, mat);
  mesh.position.y = LAND.waterLevel; mesh.renderOrder = 1; mesh.frustumCulled = false; mesh.name = 'violet-water';
  G.scene.add(mesh);
  LAND.water = { mesh, mat, uniforms };
}

// --------------------------------------------------------------- grass
// One instanced tuft, repeated in a square patch that wraps around the point
// the camera is looking at, so the buffers never change; height and cover come
// from the baked map.
function buildGrass(reed) {
  const tier = UP.tier, count = reed ? tier.reeds : tier.grass, R = reed ? tier.reedRadius : tier.grassRadius, rnd = mulberry32(reed ? 5150 : 90210);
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
    uCenter: { value: new T.Vector2() }, uR: { value: R }, uWorld: U.uWorld, uWorldFar: U.uWorldFar, uWorldHalf: U.uWorldHalf, uWaterLevel: U.uWaterLevel,
    uNoise: SKY.uniforms.uNoise, uTime: SKY.uniforms.uTime, uWind: U.uWind, uBird: U.uBird, uWash: U.uWash,
    uMoonDir: SKY.uniforms.uMoonDir, uMoonColor: { value: new T.Color(0.74, 0.82, 1.0).multiplyScalar(SKY.moonIntensity) },
    uSkyColor: { value: new T.Color(0.030, 0.038, 0.066) },
    uBaseCol: { value: new T.Color(...LP.grassBase) }, uTipCol: { value: new T.Color(...LP.grassTip) }, uHeathCol: { value: new T.Color(...LP.heathTint) },
  };
  const mat = new T.ShaderMaterial({
    side: 2 /* DoubleSide */, fog: false, uniforms, defines: reed ? { REED: 1 } : {},
    vertexShader: /* glsl */ `
      attribute vec4 aBase; attribute vec4 aRand; attribute float aBlade;
      ${WORLD_TAP_GLSL}
      ${LAKE_GLSL}
      uniform vec2 uCenter; uniform float uR; uniform float uWaterLevel;
      uniform sampler2D uNoise; uniform float uTime; uniform vec2 uWind; uniform vec3 uBird; uniform float uWash;
      varying float vT; varying vec3 vN; varying vec3 vWPos; varying vec4 vRand; varying float vHeath; varying float vAcross;
      void main() {
        // wrap the patch around the centre
        vec2 rel = mod(aBase.xy - uCenter + uR, 2.0 * uR) - uR;
        vec2 wxz = uCenter + rel;
        vec4 hm = worldTap(wxz);
        float cover = hm.g;
        float ground = hm.r;
        // blades thin and shorten where cover is low, and fade out at the edge of the patch
        float edge = 1.0 - smoothstep(0.72, 0.98, max(abs(rel.x), abs(rel.y)) / uR);
        #ifdef REED
          // reed beds: in patches, in the lake's shallows and on its wet margin
          float under = uWaterLevel - ground;
          float beds = smoothstep(0.46, 0.60, texture2D(uNoise, wxz * 0.0105 + 0.21).r) * lakeNear(wxz);
          float keep = step(aRand.x, beds * smoothstep(-0.30, -0.05, under) * (1.0 - smoothstep(0.55, 0.85, under)) * 1.25) * edge;
          float reed = 0.0;
        #else
          float keep = step(aRand.x, cover * 1.15) * edge;
          float reed = smoothstep(uWaterLevel + 0.45, uWaterLevel + 0.06, ground);      // taller at the water's edge
        #endif
        float n = texture2D(uNoise, wxz * 0.021).g;
        vHeath = smoothstep(0.40, 0.66, n + (texture2D(uNoise, wxz * 0.0037).r - 0.5) * 0.5);
        // the three blades of the tuft differ in height, heading and lean
        float hk = fract(aRand.w * 7.31 + aBlade * 0.37);
        #ifdef REED
          float h = (1.35 + 0.95 * aBase.w) * (0.75 + 0.5 * hk) * keep;                // man-high and over
          float w = (0.016 + 0.012 * aRand.y) * keep;
        #else
          float h = (0.13 + 0.20 * aBase.w) * (0.6 + 0.7 * cover) * (1.0 + 1.7 * reed) * (1.0 - 0.3 * vHeath) * mix(1.0, 0.62, aBlade * 0.5) * (0.8 + 0.4 * hk) * keep;
          float w = (0.009 + 0.011 * aRand.y) * (1.0 + 0.9 * reed) * keep;
        #endif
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
        #ifdef REED
          bend *= 0.3;                                   // stiff stems: they nod, they do not lie over
          wxz += face * 0.16 * aBlade;
        #else
          wxz += face * 0.03 * aBlade;
        #endif
        float t = position.y; vT = t; vAcross = position.x;
        float curve = t * t;
        vec2 side = vec2(-face.y, face.x);
        vec3 p = vec3(wxz.x, ground - 0.015, wxz.y);
        float bl = length(bend);
        #ifdef REED
          float prof = mix(1.0 - 0.4 * t, 3.4 * (1.0 - smoothstep(0.8, 1.0, t)), smoothstep(0.6, 0.76, t));      // a thin stem, then the seed head
        #else
          float prof = 1.0 - t * 0.85;
        #endif
        p.xz += bend * curve * h + side * position.x * w * prof;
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
        #ifdef REED
          vec3 alb = mix(mix(vec3(0.060, 0.070, 0.036), vec3(0.150, 0.132, 0.078), smoothstep(0.0, 0.6, vT)), vec3(0.105, 0.078, 0.066), smoothstep(0.66, 0.78, vT));
        #else
          vec3 alb = mix(uBaseCol, mix(uTipCol, uHeathCol, vHeath * 0.7), smoothstep(0.0, 0.9, vT));
        #endif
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
  mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.name = reed ? 'violet-reeds' : 'violet-grass';
  G.scene.add(mesh);
  if (reed) LAND.reeds = { mesh, mat, uniforms, radius: R, count }; else LAND.grass = { mesh, mat, uniforms, radius: R, count };
}

// ============================================================================
// 62 snow — the storm in the high basin.
//
// North-east of the stones a pass climbs between two shoulders to a bowl under
// the mountains, and a storm sits in that bowl. Nothing switches on at a line.
// One field, snowAt(x, z), runs from 0 on the moor to 1 in the basin, and every
// part of the storm reads it: frost and then snow on the ground (60 land), the
// bank of cloud that closes the view (70 post), the falling snow, the wind she
// has to fly against, the light, and the sound. Flying up the pass she meets a
// few flakes at the gate stones and is in a white-out by the top.
//
// The falling snow is a box of flakes that travels with the camera; each flake
// is a small solid streak drawn along its own motion, so the air pass fogs it
// by its own distance and near flakes stay bright while far ones are lost.
// The pines are instanced by ground cell, so cells behind her cost nothing.
// ============================================================================

const STORM = {
  ready: false,
  at: 0,                // how deep in the storm she is: 0 on the moor … 1 in the basin
  cam: 0,               // the same, for the camera
  gust: 0.4,            // how hard it is blowing right now, 0 … 1
  wind: null,           // the wind in the storm's heart, m/s
  drift: null,          // how far the snow has been carried (wrapped to the flake box)
  flakes: null, cells: [], grid: null, treeCount: 0, lights: null, uniforms: null,
  P: {
    density: 0.021,     // how fast the view closes in the heart of it, per metre
    top: 185, soft: 45, // the bank's height above sea level, and how soft its top is
    wind: [5, 17],      // lull … gust, m/s
    carry: 0.2,         // how much of the wind she is carried by
    rock: 0.34,         // how far a gust rolls her, rad
    box: 13,            // half the side of the box of flakes, m
    exposure: 0.011,    // how long a flake's streak is, in seconds of its motion
    fall: 1.3,          // m/s
    treeCell: 160, treeSee: 470,
  },
};

function setupSnow() {
  const g = G, tier = UP.tier;
  STORM.wind = new T.Vector3(); STORM.drift = new T.Vector3(); _snV = new T.Vector3(); _snPrev = new T.Vector3(); _snVel = new T.Vector3();
  STORM.uniforms = {
    uStorm: { value: new T.Vector4(STORM.P.density, STORM.P.top, STORM.P.soft, 0.4) },
    uStormScroll: { value: new T.Vector3() },        // xy: how far the billows have blown; z: how deep in the storm the camera is
  };
  // what the lights are on the moor, so the storm can dim them and give them back
  const hemi = []; g.scene.traverse((o) => { if (o.isHemisphereLight) hemi.push(o); });
  STORM.lights = { moon: g.world.moon.intensity, rim: g.world.rim.intensity, hemi: hemi.map((o) => ({ o, i: o.intensity })), env: g.scene.environmentIntensity === undefined ? 1 : g.scene.environmentIntensity };

  if (tier.flakes > 0) stage('snow.flakes', buildFlakes);
  if (tier.trees > 0) stage('snow.pines', buildPines);

  // the pines stand in her way like everything else
  const baseHeight = g.world.height;
  g.world.height = function (x, z) {
    let h = baseHeight.call(this, x, z);
    const grid = STORM.grid;
    if (!grid) return h;
    const cell = grid.get((Math.floor(x / 8) + 4096) * 8192 + Math.floor(z / 8) + 4096);
    if (cell) for (const t of cell) { const d = Math.hypot(x - t.x, z - t.z); if (d < t.r) h = Math.max(h, t.y + t.h * (1 - d / t.r) + 0.7); }
    return h;
  };
  STORM.ready = true;
}

let _snV = null, _snPrev = null, _snVel = null;
function updateSnow(dt) {
  if (!STORM.ready) return;
  const g = G, f = g.flight, cam = g.camera, P = STORM.P, now = UP.clock;
  STORM.at = damp(STORM.at, snowAt(f.position.x, f.position.z), 2.2, dt);
  STORM.cam = damp(STORM.cam, snowAt(cam.position.x, cam.position.z), 2.2, dt);
  const s = STORM.cam;

  // the wind: a slow swell with quick flaws in it, pouring out of the basin and swinging as it comes
  STORM.gust = clamp01(0.1 + 0.8 * vnoise2(now * 0.11, 4.4, 61) + 0.5 * (vnoise2(now * 0.53, 9.1, 67) - 0.5));
  const sd = Math.hypot(WORLD.snow.x, WORLD.snow.z), ang = Math.atan2(-WORLD.snow.x / sd, -WORLD.snow.z / sd) + (vnoise2(now * 0.07, 1.3, 71) - 0.5) * 1.3;
  const speed = lerp(P.wind[0], P.wind[1], STORM.gust);
  STORM.wind.set(Math.sin(ang) * speed, 0, Math.cos(ang) * speed);

  const u = STORM.uniforms;
  u.uStorm.value.set(P.density * (0.8 + 0.5 * STORM.gust), P.top, P.soft, STORM.gust);
  u.uStormScroll.value.x += STORM.wind.x * dt * 0.00035; u.uStormScroll.value.y += STORM.wind.z * dt * 0.00035; u.uStormScroll.value.z = s;

  // under the cloud the moon is only a brightness in the snow: less key light, more of it from everywhere
  const L = STORM.lights;
  g.world.moon.intensity = L.moon * (1 - 0.74 * s);
  g.world.rim.intensity = L.rim * (1 - 0.7 * s);
  for (const h of L.hemi) h.o.intensity = h.i * (1 + 2.6 * s);
  g.scene.environmentIntensity = L.env * (1 - 0.3 * s);

  // falling snow
  const fl = STORM.flakes;
  if (fl) {
    const amount = UP.graphicsFallback ? 0 : clamp01(Math.pow(s, 0.5) * 1.05);
    fl.mesh.visible = amount > 0.004;
    if (dt > 1e-5) { _snVel.copy(cam.position).sub(_snPrev).multiplyScalar(1 / dt); if (_snVel.lengthSq() > 3600) _snVel.set(0, 0, 0); }   // a cut, not a flight
    _snPrev.copy(cam.position);
    const k = 0.2 + 0.8 * s, box2 = P.box * 2;                                         // in the flurries below the storm the air is nearly still
    STORM.drift.x = (STORM.drift.x + STORM.wind.x * k * dt) % box2; STORM.drift.z = (STORM.drift.z + STORM.wind.z * k * dt) % box2;
    STORM.drift.y = (STORM.drift.y - P.fall * dt) % box2;
    if (fl.mesh.visible) {
      const fu = fl.uniforms;
      cam.getWorldDirection(_snV);
      fu.uCenter.value.copy(cam.position).addScaledVector(_snV, P.box * 0.72);
      fu.uDrift.value.copy(STORM.drift);
      fu.uVel.value.set(STORM.wind.x * k - _snVel.x, -P.fall - _snVel.y, STORM.wind.z * k - _snVel.z);
      fu.uAmount.value = amount; fu.uAspect.value = cam.aspect;
      fu.uGlow.value = 1 - 0.45 * s;
    }
  }
  // pines: only the cells she can see into
  if (STORM.cells.length) {
    const sway = STORM.treeUniforms;
    sway.uSway.value.set(STORM.wind.x, STORM.wind.z, 0.25 + 0.75 * STORM.gust);
    for (const c of STORM.cells) { const on = !UP.graphicsFallback && Math.hypot(cam.position.x - c.x, cam.position.z - c.z) < P.treeSee + c.r; for (const m of c.meshes) m.visible = on; }
  }
}

// What the storm does to her flight (called from flyUpdate with her state in hand).
// Returns the roll a gust asks for; moves her with the wind and nudges her heading.
function stormFlight(f, dt, now) {
  const s = STORM.at;
  if (!STORM.ready || s < 0.004) return 0;
  const P = STORM.P, w = STORM.wind, gust = STORM.gust;
  f.position.x += w.x * P.carry * s * dt; f.position.z += w.z * P.carry * s * dt;
  f.yaw += (vnoise2(now * 0.83, 8.2, 89) - 0.5) * 0.7 * s * (0.3 + 0.7 * gust) * dt;
  return ((vnoise2(now * 1.9, 5.5, 83) - 0.5) * 2 * P.rock + (vnoise2(now * 0.6, 2.5, 85) - 0.5) * P.rock) * s * (0.35 + 0.65 * gust);
}

// ---------------------------------------------------------------- falling snow
function buildFlakes() {
  const tier = UP.tier, n = tier.flakes, rnd = mulberry32(31337), P = STORM.P;
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const seed = new Float32Array(n * 3), rand = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    seed[i * 3] = rnd(); seed[i * 3 + 1] = rnd(); seed[i * 3 + 2] = rnd();
    rand[i * 4] = (i + 0.5) / n;            // the order they come in as the snow thickens
    rand[i * 4 + 1] = rnd(); rand[i * 4 + 2] = rnd(); rand[i * 4 + 3] = rnd();
  }
  geo.setAttribute('aSeed', new T.InstancedBufferAttribute(seed, 3));
  geo.setAttribute('aRand', new T.InstancedBufferAttribute(rand, 4));
  const uniforms = {
    uCenter: { value: new T.Vector3() }, uDrift: { value: new T.Vector3() }, uVel: { value: new T.Vector3() },
    uBox: { value: P.box }, uAmount: { value: 0 }, uAspect: { value: 1 }, uExposure: { value: P.exposure }, uGlow: { value: 1 },
    uTime: SKY.uniforms.uTime, uColor: { value: new T.Color(0.30, 0.34, 0.44) },
  };
  const mat = new T.ShaderMaterial({
    uniforms, fog: false, side: 2, alphaToCoverage: true,
    vertexShader: /* glsl */ `
      attribute vec3 aSeed; attribute vec4 aRand;
      uniform vec3 uCenter; uniform vec3 uDrift; uniform vec3 uVel;
      uniform float uBox; uniform float uAmount; uniform float uAspect; uniform float uExposure; uniform float uTime;
      varying vec2 vUv; varying float vDim;
      void main() {
        float box2 = uBox * 2.0;
        vec3 p = aSeed * box2 + uDrift;
        p.y -= mod(aRand.w * 0.9 * uTime, box2);                                       // some fall faster than others
        float ph = aRand.z * 43.0, wob = 0.25 + 0.3 * aRand.y;
        p.x += sin(uTime * (0.9 + aRand.z) + ph) * wob; p.z += cos(uTime * (0.7 + aRand.y) + ph * 1.7) * wob;   // each one wanders a little
        p = mod(p - uCenter + uBox, box2) - uBox;                                      // wrapped into the box round the camera
        float edge = 1.0 - smoothstep(0.72, 1.0, length(p) / uBox);
        float keep = step(aRand.x, uAmount) * edge;
        vec3 wp = p + uCenter;
        vec3 vel = uVel + vec3(cos(uTime * (0.9 + aRand.z) + ph), -aRand.w * 0.9, -sin(uTime * (0.7 + aRand.y) + ph * 1.7)) * wob;
        float size = (0.008 + 0.013 * aRand.y * aRand.y) * keep;
        // the flake is drawn from where it was a moment ago to where it is
        vec4 a = viewMatrix * vec4(wp, 1.0), b = viewMatrix * vec4(wp - vel * uExposure, 1.0);
        vec4 ca = projectionMatrix * a, cb = projectionMatrix * b;
        float ok = step(0.08, ca.w) * step(0.08, cb.w) * smoothstep(0.9, 2.8, -a.z);        // none in her face, none against the lens
        vec2 asp = vec2(uAspect, 1.0);
        vec2 d = (cb.xy / max(cb.w, 0.08) - ca.xy / max(ca.w, 0.08)) * asp;
        float len = length(d);
        vec2 dir = len > 1e-5 ? d / len : vec2(0.0, 1.0);
        vec4 c = position.y > 0.0 ? cb : ca;
        float r = size * projectionMatrix[1][1] * ok;                                  // radius, in clip units before the divide
        c.xy += (vec2(-dir.y, dir.x) * position.x + dir * position.y) * r / asp;
        gl_Position = c;
        vUv = position.xy;
        vDim = sqrt(clamp(2.0 * size * projectionMatrix[1][1] / max(len * ca.w + 2.0 * size * projectionMatrix[1][1], 1e-5), 0.0, 1.0));   // a long streak is a fainter one
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uGlow;
      varying vec2 vUv; varying float vDim;
      void main() {
        float a = 1.0 - smoothstep(0.45, 1.0, dot(vUv, vUv));          // soft-edged where the frame is multisampled, hard where it is not
        if (a < 0.03) discard;
        gl_FragColor = vec4(uColor * uGlow * (0.45 + 0.55 * vDim), a);
      }`,
  });
  const mesh = new T.InstancedMesh(geo, mat, n);          // (the bundle carries no InstancedBufferGeometry; the instance matrices go unused)
  mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.visible = false; mesh.name = 'violet-snow';
  G.scene.add(mesh);
  STORM.flakes = { mesh, mat, uniforms, count: n };
}

// ---------------------------------------------------------------- pines
// One pine, a metre tall: a thin trunk and tiers of boughs that droop under their snow.
function pineGeometry(seedN, tiers, girth) {
  const rnd = mulberry32(seedN), pos = [], col = [], idx = [], SEG = 8;
  const SNOWC = [0.44, 0.48, 0.57], GREEN = [0.020, 0.036, 0.027], UNDER = [0.007, 0.012, 0.010], BARK = [0.040, 0.032, 0.027];
  const v = (x, y, z, c, k = 1) => { pos.push(x, y, z); col.push(c[0] * k, c[1] * k, c[2] * k); return pos.length / 3 - 1; };
  const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  // trunk
  const tb = [], tt = [];
  for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; tb.push(v(Math.cos(a) * 0.026, -0.03, Math.sin(a) * 0.026, BARK)); tt.push(v(Math.cos(a) * 0.008, 0.9, Math.sin(a) * 0.008, BARK)); }
  for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; idx.push(tb[i], tt[i], tb[j], tb[j], tt[i], tt[j]); }
  // tiers, from the lowest up
  for (let k = 0; k < tiers; k++) {
    const u = k / tiers, y0 = 0.13 + 0.80 * u, hgt = (0.87 / tiers) * 1.75;
    const rad = girth * Math.pow(1 - u, 0.8) * (0.86 + 0.28 * rnd()) + 0.012, twist = rnd() * TAU, droop = hgt * (0.20 + 0.25 * rnd());
    const apexY = Math.min(y0 + hgt, 1.0), a0 = [], a1 = [], a2 = [], b2 = [];
    for (let i = 0; i < SEG; i++) {
      const a = twist + (i / SEG) * TAU, long = i % 2 === 0, rr = rad * (long ? 1.0 : 0.72) * (0.88 + 0.24 * rnd());
      const cx = Math.cos(a), cz = Math.sin(a), laden = long ? 0.75 + 0.25 * rnd() : 0.25 * rnd();       // the long boughs carry snow to their tips
      a0.push(v(cx * rad * 0.07, apexY, cz * rad * 0.07, SNOWC));
      a1.push(v(cx * rr * 0.58, y0 + hgt * 0.36, cz * rr * 0.58, SNOWC, 0.92 + 0.12 * rnd()));
      const tipY = y0 - (long ? droop : droop * 0.4);
      a2.push(v(cx * rr, tipY, cz * rr, mixc(GREEN, SNOWC, laden)));
      b2.push(v(cx * rr, tipY, cz * rr, UNDER));
    }
    const under = v(0, y0 + hgt * 0.16, 0, UNDER);
    for (let i = 0; i < SEG; i++) {
      const j = (i + 1) % SEG;
      idx.push(a0[i], a0[j], a1[i], a1[i], a0[j], a1[j]);
      idx.push(a1[i], a1[j], a2[i], a2[i], a1[j], a2[j]);
      idx.push(b2[i], b2[j], under);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildPines() {
  const g = G, tier = UP.tier, P = STORM.P, rnd = mulberry32(4242), W = WORLD;
  const sd = Math.hypot(W.snow.x, W.snow.z), ax = W.snow.x / sd, az = W.snow.z / sd, R = W.snow.r;
  // ---- where they stand: groves in the basin, and stragglers down both sides of the pass
  const list = [], near = new Map(), key = (x, z) => (Math.floor(x / 8) + 4096) * 8192 + Math.floor(z / 8) + 4096;
  let tries = 0;
  while (list.length < tier.trees && tries++ < tier.trees * 80) {
    let x, z;
    if (rnd() < 0.74) { const a = rnd() * TAU, rr = Math.sqrt(rnd()) * R * 1.0; x = W.snow.x + Math.cos(a) * rr; z = W.snow.z + Math.sin(a) * rr; }
    else { const al = lerp(372, 650, rnd()), ac = (rnd() < 0.5 ? -1 : 1) * lerp(17, 125, Math.pow(rnd(), 0.8)); x = ax * al + az * ac; z = az * al - ax * ac; }
    const s = snowAt(x, z);
    if (s < 0.1) continue;
    if (fbm2(x / 75 + 1.7, z / 75 + 4.2, 3, 201) < 0.43 + 0.16 * (1 - s)) continue;                        // groves, with open snow between
    const along = x * ax + z * az, across = Math.abs(x * az - z * ax);
    if (across < 15 && along < 660) continue;                                                // the way up stays open
    const y = landHeight(x, z);
    if (Math.hypot(landHeight(x + 2, z) - landHeight(x - 2, z), landHeight(x, z + 2) - landHeight(x, z - 2)) / 4 > 0.42) continue;   // not on the steeps
    let clear = true;
    for (const st of LAND.stones) if (Math.hypot(x - st.x, z - st.z) < 9) { clear = false; break; }
    if (!clear) continue;
    const cx = Math.floor(x / 8), cz = Math.floor(z / 8);
    for (let i = -1; i <= 1 && clear; i++) for (let j = -1; j <= 1 && clear; j++) { const c = near.get((cx + i + 4096) * 8192 + cz + j + 4096); if (c) for (const t of c) if (Math.hypot(x - t.x, z - t.z) < 3.6) { clear = false; break; } }
    if (!clear) continue;
    const h = lerp(5.5, 12.5, Math.pow(rnd(), 1.4)) * (0.75 + 0.25 * s), kind = rnd() < 0.6 ? 0 : 1;
    const w = h * (0.9 + 0.3 * rnd());
    const t = { x, z, y, h, w, r: w * (kind ? 0.30 : 0.23), yaw: rnd() * TAU, lean: (rnd() - 0.5) * 0.09, kind };
    list.push(t);
    const k = key(x, z); if (!near.has(k)) near.set(k, []); near.get(k).push(t);
  }
  // ---- what she can fly into: every 8 m square knows the pines that reach into it
  const grid = new Map();
  for (const t of list) for (let i = Math.floor((t.x - t.r) / 8); i <= Math.floor((t.x + t.r) / 8); i++) for (let j = Math.floor((t.z - t.r) / 8); j <= Math.floor((t.z + t.r) / 8); j++) {
    const k = (i + 4096) * 8192 + j + 4096; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(t);
  }
  STORM.grid = grid; STORM.treeCount = list.length; STORM.treeList = list;

  // ---- two shapes, one material
  const geos = [pineGeometry(11, tier.name === 'low' ? 5 : 6, 0.23), pineGeometry(23, tier.name === 'low' ? 4 : 5, 0.30)];
  const sway = STORM.treeUniforms = { uSway: { value: new T.Vector3(0, 0, 0.5) }, uTime: SKY.uniforms.uTime };
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, sway);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uSway; uniform float uTime;')
      .replace('#include <begin_vertex>', /* glsl */ `#include <begin_vertex>
        #ifdef USE_INSTANCING
          // the wind leans the whole tree and shivers the bough tips
          vec3 swRoot = instanceMatrix[3].xyz;
          float swPh = swRoot.x * 0.37 + swRoot.z * 0.23;
          float swLean = (0.012 + 0.03 * uSway.z) * (0.75 + 0.25 * sin(uTime * 1.3 + swPh)) * transformed.y * transformed.y;
          float swTip = 0.012 * uSway.z * sin(uTime * 5.3 + swPh * 3.0 + transformed.y * 21.0) * length(transformed.xz) * 4.0;
          vec2 swDir = normalize(uSway.xy + vec2(1e-4, 0.0));
          vec3 swLocal = transpose(mat3(instanceMatrix)) * vec3(swDir.x, 0.0, swDir.y);        // the wind, as the tree sees it
          transformed.xz += normalize(swLocal.xz + vec2(1e-4)) * (swLean + swTip) / max(length(instanceMatrix[0].xyz), 0.01) * length(instanceMatrix[1].xyz);
        #endif`);
  };
  mat.customProgramCacheKey = () => 'violet-pine-1';
  STORM.treeMat = mat;

  // ---- one pair of instanced meshes per ground cell
  const cells = new Map(), C = P.treeCell;
  for (const t of list) { const k = Math.floor(t.x / C) + ',' + Math.floor(t.z / C); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(t); }
  const m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), sc = new T.Vector3(), p = new T.Vector3();
  for (const trees of cells.values()) {
    const cell = { x: 0, z: 0, r: 0, meshes: [] };
    for (const t of trees) { cell.x += t.x / trees.length; cell.z += t.z / trees.length; }
    for (const t of trees) cell.r = Math.max(cell.r, Math.hypot(t.x - cell.x, t.z - cell.z) + 6);
    for (let kind = 0; kind < 2; kind++) {
      const mine = trees.filter((t) => t.kind === kind);
      if (!mine.length) continue;
      const mesh = new T.InstancedMesh(geos[kind], mat, mine.length);
      mine.forEach((t, i) => {
        e.set(t.lean, t.yaw, t.lean * 0.6, 'YXZ'); q.setFromEuler(e);
        m4.compose(p.set(t.x, t.y - 0.15, t.z), q, sc.set(t.w, t.h, t.w));
        mesh.setMatrixAt(i, m4);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
      mesh.castShadow = tier.name !== 'low'; mesh.receiveShadow = true; mesh.visible = false; mesh.name = 'violet-pines';
      g.scene.add(mesh);
      cell.meshes.push(mesh);
    }
    STORM.cells.push(cell);
  }
}

// ============================================================================
// 64 creatures — the models from the transfer bundle, each given a place.
//
//   Yuki-onna          stands in the snow by the stone in the storm basin
//   Pink Smoke Fish    glides round the largest island of the lake
//   Shard Swarm        a hundred black needles over the moor to the south-east,
//                      running through their shapes
//   Ink Shapeshifter   a pool of ink on the moor to the north-west; it wakes
//                      when she comes near and rises into one form after another
//
// They are loaded with the game's own glTF loader once the game is running, so
// none of them holds up the start, and each is drawn only from near enough to
// be seen. Files with hundreds of small meshes are welded into one mesh per
// material first: a figure of 266 parts would otherwise be 266 draws a frame.
// ============================================================================

const CRE = {
  list: [], yuki: null, fish: null, swarm: null, ink: null,
  P: {
    see: 520,                                   // metres from the camera beyond which none of them is drawn
    fish: { scale: 2.2, radius: 74, speed: 4.2, height: 6.5 },
    swarm: { x: 260, z: -180, radius: 62, speed: 2.6, lift: 2.5 },
    ink: { x: -230, z: 170, wake: 95, sleep: 190, hold: [11, 18] },
  },
};
const INK_FORMS = ['horse', 'bird', 'whale', 'cat'];

function setupCreatures() {
  if (!T.GLTFLoader) { warn('creatures: no glTF loader was handed over'); return; }
  const fail = (what) => (e) => { warn('creature not loaded: ' + what, e); UP.errors && UP.errors.push(what + ': ' + (e && e.message)); };
  loadYuki().catch(fail('yuki-onna'));
  loadFish().catch(fail('pink smoke fish'));
  loadSwarm().catch(fail('shard swarm'));
  loadInk().catch(fail('ink shapeshifter'));
}

function loadGLB(url) { return new T.GLTFLoader().loadAsync(url); }

// Every plain mesh under root, welded into one mesh per material and expressed in root's own space.
// The result replaces root's children. Mirrored parts have their triangles turned back the right way.
function weldMeshes(root) {
  root.updateMatrixWorld(true);
  const inv = new T.Matrix4().copy(root.matrixWorld).invert(), m = new T.Matrix4(), nm = new T.Matrix3(), v = new T.Vector3(), groups = new Map();
  root.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || o === root) return;
    const g = o.geometry, pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv, idx = g.index;
    let b = groups.get(o.material);
    if (!b) { b = { pos: [], nor: [], uv: [], idx: [], n: 0, mat: o.material }; groups.set(o.material, b); }
    m.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(m);
    const flip = m.determinant() < 0;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m); b.pos.push(v.x, v.y, v.z);
      if (nor) { v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize(); b.nor.push(v.x, v.y, v.z); } else b.nor.push(0, 1, 0);
      if (uv) b.uv.push(uv.getX(i), uv.getY(i)); else b.uv.push(0, 0);
    }
    const count = idx ? idx.count : pos.count;
    for (let i = 0; i < count; i += 3) {
      const a = (idx ? idx.getX(i) : i) + b.n, c = (idx ? idx.getX(i + 1) : i + 1) + b.n, d = (idx ? idx.getX(i + 2) : i + 2) + b.n;
      if (flip) b.idx.push(a, d, c); else b.idx.push(a, c, d);
    }
    b.n += pos.count;
  });
  const old = root.children.slice();
  for (const o of old) { root.remove(o); o.traverse((c) => { if (c.isMesh && c.geometry) c.geometry.dispose(); }); }
  const out = [];
  for (const b of groups.values()) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(b.pos, 3));
    geo.setAttribute('normal', new T.Float32BufferAttribute(b.nor, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(b.uv, 2));
    geo.setIndex(new T.BufferAttribute(b.n > 65535 ? new Uint32Array(b.idx) : new Uint16Array(b.idx), 1));
    geo.computeBoundingSphere();
    const mesh = new T.Mesh(geo, b.mat);
    mesh.castShadow = UP.tier.name !== 'low'; mesh.receiveShadow = false;
    root.add(mesh); out.push(mesh);
  }
  return out;
}

function creatureAdd(c) { c.group.visible = false; G.scene.add(c.group); CRE.list.push(c); return c; }
function freeObject(o) {
  if (o.parent) o.parent.remove(o);
  o.traverse((c) => { if (c.isMesh) { c.geometry && c.geometry.dispose(); const ms = Array.isArray(c.material) ? c.material : [c.material]; for (const mm of ms) mm && mm.dispose && mm.dispose(); } });
}

// ---------------------------------------------------------------- Yuki-onna
async function loadYuki() {
  const gltf = await loadGLB('./models/yuki-onna.glb'), group = gltf.scene;
  group.name = 'violet-yuki-onna';
  for (const mesh of weldMeshes(group)) {
    const mat = mesh.material;
    if (mat.transmission) {                    // the ice on her sleeves: clear glass costs a second pass of the whole scene; here it is pale and bright instead
      mat.transmission = 0; mat.thickness = 0; mat.roughness = 0.08; mat.color.setRGB(0.72, 0.86, 1.0);
      mat.emissive = new T.Color(0.10, 0.16, 0.28);
    } else {
      // she is seen by her own faint light: the storm leaves little of the moon's
      mat.emissive = mat.color.clone().multiplyScalar(0.11); mat.emissive.b *= 1.25;
    }
    mat.envMapIntensity = 0.7; mat.needsUpdate = true;
  }
  // in the clearing by the storm stone, on the side the pass opens on, facing the stone: whoever lands there is looked at
  const sd = Math.hypot(WORLD.snow.x, WORLD.snow.z), ax = WORLD.snow.x / sd, az = WORLD.snow.z / sd;
  let stone = null; for (const p of G.world.perches) if (Math.hypot(p.x - WORLD.snow.x, p.z - WORLD.snow.z) < 70) stone = p;
  const sx = stone ? stone.x : WORLD.snow.x - 30, sz = stone ? stone.z : WORLD.snow.z + 12;
  const x = sx - ax * 7.5 + az * 2.2, z = sz - az * 7.5 - ax * 2.2;
  group.position.set(x, landHeight(x, z) - 0.03, z);
  group.rotation.y = Math.atan2(sx - x, sz - z);                      // the model faces +Z
  CRE.yuki = creatureAdd({ name: 'yuki', group, see: 260, update: null });
}

// ---------------------------------------------------------------- Pink Smoke Fish
async function loadFish() {
  const gltf = await loadGLB('./models/pink-smoke-fish.glb'), rig = gltf.scene, P = CRE.P.fish;
  // 63 skinned parts on one skeleton: weld them by material, keeping the skin
  rig.updateMatrixWorld(true);
  const groups = new Map(); let any = null;
  rig.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    any = any || o;
    const g = o.geometry, pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, idx = g.index;
    let b = groups.get(o.material);
    if (!b) { b = { pos: [], nor: [], uv: [], si: [], sw: [], idx: [], n: 0, mat: o.material, skeleton: o.skeleton, bind: o.bindMatrix, parent: o.parent }; groups.set(o.material, b); }
    if (b.skeleton !== o.skeleton) { b.mixed = true; return; }
    for (let i = 0; i < pos.count; i++) {
      b.pos.push(pos.getX(i), pos.getY(i), pos.getZ(i)); b.nor.push(nor.getX(i), nor.getY(i), nor.getZ(i)); b.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
      b.si.push(si.getX(i), si.getY(i), si.getZ(i), si.getW(i)); b.sw.push(sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i));
    }
    const count = idx ? idx.count : pos.count;
    for (let i = 0; i < count; i++) b.idx.push((idx ? idx.getX(i) : i) + b.n);
    b.n += pos.count; o.userData.welded = true;
  });
  if (any) {
    const SkinnedMesh = any.constructor, gone = [];
    rig.traverse((o) => { if (o.isSkinnedMesh && o.userData.welded) gone.push(o); });
    for (const b of groups.values()) {
      if (b.mixed) continue;
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(b.pos, 3));
      geo.setAttribute('normal', new T.Float32BufferAttribute(b.nor, 3));
      geo.setAttribute('uv', new T.Float32BufferAttribute(b.uv, 2));
      geo.setAttribute('skinIndex', new T.BufferAttribute(new Uint16Array(b.si), 4));
      geo.setAttribute('skinWeight', new T.Float32BufferAttribute(b.sw, 4));
      geo.setIndex(new T.BufferAttribute(b.n > 65535 ? new Uint32Array(b.idx) : new Uint16Array(b.idx), 1));
      const mesh = new SkinnedMesh(geo, b.mat);
      mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false;
      b.parent.add(mesh); mesh.bind(b.skeleton, b.bind);
    }
    for (const o of gone) { o.parent.remove(o); o.geometry.dispose(); }
  }
  // Smoke at night. Two things keep it from vanishing: it carries a little light of its own, and wherever it is
  // more than a trace it writes its depth, so the mist over the lake is laid behind it and not across it (the
  // mist is added afterwards from the depth of each pixel, and plain see-through smoke has none of its own).
  // The parts are drawn from the dense body outward, so the thin outer smoke never hides the body behind it.
  const order = { SmokeBodyDense: 10, SmokeBody: 11, EyeSpot: 12, RibbonDeep: 13, RibbonRose: 14, RibbonPale: 15, SmokePuff: 16 };
  rig.traverse((o) => {
    if (!o.isMesh) return;
    const mat = o.material;
    mat.emissive = new T.Color(0.55, 0.22, 0.36); mat.emissiveMap = mat.map || null; mat.emissiveIntensity = 0.5;
    mat.transparent = true; mat.depthWrite = true; mat.alphaTest = 0.07; mat.needsUpdate = true;
    o.renderOrder = order[mat.name] || 17;
  });
  const group = new T.Group(); group.name = 'violet-smoke-fish'; group.add(rig); group.scale.setScalar(P.scale);
  const mixer = new T.AnimationMixer(rig);
  for (const clip of gltf.animations) mixer.clipAction(clip).play();          // its own five-second glide, looping
  const isle = WORLD.isles[0];
  const c = { name: 'fish', group, see: 420, mixer, a: Math.random() * TAU };
  c.update = (dt, t) => {
    mixer.update(dt);
    c.a += (P.speed / P.radius) * dt;                                          // round the island, the way the hands of a clock do not
    const r = P.radius + 9 * Math.sin(c.a * 3.0), x = isle[0] + Math.sin(c.a) * r, z = isle[1] + Math.cos(c.a) * r;
    const heading = c.a + Math.PI / 2 + Math.atan2(27 * Math.cos(c.a * 3.0), r);
    group.position.set(x, WORLD.water + P.height + 1.6 * Math.sin(t * 0.37), z);
    group.rotation.set(0, heading + Math.PI / 2, 0.06 * Math.sin(t * 0.5));    // the model's nose points down its own −X
  };
  CRE.fish = creatureAdd(c);
}

// ---------------------------------------------------------------- Shard Swarm
async function loadSwarm() {
  const [one, many] = await Promise.all([loadGLB('./models/shard-single.glb'), loadGLB('./models/shard-swarm.glb')]), P = CRE.P.swarm;
  let needle = null; one.scene.traverse((o) => { if (o.isMesh && !needle) needle = o; });
  if (!needle) throw new Error('no needle in shard-single.glb');
  // each needle's own path through the fifteen seconds: where it is and how it is turned, 24 times a second
  const shards = [];
  for (const clip of many.animations) {
    let pos = null, rot = null;
    for (const tr of clip.tracks) { if (/\.position$/.test(tr.name)) pos = tr; else if (/\.quaternion$/.test(tr.name)) rot = tr; }
    if (!pos || !rot) continue;
    const node = many.scene.getObjectByName(pos.name.replace(/\.position$/, ''));
    shards.push({ times: pos.times, pos: pos.values, rot: rot.values, scale: node ? node.scale.clone() : new T.Vector3(1, 1, 1) });
  }
  if (!shards.length) throw new Error('no needle paths in shard-swarm.glb');
  const mat = needle.material; mat.envMapIntensity = 1.5;
  const mesh = new T.InstancedMesh(needle.geometry, mat, shards.length);
  mesh.frustumCulled = false; mesh.castShadow = UP.tier.name !== 'low'; mesh.receiveShadow = false;
  const group = new T.Group(); group.name = 'violet-shard-swarm'; group.add(mesh);
  const dur = shards[0].times[shards[0].times.length - 1], t0 = shards[0].times[0];
  const m4 = new T.Matrix4(), p = new T.Vector3(), q = new T.Quaternion(), q1 = new T.Quaternion();
  const c = { name: 'swarm', group, see: 460, a: Math.random() * TAU, count: shards.length, duration: dur };
  c.update = (dt, t) => {
    // the swarm as a whole drifts round its patch of moor
    c.a += (P.speed / P.radius) * dt;
    const x = P.x + Math.sin(c.a) * P.radius, z = P.z + Math.cos(c.a) * P.radius;
    group.position.set(x, damp(group.position.y || landHeight(x, z) + P.lift, landHeight(x, z) + P.lift, 1.5, dt), z);
    group.rotation.y = c.a + Math.PI / 2;
    // and every needle keeps its place in the shape of the moment
    const at = t0 + (t % (dur - t0));
    for (let i = 0; i < shards.length; i++) {
      const s = shards[i], n = s.times.length;
      let k = Math.min(n - 2, Math.max(0, Math.floor(((at - s.times[0]) / (s.times[n - 1] - s.times[0])) * (n - 1))));
      while (k < n - 2 && s.times[k + 1] < at) k++;
      while (k > 0 && s.times[k] > at) k--;
      const u = clamp01((at - s.times[k]) / Math.max(1e-6, s.times[k + 1] - s.times[k])), a = k * 3, b = a + 3, qa = k * 4, qb = qa + 4;
      p.set(lerp(s.pos[a], s.pos[b], u), lerp(s.pos[a + 1], s.pos[b + 1], u), lerp(s.pos[a + 2], s.pos[b + 2], u));
      q.set(s.rot[qa], s.rot[qa + 1], s.rot[qa + 2], s.rot[qa + 3]); q1.set(s.rot[qb], s.rot[qb + 1], s.rot[qb + 2], s.rot[qb + 3]); q.slerp(q1, u);
      m4.compose(p, q, s.scale); mesh.setMatrixAt(i, m4);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  CRE.swarm = creatureAdd(c);
}

// ---------------------------------------------------------------- Ink Shapeshifter
// One pool of ink, five forms. It lies dormant as the pool; when she comes near it rises into a form,
// holds it a while, and melts into the next. Each change is one of the twenty transition files, which
// hold the form it leaves, the form it becomes and the ink between; the form left standing at the end
// of one is the form the next begins with.
async function loadInk() {
  const P = CRE.P.ink, group = new T.Group(); group.name = 'violet-ink';
  group.position.set(P.x, landHeight(P.x, P.z) + 0.04, P.z);
  group.rotation.y = Math.atan2(-P.x, -P.z);                                   // turned toward the stones
  const c = { name: 'ink', group, see: 460, form: 'puddle', next: null, body: null, mixer: null, playing: 0, hold: 3, loading: false, changes: 0 };
  // Ink is black. The files give it a full white sheen, which this renderer turns into a pale bloom over the whole
  // surface under the moon; a trace of it is enough to catch the light along an edge.
  const tune = (scene) => scene.traverse((o) => { if (o.isMesh && o.material && o.material.sheen) { o.material.sheen = 0.05; o.material.envMapIntensity = 0.85; o.material.needsUpdate = true; } });
  const show = (scene, keep) => {                                              // put a loaded file in the pool's place, welded
    tune(scene);
    for (const root of scene.children.slice()) if (root.children.length) weldMeshes(root);
    if (c.body) freeObject(c.body);
    c.body = scene; group.add(scene);
    if (keep) for (const root of scene.children) root.visible = root === keep;
  };
  const first = await loadGLB('./models/shapeshifter/forms/puddle.glb');
  tune(first.scene); weldMeshes(first.scene);
  c.body = first.scene; group.add(first.scene);

  c.change = (to) => {
    if (c.loading || c.playing > 0 || to === c.form) return false;
    c.loading = true; c.next = to;
    loadGLB('./models/shapeshifter/transitions/' + c.form + '_to_' + to + '.glb').then((g) => {
      show(g.scene, null);
      c.mixer = new T.AnimationMixer(g.scene);
      let longest = 0;
      for (const clip of g.animations) { const a = c.mixer.clipAction(clip); a.setLoop(2200 /* once */, 1); a.clampWhenFinished = true; a.play(); longest = Math.max(longest, clip.duration); }
      c.playing = longest; c.rising = g.scene.children.find((r) => r.name.toLowerCase() === 'ink' + to) || null;
      c.loading = false;
    }).catch((e) => {
      // without the transition, take the form itself
      warn('ink transition not loaded', e);
      loadGLB('./models/shapeshifter/forms/' + to + '.glb').then((g) => { tune(g.scene); weldMeshes(g.scene); if (c.body) freeObject(c.body); c.body = g.scene; group.add(g.scene); c.form = to; c.mixer = null; c.loading = false; c.hold = lerp(P.hold[0], P.hold[1], Math.random()); })
        .catch((e2) => { warn('ink form not loaded', e2); c.loading = false; c.hold = 20; });
    });
    return true;
  };
  c.update = (dt, t) => {
    const f = G.flight, d = Math.hypot(f.position.x - P.x, f.position.z - P.z);
    if (c.playing > 0) {
      c.mixer.update(dt); c.playing -= dt;
      if (c.playing <= 0) {                                                    // the change is done: only the new form is left standing
        c.form = c.next; c.changes++;
        if (c.rising) for (const root of c.body.children.slice()) if (root !== c.rising) freeObject(root);
        c.hold = lerp(P.hold[0], P.hold[1], Math.random());
      }
      return;
    }
    if (c.loading) return;
    c.hold -= dt;
    if (c.form === 'puddle') { if (d < P.wake && c.hold <= 0) c.change(INK_FORMS[Math.floor(Math.random() * INK_FORMS.length)]); return; }
    // awake: it turns, slowly, to keep her in front of it
    group.rotation.y = dampAngle(group.rotation.y, Math.atan2(f.position.x - P.x, f.position.z - P.z) + (c.form === 'cat' || c.form === 'whale' ? Math.PI / 2 : 0), 0.5, dt);
    if (c.hold > 0) return;
    if (d > P.sleep) c.change('puddle');
    else { const others = INK_FORMS.filter((n) => n !== c.form); c.change(others[Math.floor(Math.random() * others.length)]); }
  };
  CRE.ink = creatureAdd(c);
}

function updateCreatures(dt) {
  if (!CRE.list.length) return;
  const cam = G.camera.position, t = UP.clock;
  for (const c of CRE.list) {
    const d = Math.hypot(cam.x - c.group.position.x, cam.z - c.group.position.z);
    if (c.update) { try { c.update(dt, t); } catch (e) { warn('creature ' + c.name, e); c.update = null; } }
    c.group.visible = d < Math.min(c.see, CRE.P.see);
  }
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
    defines: { SKY_OCTAVES: 3, STORM_STEPS: UP.tier.stormSteps },
    uniforms: Object.assign({
      tScene: { value: sceneRT.texture }, tDepth: { value: depthTex },
      uInvProj: { value: new T.Matrix4() }, uCamWorld: { value: new T.Matrix4() }, uCamPos: { value: new T.Vector3() },
      uNear: { value: 0.1 }, uFar: { value: 1000 }, uHaze: { value: P.haze },
      uMist: { value: new T.Vector4(P.mistDensity, P.mistBase, P.mistHeight, 0) },
      uDof: { value: new T.Vector2(4, 0) },
    }, SKY.uniforms, STORM.uniforms),
    vertexShader: vs,
    fragmentShader: /* glsl */ `
      ${SKY_GLSL}
      ${SNOW_GLSL}
      uniform vec4 uStorm; uniform vec3 uStormScroll;      // density per metre, top, softness of the top, gust; billow scroll (xy), how deep in it the camera is (z)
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

        // the storm: a bank of cloud and blown snow standing in the high basin. Walk the part of this ray
        // that lies inside it, in short steps near the eye and long ones far off.
        {
          vec2 sc = uCamPos.xz - SNOWF_C;
          float cylR = SNOWF_R * 1.95, qa = dot(wd.xz, wd.xz), qb = dot(sc, wd.xz), qc = dot(sc, sc) - cylR * cylR;
          float t0 = 0.0, t1 = -1.0;
          if (qa > 1e-6) { float disc = qb * qb - qa * qc; if (disc > 0.0) { float sq = sqrt(disc); t0 = (-qb - sq) / qa; t1 = (-qb + sq) / qa; } }
          else if (qc < 0.0) t1 = 1.0e5;
          float lid = uStorm.y + 50.0;
          if (wd.y > 1e-4) t1 = min(t1, (lid - uCamPos.y) / wd.y); else if (wd.y < -1e-4) t0 = max(t0, (lid - uCamPos.y) / wd.y);
          t0 = max(t0, 0.0); t1 = min(t1, dist);
          if (t1 > t0) {
            // sample near the middle of each step: the steps slide smoothly from pixel to pixel, so a little
            // jitter is enough to hide them and not enough to show as grain on the snow
            float jit = 0.5 + 0.1 * (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5);
            float span = t1 - t0, trans = 1.0; vec3 acc = vec3(0.0);
            float toMoonS = max(dot(wd, uMoonDir), 0.0);
            float front = smoothstep(-0.3, 0.5, -dot(wd, uMoonDir)) * (1.0 - 0.9 * uStormScroll.z);      // from outside, with the moon behind us, we see its lit face
            vec3 deepCol = vec3(0.052, 0.061, 0.090), litCol = vec3(0.165, 0.190, 0.265) + vec3(0.10, 0.11, 0.14) * pow(toMoonS, 3.0);
            for (int i = 0; i < STORM_STEPS; i++) {
              float u0 = float(i) / float(STORM_STEPS), u1 = float(i + 1) / float(STORM_STEPS);
              float ta = t0 + span * u0 * u0, tb = t0 + span * u1 * u1;
              vec3 p = uCamPos + wd * mix(ta, tb, jit);
              float stepLen = tb - ta;                                                                   // long steps read the billows blurred to their own length
              vec4 nz = textureLod(uNoise, p.xz * 0.0023 + uStormScroll.xy, log2(max(stepLen * 0.29, 1.0)));
              float n = nz.r;
              float s = snowAt(p.xz + (nz.rg - 0.5) * 170.0);                                            // its edge is ragged, and drifts
              if (s > 0.002) {
                float n2 = textureLod(uNoise, p.xz * 0.011 + p.y * 0.007 + uStormScroll.xy * 4.0, log2(max(stepLen * 1.4, 1.0))).g;
                float top = uStorm.y * (0.42 + 0.58 * s) + 95.0 * (n - 0.5);                          // it heaps up in places and sags in others
                float body = s * s * (1.0 - smoothstep(top - uStorm.z, top, p.y)) * (0.5 + 1.0 * n2);
                float a = 1.0 - exp(-uStorm.x * body * stepLen);
                float high = clamp((p.y - (top - 2.2 * uStorm.z)) / (2.2 * uStorm.z), 0.0, 1.0);     // the top of the bank has the moon on it
                float up = clamp((p.y - 30.0) / max(top - 30.0, 1.0), 0.0, 1.0);                        // brighter toward its head than its foot
                acc += trans * a * mix(deepCol, litCol, max(high * (0.4 + 0.6 * n2), front * trans * (0.45 + 0.55 * up) * (0.8 + 0.4 * n2)));
                trans *= 1.0 - a;
                if (trans < 0.015) break;
              }
            }
            col = col * trans + acc;
          }
        }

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
    params: { BIRD, BP, FLAP, FLY, FP, CAM, AP, AUD, SKY, LAND, LP, POST, GOV, UP, FOE, AIM, SUM, DRG, STORM, CRE },
    game: g, worldCheck, landHeight, snowAt, world: WORLD,
    // put the camera anywhere (null to give it back)
    photo(pos, look) { g.photo = pos ? { pos: new T.Vector3(pos[0], pos[1], pos[2]), look: new T.Vector3(look[0], look[1], look[2]) } : null; },
    foes() { return FOE.list.map((f) => ({ id: f.id, alive: f.alive, mode: f.mode, x: +f.x.toFixed(2), y: +f.y.toFixed(2), z: +f.z.toFixed(2), yaw: +f.yaw.toFixed(2), speed: +f.speed.toFixed(2), scale: +f.scale.toFixed(2) })); },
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
    // what a device that refuses the custom shaders gets (for testing that path)
    fallback() { fallbackGraphics(); return !!UP.graphicsFallback; },
    // the wyrm: make it do a move now (lances, wheels, dragonflies, cage, bird, sword, shatter), and how it stands
    wyrm(name) {
      if (!DRG.ready) return 'not ready';
      if (name === 'shatter') { dragonShatter(); return 'shatter'; }
      if (DRG.move) { wyrmAbort(DRG.move); DRG.move = null; }
      const make = WYRM_MOVES[name], m = make && make();
      if (m) { DRG.move = m; DRG.everMoved = true; return m.name; }
      return null;
    },
    wyrmInfo() {
      const modes = [0, 0, 0, 0, 0]; let bad = 0;
      for (const p of DRG.pane) { modes[p.mode]++; for (let k = 0; k < 9; k++) if (!isFinite(p.v9[k])) bad++; }
      return { ready: DRG.ready, mood: DRG.mood, move: DRG.move && DRG.move.name, modes, bad, frozen: DRG.frozen, shatter: +DRG.shatter.toFixed(2), latFade: +DRG.latFade.toFixed(2), x: +DRG.x.toFixed(1), z: +DRG.z.toFixed(1), stats: DRG.stats, panes: DRG.pane.length };
    },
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
      for (const e of spec.hisses || []) playHiss(kit, e.at, e.dur, e.s, e.pan || 0);
      for (const e of spec.strikes || []) playStrike(kit, e.at, e.s, e.kind || 'viper');
      for (const e of spec.deaths || []) playFoeDeath(kit, e.at, e.s);
      for (const e of spec.locks || []) playLock(kit, e.at);
      for (const e of spec.casts || []) playStockCast(kit, e.at, e.kind);
      for (const e of spec.glass || []) playGlass(kit, e.at, e.g, e.s, e);
      if (spec.wind && spec.wind.length) { buildWind(kit); for (const w of spec.wind) { setWind(kit, w.at, w.v, w.at, w.low); setStorm(kit, w.at, w.storm || 0, w.gust === undefined ? 0.5 : w.gust, w.at); } }
      Object.assign(AP, keep);
      const buf = await ctx.startRendering();
      const enc = (f32) => { const u8 = new Uint8Array(f32.buffer, f32.byteOffset, f32.byteLength); let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(s); };
      return { sr, n: buf.length, left: enc(buf.getChannelData(0)), right: enc(buf.getChannelData(1)) };
    },
  };
  if (window.__violet) window.__violet.up = api; else window.__violetUp = api;
}

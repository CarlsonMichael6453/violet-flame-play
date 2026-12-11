# A real liquid simulation for the Ink Shapeshifter

> Paths in this guide (`src/…`, `public/…`, `test/…`, `docs/…`, `lab/…`) refer to
> the planet's **source project** (`violet-flame-planet`), which is not in this
> repo. The built planet game is in `planet/` here; play it at
> https://carlsonmichael6453.github.io/violet-flame-play/planet/ — the liquid test
> page (`lab/liquid.html` in the source) is live at
> https://carlsonmichael6453.github.io/violet-flame-play/planet/lab/liquid.html

How to turn the shapeshifter at the Ink Pool from the current **living ink**
(a shape morph) into **real liquid**: ink with weight and momentum that
sloshes, splashes, drips and pools by physics, and still rises into the
horse, the bird, the whale and the cat.

Written December 2026 for Violet Flame (KoiFlame Studios). Facts about
browsers and libraries are as of then. Numbers marked *starting point* are
untested guesses to tune from, not measured values.

---

## The short version

1. **Simulate with MLS-MPM on the GPU using WebGPU compute shaders.** It is
   the method behind the best browser fluid demos (WebGPU-Ocean, WaterBall,
   Splash), it needs no neighbour search, and three.js ships an MLS-MPM
   example (`webgpu_compute_particles_fluid`) to start from.
2. **Steer the liquid into each form with a control force** built from the
   distance fields already baked in `public/models/shapeshifter/ink/ink-sdf.bin.gz`:
   a pull toward and into the target shape, plus damping near it. That is a
   published technique (geometric potential fields, Hong & Kim 2004;
   potential + feedback forces for fast-changing targets, Shi & Yu 2005).
   Everything else — the collapse, the drips, the pooling, the splashes when
   Shion flies through — is physics.
3. **Physics for the bulk, the baked shape for the fine detail.** Feathers,
   whiskers, gills and teeth are thinner than any affordable particle; blend
   the target's distance field into the surface where the liquid has arrived.
4. **Draw it with the raymarcher that already exists** (`src/creatures/inkfield.ts`),
   using the simulation grid's density instead of a baked shape — or with
   screen-space fluid rendering if drops look too soft.
5. **Simulate only while it moves.** When a form has settled, hand over to
   today's living ink (no simulation cost while it holds) and wake the
   simulation when it changes or Shion disturbs it.
6. **Keep today's living ink as the fallback** for browsers without WebGPU
   and slow phones, and the melt clips on Low — the mode switching, the
   frame-time watch and the quality wiring are already in `shapeshifter.ts`.

The one big decision is how WebGPU fits a game that currently draws with
WebGL2 — see *The big decision* below.

---

## 1. What "real" means here

Today's living ink is a **morph**: each frame the shader blends two baked
shapes with flowing fronts, drips and noise. It looks liquid but nothing
has mass; it cannot splash, slosh, react to Shion, or pour differently twice.

A real liquid is **a few thousand to tens of thousands of particles** that
carry mass and velocity. Pressure keeps their volume, viscosity makes them
thick and stringy, gravity pulls them down, the ground stops them, and they
merge and split on their own.

A real liquid will never form a horse by itself. Films and research make
liquids hold shapes with **control forces**: a force field derived from the
target shape that pulls the liquid into it, plus damping so it settles
instead of wobbling forever. The liquid still moves like a liquid on the
way — overshooting, sagging, splashing — because the solver does the rest.

---

## 2. The big decision: WebGPU, and how it meets a WebGL2 game

Particle fluids at this size need **compute shaders**: the key step
scatters every particle's mass and momentum onto a grid with atomic adds.
WebGL2 has no compute shaders; **WebGPU** does.

**Where WebGPU runs** (web.dev, November 2025): Chrome and Edge on desktop
(113+), Chrome on Android 121+ on Android 12+ with Qualcomm/ARM GPUs,
Safari 26 on iOS, iPadOS and macOS 26, Firefox 141+ on Windows and 145+ on
Apple-silicon Macs. Firefox on Android and Linux were still in progress.
So most current phones have it; some players won't — they keep the living ink.

**The catch:** the game draws with three.js `WebGLRenderer` and a lot of
hand-written GLSL (terrain, sky, water, scatter, the living ink, and
several `onBeforeCompile` hooks). Three ways forward:

| Route | What it is | For | Against |
|---|---|---|---|
| **A. Port to WebGPURenderer** | Move the whole game to three's `WebGPURenderer` and rewrite the custom shaders in TSL (three's node shading language). The fluid is then compute nodes in the same renderer, sharing depth, fog and lights. | Cleanest result; unlocks other compute effects; follows three's own fluid example. On browsers without WebGPU, `WebGPURenderer` falls back to WebGL2 for drawing. | Biggest job: every custom shader is ported. Compute fluids do **not** run on that WebGL2 fallback (the three example is WebGPU-only), so the fallback creature must be the living ink ported to TSL. |
| **A2. WebGPU sim, WebGL2 draw** | Run only the simulation in a separate WebGPU device (an `OffscreenCanvas`), write the density grid into a 2D atlas image there, hand it to the WebGL2 game as an `ImageBitmap` each frame, and raymarch it in the existing ink renderer. | No engine port. The current renderer, shading and fallbacks stay as they are. | Untested idea: whether that copy stays on the GPU or round-trips through the CPU depends on the browser. **Spike-test it on the target phones first.** One frame of latency. |
| **B. WebGL2 GPGPU** | Keep WebGL2 and fake compute with fragment-shader passes: particles in float textures, the scatter done by drawing points into a grid atlas with additive blending (David Li's *Fluid Particles* runs PIC/FLIP this way in WebGL). | Works on every device the game already runs on. | Lower particle counts; float blending is patchy on phones and half floats lose precision; many passes; fiddly. |
| **C. Bake offline in Blender** | Mantaflow FLIP with a **guide** effector (an animated mesh whose velocity steers the fluid), exported as meshes per frame. | Film-quality liquid, zero runtime cost. | 20 changes × ~5 s of liquid meshes is hundreds of MB, it can't react to Shion, and it plays the same every time. Good for a trailer, not for the web game. |

**Recommendation:** build the simulation first as a **standalone WebGPU
page** (Phase 1 below) and measure it on the phone you play on. If it holds
up, try **A2** — it is the least disruptive. Move to **A** when you want
WebGPU for more than the ink. Use **B** only if WebGPU on your players'
phones turns out to be a problem.

---

## 3. The simulation: MLS-MPM

**MLS-MPM** (Moving Least Squares Material Point Method, Hu et al.,
SIGGRAPH 2018) keeps the fluid as particles but does the physics on a
background grid each step. Because particles only talk to grid nodes, there
is **no neighbour search** — the slow part of SPH. matsuoka-601's
WebGPU-Ocean reports around 100,000 particles in real time on integrated
graphics this way, and up to 300,000 on mid-range GPUs.

**One substep:**

1. **Clear the grid.**
2. **Particle → grid (P2G).** Each particle adds its mass and momentum to
   the 3×3×3 grid nodes around it with quadratic B-spline weights,
   including its affine velocity term (APIC). WebGPU atomics are integers,
   so encode floats as fixed point (multiply, round, `atomicAdd`).
3. **Pressure and viscosity.** From the grid mass, estimate each particle's
   density; compute pressure from an equation of state (stiffer = less
   squishy) and a viscous stress from its velocity gradient; scatter the
   resulting forces back to the grid. nialltl's MPM guide walks through
   exactly this fluid model with code.
4. **Grid update.** Velocity = momentum ÷ mass. Add gravity and the
   **control forces** (section 4). Apply boundaries: the ground (no velocity
   into it, some friction) and the walls of the simulation box.
5. **Grid → particle (G2P).** Each particle gathers its new velocity and
   affine term from the same 27 nodes, then moves.

**Size it to the creature, in the creature's own frame** (like the living
ink's raymarch box, which is fitted to the forms on show). Simulate in the
local frame of the pool — never in world units 15 km from the planet's
centre, where floats lose precision.

| | Phone (Medium) | Desktop (High) |
|---|---|---|
| Grid cell | 0.32 m | 0.24 m |
| Particle spacing (≈ 2 per cell per axis) | 16 cm | 12 cm |
| Active particles | up to ~12,000 | up to ~32,000 |
| Grid for a bird↔whale change (~22 × 10 × 22 m) | ~70 × 32 × 70 = 157k cells | ~92 × 42 × 92 = 355k cells |
| Substeps per frame | *starting point* 2–4 | *starting point* 4 |

**Ink, not water:** high viscosity, a soft equation of state (a little
jelly), and gravity you can lower below 9.81 m/s² for a heavier, slower look.
Clamp particle speeds, and if it explodes, use more substeps or lower the
stiffness before anything else.

**Start from:** three.js `examples/webgpu_compute_particles_fluid.html`
(MLS-MPM in TSL compute: atomics, structs, nested loops) and
matsuoka-601's WebGPU-Ocean / WaterBall source (MLS-MPM in raw WebGPU, with
screen-space rendering).

---

## 4. Steering the liquid into a form

### The control force

Every form is already baked as a signed distance field: `d(x)` in metres,
negative inside. Upload the five grids as 3D textures the compute pass can
sample (8-bit, filterable), and get the direction `n(x)` from central
differences.

Apply it **to the creature's own particles** (the first *n* of them, enough
to fill the form), in the grid→particle step — not on grid nodes, which
would drag the whole pool in (the lab learned this the hard way). The baked
distances stop at ±0.6 m, so extend them first with a distance transform:

```
d  = sdf_target(x)                 // metres, + outside
n  = normalize(grad sdf_target(x))
// Pull: toward and into the shape (a geometric potential, Hong & Kim 2004)
a  = -k_pull * clamp(d + skin, 0, d_max) * n
// Settle: damp velocity near and inside the shape (feedback, Shi & Yu 2005)
w  = 1 - smoothstep(0, 0.6, d)     // 1 inside, 0 beyond 60 cm outside
a += -k_damp * w * v
v += a * dt
```

`skin` (~0.1 m) keeps pulling particles a little inward so the surface
stays full. *Starting points:* `k_pull` 30–60 s⁻², `d_max` 1.5 m,
`k_damp` 4–8 s⁻¹. Too strong and it looks like a rigid statue; too weak and
it sags into a blob.

### The amount of ink differs between forms

Measured from the baked grids (as drawn today, with the 7 cm thickening):

| Form | Volume | Particles at 12 cm | at 16 cm |
|---|---|---|---|
| cat | 2.0 m³ | 1,200 | 500 |
| puddle | 3.9 m³ | 2,300 | 1,000 |
| horse | 10.3 m³ | 6,000 | 2,500 |
| bird | 26.5 m³ | 15,400 | 6,500 |
| whale | 95.4 m³ (46 hollow) | 55,000 (27,000 hollow) | 23,000 (11,000 hollow) |

A real liquid conserves volume; a cat and a whale can't be the same ink.
Two tricks, both hidden by the pool:

- **Hollow forms:** fill only a skin ~25 cm thick. Nobody sees inside the
  whale; its ink halves (95 → 46 m³).
- **The pool is a reservoir:** keep a fixed budget of particles. Particles
  the current form doesn't need sink into the pool and are switched off
  (not simulated, not drawn); a bigger form switches them back on at the
  pool's surface as it rises.

### Fine detail

At 12–16 cm spacing, feathers, whiskers, gills, teeth and the cat's thin
silhouette can't exist as liquid. Let the physics carry the bulk and the
motion, and let the baked shape carry the detail: when rendering, blend in
the target form's distance field **where the liquid has arrived** (enough
density near that part of the surface, and slow). The detail then appears
as the ink fills the form and is the first thing to go when it melts.

### Eyes

Keep the glowing eyes as today: fixed to the target form, fading out as it
melts and in as the new form settles. Or pin each eye to its nearest
particle during the melt so it rides the flow down into the pool.

---

## 5. The choreography, now driven by physics

The living ink's phases map straight onto forces:

| Phase | Forces |
|---|---|
| **Hold** | Control on (pull + damp), gravity on. It stands as a wobbling liquid sculpture. Shion's wingbeats and flybys push grid nodes near her, so it ripples and splashes for real. |
| **Melt** | Ramp `k_pull` to 0 over ~0.5 s and keep gravity: the form genuinely collapses and runs into the pool. Raise viscosity briefly for stringy drips. |
| **Gather** | A force toward the pool's centre (and slightly up) heaps the ink into the mound. |
| **Rise** | Switch the target to the new form. Apply the pull only below a rising height (`y < level(t)`), with lower gravity, so it climbs out of the pool from the bottom; damping holds what has arrived. |
| **Settle** | Full control and damping. When the ink's kinetic energy stays low for about a second, **freeze**. |

**Freeze and wake.** A frozen form costs nothing to simulate: draw it with
today's living ink (the same baked shape) and stop the solver. Cross-fade
the two surfaces in the raymarcher over ~0.3 s so the handover doesn't pop.
Wake the solver for the next change, or when Shion comes within a few
metres or lands on it.

---

## 6. Drawing it

### Option 1 — density raymarch (reuses the living ink)

The grid's mass per cell already is a density field. Copy it into a 3D
texture (blur it once, 3×3×3), and in `inkfield.ts` replace the baked-shape
field with "density minus a threshold". Density is not a distance, so
march in fixed steps of half a cell and refine the hit with a few
bisection steps. Everything else stays: the fitted box, the lacquer
shading (moon highlight, sky reflection, Fresnel, sheen), the eye glow,
fog and depth writes. Splash renders its shadows by raymarching the same
kind of density grid. Coarse cells make small drops blobby; the detail
blend (section 4) restores held forms.

### Option 2 — screen-space fluid rendering

What WebGPU-Ocean, WaterBall and Splash use: draw each particle as a sphere
impostor into a depth map, smooth the depth (bilateral filter, or the
**narrow-range filter** of Truong & Yuksel 2018), rebuild normals from the
smoothed depth, shade, and composite with the scene's depth. The ink is
opaque, so the thickness and refraction passes water needs can be skipped.
WaterBall renders at half the window size to save time. Sharper drops and
sheets than Option 1, more passes.

**Recommendation:** start with Option 1; switch to Option 2 if drops and
splashes look too soft.

---

## 7. Budget and safety rails

- **Phones:** aim for ≤ 2–3 ms of GPU time for the ink; ≤ ~12k active
  particles; render at half resolution. **Desktop:** up to ~32k particles.
- **Simulate only near the pool** (within ~150 m) and only while moving;
  frozen forms use the living ink.
- **Keep the frame-time watch** already in `Shapeshifter.watchCost()`: if
  the liquid drags a device under ~40 fps, drop to the living ink.
- **Fixed-point atomics overflow** if the scale is too big: choose a scale
  per quantity, clamp, and test with every particle piled into one cell.
- **Leaks:** clamp particles 2–3 cells inside the box.
- **Device limits:** read the adapter's limits (storage buffer size,
  workgroup size) — phones are tighter than desktops.
- **Device loss:** WebGPU devices can be lost on phones (backgrounding,
  memory pressure); fall back to the living ink and rebuild later.
- **Not bit-identical across GPUs** (atomic order differs). Fine for visuals;
  don't use the liquid for gameplay that must match between players.

---

## 8. Build plan

Each phase ends with a check before the next starts.

**Phase 0 — real ripples in the pool. ✓ Built (December 2026),**
`src/creatures/ripples.ts`. A 128×128 height field over 12 m, stepped on
the CPU at 60 Hz and handed to the living ink as a half-float texture that
lifts the ink near the ground. Drips landing, ink pouring in as a form
melts, the mound boiling, a ring when a form lands, a few ambient drops and
Shion flying low all disturb it. What it took:
- A single push in a plain wave equation only spreads as a soft dip. Drops
  now *ring* for ~0.6 s (three cycles under a smooth window: no net push),
  and a small restoring term turns long waves into trains of rings.
- On black ink at night, small ripples are nearly invisible. The ink now
  mirrors a bright horizon band and stars, and ripple crests catch a little
  of the horizon glow, so they read.
- An absorbing edge stops waves bouncing off the field's border; the
  simulation idles (no stepping, no upload) once the pool is calm.
*Check passed:* 10 simulated minutes of drops, changes and wakes stay
bounded (max 3.4 cm), ~0.12 ms a step + 0.03 ms upload on a desktop CPU.
On Low quality (melt clips) there are no ripples.

**Phase 1 — standalone WebGPU prototype. ✓ Built (December 2026),**
`lab/liquid.html` (raw WebGPU and WGSL, no libraries; it loads
`ink-sdf.bin.gz` from beside it, `../models/…` or `../public/models/…`).
MLS-MPM ink in a 22 × 9.6 × 22 m box; 4k–64k particles (more particles =
finer ink: 21 cm at 4k, 13.5 cm at 16k, 8.5 cm at 64k); all five forms;
melt → gather → rise → hold; a "Fly through" that splashes it; FPS, CPU and
GPU time (where the browser has timestamp queries), max speed,
non-finite-particle resets, and a 10-minute soak test. What it taught:
- **The baked distances stop at ±0.6 m** — enough to draw with, but beyond
  that the pull has no direction. The lab extends them on load with an
  exact Euclidean distance transform (under 0.1 s a form).
- **Steer only the creature's particles, per particle** (in grid→particle),
  not on grid nodes: otherwise all the ink is pulled into the form and the
  surplus circulates as a fountain.
- **The reservoir works:** spare particles sink away once they are down in
  the pool and come back up when a bigger form needs them — gradually, and
  light at first (mass grows with size); all at once crowds the pool and
  explodes.
- **A held form carries ~85% of its own weight**, or thin legs can't hold a
  body up; it is still liquid (it sags, wobbles, splashes).
- **The whale is a 20–25 cm skin.** The ink totals ~40 m³ so that skin fits.
- Stable in every headless run (software GPU, so no speed numbers): no
  resets; 2–4 m/s when holding, up to ~20 m/s when something flies through.
*Check (yours):* open it on your phone, run the soak test at 8k, 16k and
32k, and note the frame rate and resets.

**Phase 2 — control and choreography.** Control forces, all 20 changes,
the reservoir, hollow whale, freeze/wake.
*Check:* every change reaches its form in 4–6 s and settles; volume stays
plausible; it freezes when still.

**Phase 3 — rendering.** Density raymarch in the ink renderer, detail
blend, eyes, the freeze cross-fade.
*Check:* side-by-side with today's living ink in the same shots, captured
headless with the `?debug` hooks (section 9).

**Phase 4 — into the game.** Pick route A2 or A from the Phase 1 numbers.
Add `'liquid'` as a third mode in `Shapeshifter` (High, WebGPU devices);
living ink stays for the rest, clips on Low.
*Check:* the existing headless life test (wake, hold, change, leave,
quality switch mid-change, frame-time fallback) passes in all three modes.

**Phase 5 — play.** Shion's wind on the ink, splashes when she flies
through, splash sounds, maybe perching on the held whale.

---

## 9. What already exists in this project

- `public/models/shapeshifter/ink/ink-sdf.bin.gz` and `test/bake-ink-sdf.py`
  — the five forms as distance fields: the control targets and the detail.
- `src/creatures/inkfield.ts` — the raymarcher, shading, eyes, fitted box,
  drips and choreography timing.
- `src/creatures/shapeshifter.ts` — states (dormant, holding, changing),
  quality modes, preloading, the frame-time watch, the three-quarter turn
  toward Shion.
- `?debug` in the URL exposes `window.__vf`: the `shapeshifter`, fixed-step
  `pause()` / `step(dt)` / `resume()`, a fixed camera (`view(pos, target)`)
  and `showShion(false)` — enough to film every change frame by frame in
  headless Chrome.

---

## 10. References

Simulation
- Y. Hu et al., *A Moving Least Squares Material Point Method with Displacement Discontinuity and Two-Way Rigid Body Coupling*, SIGGRAPH 2018 — https://yzhu.io/publication/mpmmls2018siggraph/
- nialltl, *MPM guide* (MLS-MPM fluids, step by step, with code) — https://nialltl.neocities.org/articles/mpm_guide
- M. Müller et al., *Particle-Based Fluid Simulation for Interactive Applications* (SPH), SCA 2003 — https://matthias-research.github.io/pages/publications/sca03.pdf

Making liquids hold shapes
- J.-M. Hong and C.-H. Kim, *Controlling fluid animation with geometric potential*, Computer Animation and Virtual Worlds 2004 — https://doi.org/10.1002/cav.17
- L. Shi and Y. Yu, *Taming Liquids for Rapidly Changing Targets*, SCA 2005
- N. Thürey et al., *Detail-Preserving Fluid Control*, SCA 2006 — https://infoscience.epfl.ch/record/149341/files/thuerey_2006_DPF.pdf

Rendering
- NVIDIA, *Direct3D Effects* (screen-space fluid rendering), GDC 2010 — https://developer.download.nvidia.com/presentations/2010/gdc/Direct3D_Effects.pdf
- N. Truong and C. Yuksel, *A Narrow-Range Filter for Screen-Space Fluid Rendering*, i3D 2018 — https://www.cemyuksel.com/research/papers/narrowrangefilter.pdf

Browser examples and write-ups
- three.js, *webgpu - compute fluid particles* (MLS-MPM in TSL) — https://threejs.org/examples/webgpu_compute_particles_fluid.html
- matsuoka-601, *WebGPU Fluid Simulations: High Performance & Real-Time Rendering* (Codrops, 2025) — https://tympanus.net/codrops/2025/02/26/webgpu-fluid-simulations-high-performance-real-time-rendering/
- WebGPU-Ocean — https://github.com/matsuoka-601/webgpu-ocean · WaterBall — https://github.com/matsuoka-601/waterball
- David Li, *Fluid Particles* (PIC/FLIP in WebGL) — https://github.com/dli/fluid

Platform
- web.dev, *WebGPU is now supported in major browsers* (November 2025) — https://web.dev/blog/webgpu-supported-major-browsers
- Blender manual, fluid effectors (Guide type) — https://docs.blender.org/manual/en/4.3/physics/fluid/type/effector.html

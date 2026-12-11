# Violet Flame

Play: https://carlsonmichael6453.github.io/violet-flame-play/

by KoiFlame Studios LLC

## What is in this repo

This repo holds the built game only; the source project is not here.

- `assets/index-*.js` — the game bundle (three.js and the game, minified).
- `assets/shion-upgrade-*.js` — a readable add-on module (December 2026): a bigger
  Shion, wingbeat sound tied to her real wing strokes, the flight model, steering
  that turns the way you push, the sky, the land (moor, lake, pass and storm), the
  crawlers, the aim, the summons' attack, the dragon, the snow princess and her fire,
  the other creatures' looks, and the fog/focus/grade passes. It attaches to the
  running game from outside. Its header comment explains how, section by section.
- `models/dragon.glb` — the dragon sculpture the add-on animates.
- `models/yuki-onna.glb`, `models/pink-smoke-fish.glb`, `models/shard-swarm.glb`,
  `models/shard-single.glb`, `models/shapeshifter/` — the bundle creatures above.
- `planet/` — **the round planet**, a separate game built from its own source project
  (not in this repo): `planet/index.html`, `planet/assets/index-*.js` (three.js and the
  game, minified), `planet/models/`, `planet/hdri/`. Play:
  https://carlsonmichael6453.github.io/violet-flame-play/planet/
- `planet/lab/liquid.html` — the WebGPU liquid-ink test page (real liquid ink: thousands
  of particles rising into the planet's forms; frame rate and a 10-minute soak test). Open:
  https://carlsonmichael6453.github.io/violet-flame-play/planet/lab/liquid.html
- `docs/planet-liquid-simulation.md` — how to make the planet's ink shapeshifter a real
  liquid simulation.

### The wider moor (December 2026, second update)

The map is five times as far across as it was: the edge is about 1 km from the first
stone instead of 210 m. One function gives the height of the land everywhere
(`landHeight` in the add-on, section 58); the game collides with it directly and the
graphics card draws from two maps baked from the same function at start-up.

- **The lake** lies toward the moon, south-west of the stones: shallows, reed beds,
  three islands, a perch stone on the largest island and one on the near shore.
- **The storm** stands the other way, north-east: a pass climbs between two tall gate
  stones into a high basin. Frost, snow, wind and falling snow all grow from one
  field (`snowAt`), so there is no line to cross. Snow-laden pines stand in the basin
  and she cannot fly through them. A perch stone stands inside.
- **A violet light** stands over the first stone and is drawn only from far away, as
  a way home (`LP.beacon` in section 60 sets its brightness; 0 removes it).
- **Crawlers**: giant roach-centipedes scurry among the stones as practice targets.
  They die when a summon reaches them and come back a few seconds later.
- **Aim**: hold F (or the Aim button on a phone). The camera closes in over her
  shoulder and locks on to the nearest crawler ahead; a summon cast while locked goes
  for it, and the camera follows the summon in and returns.
- **The dragon**: `models/dragon.glb` is a static sculpture with no skeleton. The
  add-on gives it a spine in code (section 49) and it roams the moor round the stones.
  It has since become the mirror wyrm (below).

### The creatures from the transfer bundle (December 2026, third update)

Four more models live on the moor. The add-on loads them with the game's own glTF
loader after the game has started (section 64), so they do not slow the start, and
each is drawn only from near enough to be seen.

- **Yuki-onna** (`models/yuki-onna.glb`) stands in the snow by the stone in the storm
  basin, facing whoever lands there. Her 266 parts are welded into 8 meshes.
  She has since become the snow princess (below), built in code; the file is kept
  but no longer drawn.
- **Pink Smoke Fish** (`models/pink-smoke-fish.glb`) glides round the largest island
  of the lake, playing its own five-second glide. It is drawn 2.2 times its file
  size, glows a little, and writes its depth where the smoke is dense so the lake
  mist lies behind it instead of across it.
- **Shard Swarm** (`models/shard-swarm.glb` for the hundred paths,
  `models/shard-single.glb` for the needle) drifts over the moor south-east of the
  stones, running through its shapes as one instanced mesh.
- **Ink Shapeshifter** (`models/shapeshifter/`) is a pool of ink north-west of the
  stones. It wakes when she comes within about 95 m, rises into the horse, bird,
  whale or cat, holds each form for 11 to 18 seconds, and goes back to the pool
  when she leaves. Each change plays one of the twenty transition files; the form
  files are the starting pool and the fallback if a transition will not load.

The Mirror Wyrm in the bundle is the same file as `models/dragon.glb`.

### The mirror wyrm (December 2026, fourth update)

The dragon is now a mirror wyrm three times its first size: about 110 m from tail to
head, a long snake of 528 triangular mirror panes held in a lattice of lead (section
49). Every pane is a shard of its own, so parts of it can leave the body and come back.

- **How it behaves.** It winds round the stones as a snake does. When Shion flies
  within about 260 m it hunts her: it keeps 55 to 100 m away, circles, rears its neck
  toward her height and fights. Within about 80 m of the first stone (the violet
  light) it leaves her alone.
- **Its moves** (section 49b). It never uses the same move twice running.
  - *Lances*: fourteen sharp panes from its neck fan out over its head and are thrown
    at her one after another. They stick in the ground, then fly home.
  - *Rose wheels*: three wheels of tail panes spin up like rose windows and fly out
    through her path and back, like boomerangs.
  - *Dragonflies*: the fin panes become up to twenty glass dragonflies that circle her
    and dart in.
  - *Mirror cage*: three hundred body panes form a sphere round her, close in, hold
    her for a moment and burst.
  - *The great glass bird*: the whole wyrm becomes a mirror raven about 90 m across,
    circles her and dives.
  - *The glass sword*: the whole wyrm becomes a sword 100 m long that stands, rings,
    lies flat at her height and sweeps through, then plunges into the ground and
    shatters.

  The two whole-body moves come only when it is whole, and at most once every 26 s.
- **Blows** do no damage; there is no health. A blow knocks her off her line, costs
  her speed and shakes the camera, and for 0.9 s nothing can hit her again.
- **Fighting back.** Aim (F) locks on to it from nearly twice as far as to a crawler.
  Each summon that reaches it knocks out the panes round the strike. Six strikes
  within 25 s shatter it: every pane falls and lies in the grass, and after about
  six seconds the glass flies back together.
- **Sound.** Each move has its own glass voice (rings, chimes, whirring, a chord as the
  cage seals), made in code like the wingbeats, and it fades with distance.
- **Drawing.** The panes are one instanced mesh moved on the processor; the lattice is
  one skinned mesh on 53 spine bones. Moving all of it took under 1 ms a frame on
  average on the test machine, with peaks of 2 to 3 ms while the whole body changes
  shape; a phone will take longer.
- **Testing.** In the browser console, `__violet.up.wyrm('lances')` forces a move
  (`wheels`, `dragonflies`, `cage`, `bird`, `sword`, or `shatter`), and
  `__violet.up.wyrmInfo()` reports where the panes are.

### The snow princess (December 2026, fifth update)

Yuki-onna is now the snow princess, built in code (section 65) rather than loaded from
her block model. She stands 2.2 m tall in a white shiromuku kimono with a train, long
furisode sleeves that hang from her arms whatever they do, an obi tied in a butterfly
bow, white hair to below her hips that moves in the wind, and eyes under real lids.

- **At peace.** She stands with her hands folded in the falling snow, with diamond dust
  glittering round her. Within about 70 m she opens her eyes and follows Shion.
- **The turn.** Fly within about 30 m of her, or strike her, and she turns. Her eyes
  fill with black from the pupil out, black runs down her face, ink rises through her
  white silk in veins, her hair lifts, she rises off the snow and fire starts in her
  palms. If Shion is within 75 m, the camera comes in close on her face and time
  slows for a moment.
- **Six stages of fire, coolest to hottest:** red, orange, yellow, white, blue, then
  deep purple. Summon strikes drive her from one stage to the next (2, 2, 3, 3 and 3
  strikes; 4 in the purple). Each new stage starts with a flare and a ring of the new
  colour, her moves come faster, and from the fifth stage on she sometimes throws two
  at once.
- **The prism.** After the blue stage she spins and for a few seconds throws every
  colour at once: five spiral streams, five rings, and five orbs juggled round her
  that meet over her head and burst. Then all of it turns deep purple, and she fights
  the last stage in purple fire.
- **Her moves** (section 65b). *Petals*: jets of flame in a slowly turning ring.
  *Lanterns*: fire-lanterns that gather round her and are sent after Shion one by
  one. *Stream*: a stream of flame from her hand that follows Shion a little late.
  *Ring*: arms crossed, then flung open, sending a wall of fire out across the snow.
  *Vortex*: a funnel of fire that rises round her and walks toward Shion. *Pillars*:
  the snow glows under Shion, then erupts in columns of fire. She starts with the
  first three; the ring joins in the second stage, the vortex in the third and the
  pillars in the fourth.
- **The fall.** Struck enough in purple, her fire dies in a burst of steam, the ink
  drains out of her and she settles to the snow at peace again. She cannot be woken
  for 40 s after that. If Shion flies more than 240 m away, she calms down without a
  fight.
- **Blows** do no damage, as with the wyrm: a burst of her fire knocks Shion off her
  line.
- **Fire** (section 66) is a cloud of small soft flames that noise reshapes every
  frame, coloured by temperature so that each flame's core is hotter and paler than
  its tips, with smoke, embers, heat shimmer and a flickering light on the snow. The
  graphics card works out where every particle is, so the whole fight took under
  0.4 ms of processor time a frame on the test machine. Phones draw fewer flames.
- **Testing.** In the browser console, `__violet.up.yuki('wake')` wakes her;
  `yuki('phase 4')`, `yuki('prism')`, `yuki('fall')`, `yuki('calm')` or a move name
  such as `yuki('vortex')` force the rest, and `__violet.up.yukiInfo()` reports her
  state.

The rest of the cast was brought up to match (sections 64b and 67):

- **Ink shapeshifter.** Each change is painted as a sumi-e painter would make it: the
  old form bursts into drops of ink that splash on the grass, brush strokes spiral up
  round it painting the new shape, the spilled ink runs back up into it, and a brushed
  ensō circle is left under the new form and dries away. The ink is wet lacquer, near
  black with a gloss coat and a violet-green sheen. Changes now play at 0.75 speed.
- **Shard swarm**: obsidian. **Smoke fish**: drifting smoke that thins at its edges
  and leaves a rose-smoke trail. **Crawlers**: lacquered chitin with fine grooves.
  **Vipers**: wet scales with an iridescent film. **Spirit foxes**: green foxfire
  burning along their three tails and trailing from their paws.

On a phone, pressing and holding a button no longer selects its text, opens the
long-press menu or flashes a grey box (a style rule in `index.html`).

### Steering

Left turns left: A, the Left arrow, the stick and the mouse all bank and turn Shion
the way they are pushed. "Invert horizontal" in the settings reverses the stick and
the mouse. Vertical starts inverted (pull back to climb). The base game steered the
other way round, so look settings saved before this change are reset to these
defaults once; after that the two switches stay as the player sets them.

### If the bundle is ever rebuilt from source

The bundle carries two small edits so that it loads the add-on before the game starts.
A fresh build will not have them, and the add-on will then stop loading without any
error (the stock game simply runs). Re-apply both, at the very end of the bundle:

1. Just before `const Ch=new av(Rh),` add a loader (minified names will differ in a new build):

   ```js
   const __vfBoot=g=>import("./shion-upgrade-XXXX.js")
     .then(m=>m.install(g,{THREE:{/* three.js classes by name */},tuning:It,heightAt:fs,/* … */}))
     .catch(e=>{console.warn("[violet] upgrade module not loaded; running the base game",e)});
   ```

2. Wrap the first call to `Ch.load(...)` so it waits for that:
   `__vfBoot(Ch).then(()=>Ch.load(...))`

The exact list of names the add-on expects is at the top of the add-on's `install()`
and in the `__vfBoot` line of the current bundle.

### Switches

- `?upgrade=off` — run the stock game, for comparison.
- `?gov=off` — keep every visual extra on even if the frame rate is low.
- `?quality=low|medium|high`, `?model=lod1|photoreal`, `?touch=1` — stock switches, unchanged.

### The round planet: dream world and living ink (December 2026)

- **A bigger dream world.** The planet is three times wider (15 km radius) and built
  as a realm made from dreams: streamed terrain, dream scatter, landmarks with
  beacons, rivers of light with wind streams and floating perch stones to hop
  between, and things to find. The zone markers stay.
- **The Ink Shapeshifter is living ink** on High and Medium quality: one liquid
  surface that flows from any form into any other (horse, bird, whale, cat), with
  drips, a boiling mound and eyes fading through the ink. Low quality uses the melt
  clips, smoothed and preloaded. The forms are baked as distance fields in
  `planet/models/shapeshifter/ink/ink-sdf.bin.gz`.
- **Next:** a real liquid simulation — see `docs/planet-liquid-simulation.md`.

### The round planet: pool ripples and the liquid lab (December 2026)

- **Real ripples in the Ink Pool** (High/Medium quality): a wave simulation under the
  pool. Drips, the melting and rising ink, a ring when a form lands and Shion flying
  low all make ripples; the ink now mirrors a horizon band and stars so they read at
  night.
- **The liquid lab** (`planet/lab/liquid.html`): real MLS-MPM liquid ink on WebGPU,
  outside the game — the first prototype from the guide. Needs a WebGPU browser
  (Chrome/Edge 113+, Chrome on Android 12+, Safari 26). Run its soak test on a phone.

### The round planet: game controllers (December 2026)

- **Controllers work in the planet game**: Xbox, PlayStation, Switch Pro and most
  Bluetooth pads, on a computer, Android or iPhone/iPad. Press any button on the open
  page; the game says CONTROLLER CONNECTED.
- Left stick / D-pad pitch and turn · A (✕) take off and flap · RT (R2) boost ·
  LT (L2) dive, analog · X (□) brake · LB/RB (L1/R1) or right stick roll ·
  B (○) land, or hop on a stone · Y (△) vipers · View zone labels · Menu shows the
  controls panel. Pitch follows the INVERT Y setting (On: pull back to climb).
- On a phone the touch buttons step aside while the controller is in use and come back
  when the screen is touched. Blows from creatures rumble the pad in Chrome and Edge.


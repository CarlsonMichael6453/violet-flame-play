# Violet Flame

Play: https://carlsonmichael6453.github.io/violet-flame-play/

by KoiFlame Studios LLC

## What is in this repo

This repo holds the built game only; the source project is not here.

- `assets/index-*.js` — the game bundle (three.js and the game, minified).
- `assets/shion-upgrade-*.js` — a readable add-on module (December 2026): a bigger
  Shion, wingbeat sound tied to her real wing strokes, the flight model, steering
  that turns the way you push, the sky, the land (moor, lake, pass and storm), the
  crawlers, the aim, the summons' attack, the dragon, and the fog/focus/grade
  passes. It attaches to the running game from outside. Its header comment explains
  how, section by section.
- `models/dragon.glb` — the dragon sculpture the add-on animates.
- `models/yuki-onna.glb`, `models/pink-smoke-fish.glb`, `models/shard-swarm.glb`,
  `models/shard-single.glb`, `models/shapeshifter/` — the bundle creatures above.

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

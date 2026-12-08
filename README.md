# Violet Flame

Play: https://carlsonmichael6453.github.io/violet-flame-play/

by KoiFlame Studios LLC

## What is in this repo

This repo holds the built game only; the source project is not here.

- `assets/index-*.js` — the game bundle (three.js and the game, minified).
- `assets/shion-upgrade-*.js` — a readable add-on module (December 2026): a bigger
  Shion, wingbeat sound tied to her real wing strokes, the flight model, steering
  that turns the way you push, the sky, moor, tarn and grass, and the
  fog/focus/grade passes. It attaches to the running game from outside. Its header
  comment explains how, section by section.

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

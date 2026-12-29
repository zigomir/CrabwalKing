# Story

In 2007 we were at `Metal Camp` and [Immortal](http://www.metal-archives.com/bands/Immortal/75)
show was really funny. Abbath (guitarist and singer) had this crab-walking movement.
My friend suggested me to do a game for it. This is not a game, but I hope it's still funny.

## Browser build

Run `./build.sh` first, then `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and open
http://127.0.0.1:8000/. Press any key to start the music. Left and right walk,
up raises horns and triggers the crowd, and down toggles a slam.

To rebuild `crab.wasm` from `game.blood`, run `./build.sh` with Blood and
wasm-ld (Homebrew package `lld`) installed. Blood handles input, animation
and stage layout. JavaScript loads assets, plays audio and draws the canvas.

Pushes to `blood-wasm` build the game with Blood 0.0.26 and deploy it to
GitHub Pages. The generated WebAssembly stays out of Git.

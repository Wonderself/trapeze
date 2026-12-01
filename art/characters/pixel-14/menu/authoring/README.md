# Pixel14 menu portraits

The four static images are native captures of the same original voxel actors used in gameplay. They use the existing game renderer and Marina lighting, paused idle pose zero, and camera-only framing. Both complete head/hair bounds must fit; no second renderer or image retouching is used.

Approved capture recipe: `--span=1.3 --focus-y=.12 --yaw-deg=14`, 640×800 PNG originals, WebP variants at 320×400 and 640×800. The native source witnesses in `../witnesses/` include all six raw geometry attributes, real linked Lambert attributes and actual bone-texture binding observations. These are CPU source-buffer and native draw witnesses, not GPU byte readback or phone FPS measurements.

Run the authoring producer against a freshly built immutable site with a fresh external output directory, `--repo=/absolute/repository --run --gpu-exclusive --authoring-allow-stale-menu-portraits` and the recipe arguments above. The stale-card exception is only for replacing previous menu portraits during authoring; playable actor, preparation, source geometry, environment, draw and frame guards remain required.

The capture build precedes the build that integrates its new pixels. Model identity, image hash, scene-source closure and capture-build identity are recorded separately in `game3d/src/assets/portraits/provenance.json`. Original pixel artwork is not represented as CC0 or MakeHuman geometry. Previous Swift13 portrait provenance remains archived in `../history/`.

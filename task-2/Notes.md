# NOTES.md — Task 2: 3D Model Viewer

---

## 1. GLB File Size

The model used in this project was already exported in compressed `.glb` format.

| Version                   | File Size |
| ------------------------- | --------- |
| Included compressed model | 3.1 MB    |

To compress a model manually:

```bash
npx gltf-pipeline -i model.glb -o model-compressed.glb --draco.compressMeshes
```

Draco compression reduces mesh data size while preserving visual quality.

---

## 2. What Lazy Loading Three.js Prevents

Three.js is a large library.

If imported normally:

```js
import * as THREE from "three";
```

the browser must download and process the library before rendering the page.

Using dynamic import:

```js
const THREE = await import("three");
```

prevents:

- slower initial render
- blocked loading UI
- unnecessary JavaScript on first paint

This improves perceived performance.

---

## 3. Why dispose() Matters

Three.js stores geometry and materials inside GPU memory.

Without cleanup:

- memory usage keeps increasing
- rendering becomes slower
- browser performance degrades

This project releases memory using:

```js
object.geometry.dispose();
object.material.dispose();
renderer.dispose();
dracoLoader.dispose();
```

This prevents memory leaks when the component unmounts.

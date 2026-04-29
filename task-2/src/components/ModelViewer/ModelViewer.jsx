import { useEffect, useRef, useState } from "react";
import styles from "./ModelViewer.module.css";

export default function ModelViewer() {
  const mountRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let renderer;
    let animationId;
    let isUnmounted = false;

    async function init() {
      const THREE = await import("three");
      const { GLTFLoader } =
        await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { DRACOLoader } =
        await import("three/examples/jsm/loaders/DRACOLoader.js");

      if (isUnmounted) return;

      const container = mountRef.current;
      const width = container.clientWidth;
      const height = container.clientHeight;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#05070d");

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 5);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(window.devicePixelRatio);
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(0xffffff, 1);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
      directionalLight.position.set(3, 5, 5);
      scene.add(directionalLight);

      function onResize() {
        const w = container.clientWidth;
        const h = container.clientHeight;

        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }

      window.addEventListener("resize", onResize);

      function animate(object) {
        animationId = requestAnimationFrame(() => animate(object));
        object.rotation.y += 0.01;
        renderer.render(scene, camera);
      }

      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath(
        "https://www.gstatic.com/draco/versioned/decoders/1.5.6/",
      );

      const loader = new GLTFLoader();
      loader.setDRACOLoader(dracoLoader);

      const start = performance.now();

      loader.load(
        "/model.glb",
        (gltf) => {
          if (isUnmounted) return;

          const model = gltf.scene;

          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());

          model.position.sub(center);

          scene.add(model);

          console.log(
            `Model loaded in ${(performance.now() - start).toFixed(2)} ms`,
          );

          setLoading(false);
          animate(model);
        },
        undefined,
        () => {
          const geometry = new THREE.BoxGeometry(2, 2, 2);
          const material = new THREE.MeshStandardMaterial({
            color: "royalblue",
          });

          const cube = new THREE.Mesh(geometry, material);
          scene.add(cube);

          renderer.render(scene, camera);

          setLoading(false);
          animate(cube);
        },
      );

      return () => {
        window.removeEventListener("resize", onResize);
        dracoLoader.dispose();
      };
    }

    init();

    return () => {
      isUnmounted = true;
      cancelAnimationFrame(animationId);

      if (renderer) {
        renderer.dispose();

        if (mountRef.current && renderer.domElement) {
          mountRef.current.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      {loading && <p className={styles.loading}>Loading model...</p>}
      <div ref={mountRef} className={styles.canvas}></div>
    </div>
  );
}

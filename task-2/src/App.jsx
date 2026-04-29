import ModelViewer from "./components/ModelViewer/ModelViewer";
import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>3D Model Viewer</h1>
        <p className={styles.subtitle}>Three.js · GLTFLoader · Draco</p>
      </header>

      <main className={styles.viewerContainer}>
        <ModelViewer />
      </main>

      <footer className={styles.footer}>
        <span>Rotate animation · Draco compressed · Lazy loaded</span>
      </footer>
    </div>
  );
}

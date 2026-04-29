import styles from "./Sidebar.module.css";

const SECTIONS = [
  { key: "A", label: "Section A", sublabel: "Personal Info" },
  { key: "B", label: "Section B", sublabel: "Contact" },
  { key: "C", label: "Section C", sublabel: "Professional" },
  { key: "D", label: "Section D", sublabel: "Additional" },
];

export default function Sidebar({ activeSections }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.brandMark}>V3</span>
        <span className={styles.brandName}>Vima3ya</span>
      </div>

      <p className={styles.navLabel}>Form Sections</p>

      <nav className={styles.nav}>
        <ul className={styles.list}>
          {SECTIONS.map((section, index) => {
            const isActive = activeSections.includes(section.key);

            return (
              <li key={section.key} className={styles.listItem}>
                {index < SECTIONS.length - 1 && (
                  <div
                    className={`${styles.connector} ${isActive ? styles.connectorActive : ""}`}
                  />
                )}

                <div
                  className={`${styles.bullet} ${isActive ? styles.bulletActive : ""}`}
                >
                  {isActive ? "✓" : section.key}
                </div>

                <div className={styles.sectionInfo}>
                  <span
                    className={`${styles.sectionLabel} ${isActive ? styles.sectionLabelActive : ""}`}
                  >
                    {section.label}
                  </span>
                  <span className={styles.sectionSublabel}>
                    {section.sublabel}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.sidebarFooter}>
        <p>Scroll to navigate</p>
      </div>
    </aside>
  );
}

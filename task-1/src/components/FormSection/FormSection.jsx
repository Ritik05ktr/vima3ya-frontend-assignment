import styles from "./FormSection.module.css";

export default function FormSection({
  sectionRef,
  sectionKey,
  title,
  children,
}) {
  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.headingRow}>
        <span className={styles.accentLetter}>{sectionKey}</span>
        <h2 className={styles.sectionTitle}>{title}</h2>
      </div>

      <div className={styles.divider} />

      <div className={styles.fieldsWrapper}>{children}</div>
    </section>
  );
}

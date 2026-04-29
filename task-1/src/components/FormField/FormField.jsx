import { useField } from "formik";
import styles from "./FormField.module.css";

const FIELD_LABELS = {
  fullName: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  city: "City",
  company: "Company",
  designation: "Designation",
  website: "Website URL",
  notes: "Notes",
};

export default function FormField({
  name,
  placeholder,
  validator,
  errorMessage,
  submitCount,
  multiline = false,
}) {
  const [field, meta] = useField(name);

  const showError = submitCount > 0 && Boolean(meta.error);

  const label = FIELD_LABELS[name] || name;

  return (
    <div className={styles.fieldWrapper}>
      <label className={styles.label} htmlFor={name}>
        {label}
      </label>

      {multiline ? (
        <textarea
          {...field}
          id={name}
          placeholder={placeholder}
          className={`${styles.input} ${styles.textarea} ${showError ? styles.inputError : ""}`}
          rows={4}
        />
      ) : (
        <input
          {...field}
          id={name}
          type={name === "email" ? "email" : name === "phone" ? "tel" : "text"}
          placeholder={placeholder}
          className={`${styles.input} ${showError ? styles.inputError : ""}`}
          autoComplete="off"
        />
      )}

      {showError && (
        <span className={styles.errorText}>{errorMessage || meta.error}</span>
      )}
    </div>
  );
}

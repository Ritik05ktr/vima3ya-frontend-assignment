import { useState, useRef, useEffect } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import Sidebar from "./components/Sidebar/Sidebar";
import FormSection from "./components/FormSection/FormSection";
import FormField from "./components/FormField/FormField";

import styles from "./App.module.css";

const validationSchema = Yup.object({
  fullName: Yup.string().required("This field is required"),
  email: Yup.string()
    .email("Please enter a valid email")
    .required("This field is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number")
    .required("This field is required"),
  city: Yup.string().required("This field is required"),
  company: Yup.string().required("This field is required"),
  designation: Yup.string().required("This field is required"),
  website: Yup.string()
    .url("Please enter a valid URL (include https://)")
    .required("This field is required"),
  notes: Yup.string().required("This field is required"),
});

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  company: "",
  designation: "",
  website: "",
  notes: "",
};

export default function App() {
  const [activeSections, setActiveSections] = useState([]);

  const [showShimmer, setShowShimmer] = useState(false);

  const sectionRefs = {
    A: useRef(null),
    B: useRef(null),
    C: useRef(null),
    D: useRef(null),
  };

  useEffect(() => {
    const observers = [];

    Object.entries(sectionRefs).forEach(([key, ref]) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSections((prev) =>
              prev.includes(key) ? prev : [...prev, key],
            );
          }
        },
        {
          threshold: 0.2,
        },
      );

      if (ref.current) {
        observer.observe(ref.current);
        observers.push(observer);
      }
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  function onFormComplete() {
    setShowShimmer(true);
    setTimeout(() => {
      setShowShimmer(false);
    }, 3000);
  }

  return (
    <div className={styles.appWrapper}>
      <Sidebar activeSections={activeSections} />

      <main className={styles.mainContent}>
        <div className={styles.formHeader}>
          <h1 className={styles.pageTitle}>Profile Setup</h1>
          <p className={styles.pageSubtitle}>
            Fill in all sections to complete your profile
          </p>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          validateOnChange={false}
          validateOnBlur={false}
          onSubmit={() => {
            onFormComplete();
          }}
        >
          {({ values, isValid, submitCount, dirty }) => {
            return (
              <AutoTrigger
                isValid={isValid}
                submitCount={submitCount}
                dirty={dirty}
                onFormComplete={onFormComplete}
              >
                <Form className={styles.form} noValidate>
                  <FormSection
                    sectionRef={sectionRefs.A}
                    sectionKey="A"
                    title="Section A — Personal Info"
                  >
                    <FormField
                      name="fullName"
                      placeholder="Enter your full name"
                      validator="required"
                      submitCount={submitCount}
                    />
                    <FormField
                      name="email"
                      placeholder="Enter your email address"
                      validator="email"
                      submitCount={submitCount}
                    />
                  </FormSection>

                  <FormSection
                    sectionRef={sectionRefs.B}
                    sectionKey="B"
                    title="Section B — Contact"
                  >
                    <FormField
                      name="phone"
                      placeholder="Enter 10-digit phone number"
                      validator="phone"
                      submitCount={submitCount}
                    />
                    <FormField
                      name="city"
                      placeholder="Enter your city"
                      validator="required"
                      submitCount={submitCount}
                    />
                  </FormSection>

                  <FormSection
                    sectionRef={sectionRefs.C}
                    sectionKey="C"
                    title="Section C — Professional"
                  >
                    <FormField
                      name="company"
                      placeholder="Enter your company name"
                      validator="required"
                      submitCount={submitCount}
                    />
                    <FormField
                      name="designation"
                      placeholder="Enter your designation / role"
                      validator="required"
                      submitCount={submitCount}
                    />
                  </FormSection>

                  <FormSection
                    sectionRef={sectionRefs.D}
                    sectionKey="D"
                    title="Section D — Additional"
                  >
                    <FormField
                      name="website"
                      placeholder="https://yourwebsite.com"
                      validator="required"
                      submitCount={submitCount}
                    />
                    <FormField
                      name="notes"
                      placeholder="Any additional notes..."
                      validator="required"
                      submitCount={submitCount}
                      multiline
                    />
                  </FormSection>

                  <div className={styles.submitRow}>
                    <button type="submit" className={styles.submitButton}>
                      Submit Profile
                    </button>
                  </div>
                </Form>
              </AutoTrigger>
            );
          }}
        </Formik>

        {showShimmer && (
          <div className={styles.shimmerOverlay}>
            <div className={styles.shimmerCard}>
              <div className={styles.shimmerTitle} />
              <div className={styles.shimmerLine} />
              <div className={styles.shimmerLine} style={{ width: "75%" }} />
              <div className={styles.shimmerLine} style={{ width: "55%" }} />
              <p className={styles.shimmerText}>Saving your profile…</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function AutoTrigger({
  isValid,
  submitCount,
  dirty,
  onFormComplete,
  children,
}) {
  const wasValid = useRef(false);

  useEffect(() => {
    if (submitCount === 0) return;

    if (isValid && !wasValid.current) {
      onFormComplete();
      wasValid.current = true;
    } else if (!isValid) {
      wasValid.current = false;
    } else if (isValid && wasValid.current && dirty) {
      onFormComplete();
    }
  }, [isValid, submitCount, dirty]);

  return children;
}

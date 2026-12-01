import { useState } from "react";

export default function useForm(initialValues, validate, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name] || errors.form) {
      setErrors((current) => ({ ...current, [name]: "", form: "" }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return; 
    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;
    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
  }

  return { values, errors, submitting, handleChange, handleSubmit, reset, setErrors };
}

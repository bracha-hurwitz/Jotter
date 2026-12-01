import useForm from "../../hooks/useForm";
import { validateTitle } from "../../utils/validators";
import Field from "./Field";
import "./QuickAddForm.css";

export default function QuickAddForm({ label, placeholder, buttonText, onAdd }) {
  const form = useForm({ title: "" }, validateTitle, async (values) => {
    const created = await onAdd(values.title.trim());
    if (created) form.reset();
  });

  return (
    <form className="quick-add" onSubmit={form.handleSubmit} noValidate>
      <Field
        label={label}
        name="title"
        value={form.values.title}
        onChange={form.handleChange}
        error={form.errors.title}
        placeholder={placeholder}
        autoComplete="off"
      />
      <button type="submit" className="btn btn-primary" disabled={form.submitting}>
        {form.submitting ? "Adding…" : buttonText}
      </button>
    </form>
  );
}

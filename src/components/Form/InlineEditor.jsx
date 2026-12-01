import { useEffect, useRef } from "react";
import useForm from "../../hooks/useForm";
import { validateTitle } from "../../utils/validators";
import "./InlineEditor.css";

export default function InlineEditor({ initialValue, onSave, onCancel }) {
  const inputRef = useRef(null);
  const form = useForm({ title: initialValue }, validateTitle, (values) => onSave(values.title.trim()));

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <form className="inline-editor" onSubmit={form.handleSubmit} noValidate>
      <input
        ref={inputRef}
        name="title"
        value={form.values.title}
        className={form.errors.title ? "input-invalid" : undefined}
        onChange={form.handleChange}
      />
      {form.errors.title && <p className="field-error">{form.errors.title}</p>}
      <div className="row-actions">
        <button type="submit" className="btn btn-primary" disabled={form.submitting}>
          {form.submitting ? "Saving…" : "Save"}
        </button>
        <button type="button" className="btn btn-ghost" disabled={form.submitting} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
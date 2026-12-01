import useForm from "../../hooks/useForm";
import { validateComment } from "../../utils/validators";
import Field from "../../components/Form/Field";
import "./CommentForm.css";

export default function CommentForm({ initial = { name: "", body: "" }, submitLabel, clearOnSuccess = false, onSubmit, onCancel }) {
  const form = useForm(initial, validateComment, async (values) => {
    const saved = await onSubmit(values);
    if (saved && clearOnSuccess) form.reset();
  });

  return (
    <form className="form comment-form" onSubmit={form.handleSubmit} noValidate>
      <Field label="Subject" name="name" value={form.values.name} onChange={form.handleChange} error={form.errors.name} autoComplete="off" />
      <Field label="Comment" name="body" multiline value={form.values.body} onChange={form.handleChange} error={form.errors.body} />
      <div className="row-actions">
        <button type="submit" className="btn btn-primary" disabled={form.submitting}>
          {form.submitting ? "Saving…" : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-ghost" disabled={form.submitting} onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

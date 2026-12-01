import useForm from "../../hooks/useForm";
import { validatePost } from "../../utils/validators";
import Field from "../../components/Form/Field";

export default function PostForm({ initial = { title: "", body: "" }, submitLabel, onSubmit, onCancel }) {
  const form = useForm(initial, validatePost, onSubmit);

  return (
    <form className="form" onSubmit={form.handleSubmit} noValidate>
      <Field label="Title" name="title" value={form.values.title} onChange={form.handleChange} error={form.errors.title} autoComplete="off" />
      <Field label="Post" name="body" multiline value={form.values.body} onChange={form.handleChange} error={form.errors.body} />
      <div className="row-actions">
        <button type="submit" className="btn btn-primary" disabled={form.submitting}>
          {form.submitting ? "Saving…" : submitLabel}
        </button>
        <button type="button" className="btn btn-ghost" disabled={form.submitting} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

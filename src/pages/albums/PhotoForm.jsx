import useForm from "../../hooks/useForm";
import { validatePhoto } from "../../utils/validators";
import Field from "../../components/Form/Field";

export default function PhotoForm({ initial = { title: "", url: "" }, submitLabel, onSubmit, onCancel }) {
  const form = useForm(initial, validatePhoto, onSubmit);

  return (
    <form className="form" onSubmit={form.handleSubmit} noValidate>
      <Field label="Title" name="title" value={form.values.title} onChange={form.handleChange} error={form.errors.title} autoComplete="off" />
      <Field
        label="Image link"
        name="url"
        value={form.values.url}
        onChange={form.handleChange}
        error={form.errors.url}
        hint="For example https://picsum.photos/seed/mypic/600/400"
        autoComplete="off"
      />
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

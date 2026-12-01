import { Link, Navigate, useLocation } from "react-router-dom";
import AuthLayout from "../../components/Layout/AuthLayout";
import Field from "../../components/Form/Field";
import useForm from "../../hooks/useForm";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { validateDetails } from "../../utils/validators";

export default function RegisterDetailsPage() {
  const { user, signUp } = useAuth();
  const { showToast } = useToast();
  const { state } = useLocation();

  const form = useForm({ name: "", email: "", phone: "", city: "", company: "" }, validateDetails, async (values) => {
    try {
      const created = await signUp({
        username: state.username,
        password: state.password,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        address: { city: values.city.trim() },
        company: { name: values.company.trim() },
      });
      showToast(`Welcome to Jotter, ${created.name}`);
    } catch (error) {
      form.setErrors({ form: error.message });
    }
  });

  if (user) return <Navigate to={`/users/${user.username}`} replace />;
  if (!state) return <Navigate to="/register" replace />; 

  return (
    <AuthLayout
      title="About you"
      subtitle={`Step 2 of 2: almost there, ${state.username}.`}
      footer={<Link to="/register">Back to step 1</Link>}
    >
      <form className="form" onSubmit={form.handleSubmit} noValidate>
        <Field label="Full name" name="name" value={form.values.name} onChange={form.handleChange} error={form.errors.name} autoComplete="name" />
        <Field label="Email" name="email" type="email" value={form.values.email} onChange={form.handleChange} error={form.errors.email} autoComplete="email" />
        <Field label="Phone (optional)" name="phone" type="tel" value={form.values.phone} onChange={form.handleChange} error={form.errors.phone} autoComplete="tel" />
        <Field label="City (optional)" name="city" value={form.values.city} onChange={form.handleChange} error={form.errors.city} autoComplete="address-level2" />
        <Field label="Company (optional)" name="company" value={form.values.company} onChange={form.handleChange} error={form.errors.company} autoComplete="organization" />
        {form.errors.form && (
          <p className="form-error">
            {form.errors.form}
          </p>
        )}
        <button type="submit" className="btn btn-primary" disabled={form.submitting}>
          {form.submitting ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}

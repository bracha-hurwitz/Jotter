import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/Layout/AuthLayout";
import Field from "../../components/Form/Field";
import useForm from "../../hooks/useForm";
import { useAuth } from "../../context/AuthContext";
import { validateRegister } from "../../utils/validators";

export default function RegisterPage() {
  const { user, isUsernameTaken } = useAuth();
  const navigate = useNavigate();

  const form = useForm({ username: "", password: "", verifyPassword: "" }, validateRegister, async (values) => {
    try {
      const username = values.username.trim();
      if (await isUsernameTaken(username)) {
        form.setErrors({ username: "This username is taken. Try another one." });
        return;
      }
      navigate("/register/details", { state: { username, password: values.password } });
    } catch (error) {
      form.setErrors({ form: error.message });
    }
  });

  if (user) return <Navigate to={`/users/${user.username}`} replace />;

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Step 1 of 2: choose how you'll log in."
      footer={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
    >
      <form className="form" onSubmit={form.handleSubmit} noValidate>
        <Field label="Username" name="username" value={form.values.username} onChange={form.handleChange} error={form.errors.username} autoComplete="username" />
        <Field label="Password" name="password" type="password" value={form.values.password} onChange={form.handleChange} error={form.errors.password} autoComplete="new-password" />
        <Field label="Repeat password" name="verifyPassword" type="password" value={form.values.verifyPassword} onChange={form.handleChange} error={form.errors.verifyPassword} autoComplete="new-password" />
        {form.errors.form && (
          <p className="form-error">
            {form.errors.form}
          </p>
        )}
        <button type="submit" className="btn btn-primary" disabled={form.submitting}>
          {form.submitting ? "Checking…" : "Continue"}
        </button>
      </form>
    </AuthLayout>
  );
}

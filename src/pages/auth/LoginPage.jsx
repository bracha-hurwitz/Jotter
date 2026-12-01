import { useEffect, useRef } from "react";
import { Link, Navigate } from "react-router-dom";
import AuthLayout from "../../components/Layout/AuthLayout";
import Field from "../../components/Form/Field";
import useForm from "../../hooks/useForm";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { validateLogin } from "../../utils/validators";

export default function LoginPage() {
  const { user, login } = useAuth();
  const { showToast } = useToast();
  const usernameRef = useRef(null);

  useEffect(() => {
    usernameRef.current.focus();
  }, []);

  const form = useForm({ username: "", password: "" }, validateLogin, async (values) => {
    try {
      const loggedInUser = await login(values.username.trim(), values.password);
      if (!loggedInUser) {
        form.setErrors({ form: "That username and password don't match. Check both and try again." });
        return;
      }
      showToast(`Welcome back, ${loggedInUser.name}`);
    } catch (error) {
      form.setErrors({ form: error.message });
    }
  });

  if (user) return <Navigate to={`/users/${user.username}`} replace />;

  return (
    <AuthLayout
      title="Log in"
      subtitle="Pick up your notebook where you left it."
      footer={
        <>
          New here? <Link to="/register">Create an account</Link>
        </>
      }
    >
      <form className="form" onSubmit={form.handleSubmit} noValidate>
        <Field label="Username" name="username" value={form.values.username} onChange={form.handleChange} error={form.errors.username} inputRef={usernameRef} autoComplete="username" />
        <Field label="Password" name="password" type="password" value={form.values.password} onChange={form.handleChange} error={form.errors.password} autoComplete="current-password" />
        {form.errors.form && (
          <p className="form-error">
            {form.errors.form}
          </p>
        )}
        <button type="submit" className="btn btn-primary" disabled={form.submitting}>
          {form.submitting ? "Logging in…" : "Log in"}
        </button>
      </form>
    </AuthLayout>
  );
}

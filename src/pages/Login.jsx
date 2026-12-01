import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateAuth, firebaseErrorMessage } from "../utils/validate";
import Field, { inputClass } from "../components/Field";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const validationErrors = validateAuth(form, false);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSubmitting(true);
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setServerError(firebaseErrorMessage(err.code));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-md px-4">
      <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-lg bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">Log in</h1>
        {serverError && <p className="rounded bg-red-100 p-2 text-sm text-red-700">{serverError}</p>}
        <Field label="Email" error={errors.email}>
          <input type="email" name="email" value={form.email} onChange={handleChange} className={inputClass(errors.email)} />
        </Field>
        <Field label="Password" error={errors.password}>
          <input type="password" name="password" value={form.password} onChange={handleChange} className={inputClass(errors.password)} />
        </Field>
        <button disabled={submitting} className="w-full rounded bg-indigo-600 py-2 font-medium text-white disabled:opacity-60">
          {submitting ? "Logging in..." : "Log in"}
        </button>
        <p className="text-center text-sm">
          New here? <Link to="/signup" className="text-indigo-600 underline">Create an account</Link>
        </p>
      </form>
    </div>
  );
}

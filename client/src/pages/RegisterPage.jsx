import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await register(form);
      navigate("/dashboard");
    } catch (submissionError) {
      setError(submissionError.response?.data?.message || "Unable to register");
    }
  }

  return (
    <div className="auth-shell">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Student Registration</p>
        <h1>Create your account</h1>
        <p className="muted-text">This scaffold stores accounts in the API layer for demo purposes.</p>

        <label>
          Full name
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
        </label>

        <label>
          Email
          <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} type="email" required />
        </label>

        <label>
          Password
          <input value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} type="password" required />
        </label>

        {error ? <div className="form-error">{error}</div> : null}

        <button className="primary-button" type="submit">Register</button>
        <button className="secondary-button" type="button" onClick={() => navigate("/")}>Back to login</button>
      </form>
    </div>
  );
}

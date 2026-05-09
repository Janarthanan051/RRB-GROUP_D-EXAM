import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "admin@rrb.local", password: "admin123" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await login(form);
      navigate("/dashboard");
    } catch (submissionError) {
      setError(submissionError.response?.data?.message || "Unable to login");
    }
  }

  return (
    <div className="auth-shell">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Student / Admin Access</p>
        <h1>Smart RRB Mock Test Platform</h1>
        <p className="muted-text">Use the demo admin login or register a student account.</p>

        <label>
          Email
          <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} type="email" required />
        </label>

        <label>
          Password
          <input value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} type="password" required />
        </label>

        {error ? <div className="form-error">{error}</div> : null}

        <button className="primary-button" type="submit">Login</button>
        <button className="secondary-button" type="button" onClick={() => navigate("/register")}>Create student account</button>
      </form>
    </div>
  );
}

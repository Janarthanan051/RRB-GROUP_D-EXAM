import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="page-shell dashboard-shell">
      <header className="topbar card">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1>{user?.name || "Candidate"}</h1>
        </div>
        <div className="topbar-actions">
          {user?.role === "admin" ? <Link className="secondary-button" to="/admin">Admin dashboard</Link> : null}
          <button className="secondary-button" type="button" onClick={logout}>Logout</button>
        </div>
      </header>

      <div className="hero card">
        <div>
          <p className="eyebrow">RRB Group D</p>
          <h2>RRB Group D CBT format with monitoring</h2>
          <p className="muted-text">
            The mock test follows the official 90-minute pattern with 100 questions: Mathematics 25, General Intelligence 30, General Science 25, and Current Affairs 20.
          </p>
        </div>
        <Link className="primary-button" to="/exam">Start mock test</Link>
      </div>

      <section className="feature-grid">
        <article className="card feature-card">
          <h3>Official pattern</h3>
          <p>90-minute CBT layout with section-wise distribution matching the RRB Group D structure.</p>
        </article>
         <article className="card feature-card">
           <Link to="/analytics" style={{ textDecoration: 'none', color: 'inherit' }}>
             <h3>📊 Performance Analytics</h3>
             <p>Track your progress across attempts, see strength and weak areas, and visualize your score trends.</p>
           </Link>
         </article>
        <article className="card feature-card">
          <h3>Monitoring</h3>
          <p>Face detection, multiple-face alerts, tab switching detection, and fullscreen enforcement.</p>
        </article>
        <article className="card feature-card">
          <h3>Result analysis</h3>
          <p>Score, accuracy, weak areas, and admin-side logs for cheating events and behavior issues.</p>
        </article>
      </section>
    </div>
  );
}

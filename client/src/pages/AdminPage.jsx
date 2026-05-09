import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const initialQuestion = {
  section: "Mathematics",
  statement: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctOption: "A",
  difficulty: "medium"
};

export function AdminPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [results, setResults] = useState([]);
  const [logs, setLogs] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState(initialQuestion);

  useEffect(() => {
    async function loadData() {
      const [summaryResponse, resultsResponse, logsResponse, questionsResponse] = await Promise.all([
        api.get("/admin/summary"),
        api.get("/admin/results"),
        api.get("/admin/cheating-logs"),
        api.get("/admin/questions")
      ]);

      setSummary(summaryResponse.data);
      setResults(resultsResponse.data);
      setLogs(logsResponse.data);
      setQuestions(questionsResponse.data);
    }

    if (user?.role === "admin") {
      loadData();
    }
  }, [user]);

  async function handleSubmit(event) {
    event.preventDefault();
    await api.post("/admin/questions", form);
    setForm(initialQuestion);
    const { data } = await api.get("/admin/questions");
    setQuestions(data);
  }

  if (user?.role !== "admin") {
    return (
      <div className="page-shell center-stage">
        <div className="card">
          <h1>Admin access only</h1>
          <p className="muted-text">Use the admin account to view results and monitoring logs.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell admin-shell">
      <header className="topbar card">
        <div>
          <p className="eyebrow">Admin dashboard</p>
          <h1>Monitoring and analytics</h1>
        </div>
      </header>

      <section className="feature-grid stats-grid">
        <article className="card feature-card"><h3>Attempts</h3><strong>{summary?.studentsAttempted || 0}</strong></article>
        <article className="card feature-card"><h3>Average score</h3><strong>{summary?.averageScore || 0}</strong></article>
        <article className="card feature-card"><h3>Cheating events</h3><strong>{summary?.cheatingEvents || 0}</strong></article>
      </section>

      <div className="admin-grid">
        <section className="card admin-panel">
          <h2>Add question</h2>
          <form className="stack-form" onSubmit={handleSubmit}>
            <input placeholder="Section" value={form.section} onChange={(event) => setForm({ ...form, section: event.target.value })} />
            <textarea placeholder="Question" rows="3" value={form.statement} onChange={(event) => setForm({ ...form, statement: event.target.value })} />
            <div className="options-inline">
              <input placeholder="Option A" value={form.optionA} onChange={(event) => setForm({ ...form, optionA: event.target.value })} />
              <input placeholder="Option B" value={form.optionB} onChange={(event) => setForm({ ...form, optionB: event.target.value })} />
              <input placeholder="Option C" value={form.optionC} onChange={(event) => setForm({ ...form, optionC: event.target.value })} />
              <input placeholder="Option D" value={form.optionD} onChange={(event) => setForm({ ...form, optionD: event.target.value })} />
            </div>
            <select value={form.correctOption} onChange={(event) => setForm({ ...form, correctOption: event.target.value })}>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
            <button className="primary-button" type="submit">Save question</button>
          </form>
        </section>

        <section className="card admin-panel">
          <h2>Recent results</h2>
          <div className="table-list">
            {results.slice().reverse().map((result) => (
              <div key={result.id} className="table-row">
                <span>#{result.id}</span>
                <span>{result.score}/{result.totalQuestions}</span>
                <span>{result.accuracy}%</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card admin-panel">
          <h2>Cheating logs</h2>
          <div className="table-list">
            {logs.slice().reverse().map((log) => (
              <div key={log.id} className="table-row">
                <span>{log.eventType}</span>
                <span>{JSON.stringify(log.details)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card admin-panel">
          <h2>Question bank</h2>
          <div className="table-list">
            {questions.map((question) => (
              <div key={question.id} className="table-row">
                <span>{question.section}</span>
                <span>{question.statement}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

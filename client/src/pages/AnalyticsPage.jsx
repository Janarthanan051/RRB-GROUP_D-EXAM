import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";

export function AnalyticsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttempts = async () => {
      try {
        const response = await api.get("/exams/my-attempts");
        const sortedAttempts = response.data.attempts.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
        setAttempts(sortedAttempts);
        setError("");
      } catch (err) {
        console.error("Failed to fetch attempts:", err);
        setError("Failed to load analytics data");
      } finally {
        setLoading(false);
      }
    };

    fetchAttempts();
  }, []);

  // Calculate summary metrics
  const summary = useMemo(() => {
    if (attempts.length === 0) {
      return {
        totalAttempts: 0,
        bestScore: 0,
        averageAccuracy: 0,
        bestSection: "",
        weakSections: [],
        strongSections: [],
        scoreRanges: {}
      };
    }

    const totalAttempts = attempts.length;
    const bestScore = Math.max(...attempts.map((a) => a.score));
    const averageAccuracy = Number((attempts.reduce((sum, a) => sum + a.accuracy, 0) / totalAttempts).toFixed(2));

    // Calculate section performance
    const sectionPerformance = {};
    attempts.forEach((attempt) => {
      (attempt.weakAreas || []).forEach((area) => {
        if (!sectionPerformance[area.section]) {
          sectionPerformance[area.section] = { total: 0, accuracy: 0 };
        }
        sectionPerformance[area.section].total += 1;
        sectionPerformance[area.section].accuracy += area.accuracy;
      });
    });

    const sectionAverages = Object.entries(sectionPerformance).map(([section, { total, accuracy }]) => ({
      section,
      avgAccuracy: Number((accuracy / total).toFixed(2))
    }));

    const bestSection = sectionAverages.length > 0 
      ? sectionAverages.reduce((best, current) => current.avgAccuracy > best.avgAccuracy ? current : best).section 
      : "";

    const strongSections = sectionAverages.filter((s) => s.avgAccuracy >= 70).map((s) => s.section);
    const weakSections = sectionAverages.filter((s) => s.avgAccuracy < 50).map((s) => s.section);

    // Calculate score ranges for histogram
    const scoreRanges = {
      "0-20": 0,
      "20-40": 0,
      "40-60": 0,
      "60-80": 0,
      "80-100": 0
    };

    attempts.forEach((attempt) => {
      if (attempt.score <= 20) scoreRanges["0-20"]++;
      else if (attempt.score <= 40) scoreRanges["20-40"]++;
      else if (attempt.score <= 60) scoreRanges["40-60"]++;
      else if (attempt.score <= 80) scoreRanges["60-80"]++;
      else scoreRanges["80-100"]++;
    });

    return {
      totalAttempts,
      bestScore,
      averageAccuracy,
      bestSection,
      weakSections,
      strongSections,
      scoreRanges,
      sectionAverages
    };
  }, [attempts]);

  // Prepare data for bar chart (Section Accuracy)
  const barChartData = useMemo(() => {
    const sections = ["Mathematics", "General Intelligence", "General Science", "Current Affairs"];
    return sections.map((section) => {
      const sectionAttempts = [];
      attempts.forEach((attempt) => {
        (attempt.weakAreas || []).forEach((area) => {
          if (area.section === section) {
            sectionAttempts.push(area.accuracy);
          }
        });
      });
      return {
        section,
        accuracy: sectionAttempts.length > 0 
          ? Number((sectionAttempts.reduce((a, b) => a + b, 0) / sectionAttempts.length).toFixed(2))
          : 0
      };
    });
  }, [attempts]);

  // Prepare data for histogram (Score Distribution)
  const histogramData = useMemo(() => {
    return [
      { range: "0-20", count: summary.scoreRanges["0-20"] || 0 },
      { range: "20-40", count: summary.scoreRanges["20-40"] || 0 },
      { range: "40-60", count: summary.scoreRanges["40-60"] || 0 },
      { range: "60-80", count: summary.scoreRanges["60-80"] || 0 },
      { range: "80-100", count: summary.scoreRanges["80-100"] || 0 }
    ];
  }, [summary.scoreRanges]);

  const colors = ["#4CAF50", "#8BC34A", "#FFC107", "#FF9800", "#F44336"];

  if (loading) {
    return (
      <div className="page-shell center-stage">
        <div className="card">
          <p>Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-shell center-stage">
        <div className="card result-card">
          <h1>Error</h1>
          <p className="muted-text">{error}</p>
          <button className="primary-button" onClick={() => navigate("/dashboard")}>
            Back to dashboard
          </button>
        </div>
      </div>
    );
  }

  if (attempts.length === 0) {
    return (
      <div className="page-shell center-stage">
        <div className="card result-card">
          <h1>No attempts yet</h1>
          <p className="muted-text">Take a mock test to see analytics and performance data.</p>
          <button className="primary-button" onClick={() => navigate("/exam")}>
            Take first mock test
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell analytics-shell">
      <header className="topbar card">
        <div>
          <p className="eyebrow">Performance Analytics</p>
          <h1>Your Mock Test Progress</h1>
        </div>
        <button className="secondary-button" onClick={() => navigate("/dashboard")}>
          Back to dashboard
        </button>
      </header>

      {/* Summary Cards */}
      <section className="summary-grid">
        <article className="card summary-card">
          <p className="eyebrow">Total Attempts</p>
          <h2>{summary.totalAttempts}</h2>
          <p className="muted-text">mock tests completed</p>
        </article>

        <article className="card summary-card">
          <p className="eyebrow">Best Score</p>
          <h2>{summary.bestScore}/100</h2>
          <p className="muted-text">highest in all attempts</p>
        </article>

        <article className="card summary-card">
          <p className="eyebrow">Average Accuracy</p>
          <h2>{summary.averageAccuracy}%</h2>
          <p className="muted-text">across all attempts</p>
        </article>

        <article className="card summary-card">
          <p className="eyebrow">Best Section</p>
          <h2>{summary.bestSection || "N/A"}</h2>
          <p className="muted-text">highest performing area</p>
        </article>
      </section>

      {/* Section Accuracy Bar Chart */}
      <section className="chart-section card">
        <h2>Section-wise Accuracy</h2>
        <p className="muted-text">Average accuracy percentage by exam section</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2332" />
            <XAxis dataKey="section" tick={{ fill: "#9ca3af", fontSize: 12 }} />
            <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} domain={[0, 100]} />
            <Tooltip 
              contentStyle={{ backgroundColor: "#1a2332", border: "1px solid #4b5563" }}
              labelStyle={{ color: "#e5e7eb" }}
              formatter={(value) => `${value}%`}
            />
            <Bar dataKey="accuracy" fill="#4CAF50" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* Score Distribution Histogram */}
      <section className="chart-section card">
        <h2>Score Distribution</h2>
        <p className="muted-text">Number of attempts in each score range</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={histogramData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2332" />
            <XAxis dataKey="range" tick={{ fill: "#9ca3af", fontSize: 12 }} />
            <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: "#1a2332", border: "1px solid #4b5563" }}
              labelStyle={{ color: "#e5e7eb" }}
            />
            <Bar dataKey="count" fill="#FFC107" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* Strong and Weak Areas */}
      <div className="strength-weakness-grid">
        <section className="card">
          <h3>💪 Strong Areas</h3>
          {summary.strongSections.length > 0 ? (
            <ul className="topic-list">
              {summary.strongSections.map((section) => (
                <li key={section} className="strength-item">
                  ✓ {section}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted-text">Keep practicing to identify strong areas.</p>
          )}
        </section>

        <section className="card">
          <h3>📚 Areas to Practice</h3>
          {summary.weakSections.length > 0 ? (
            <ul className="topic-list">
              {summary.weakSections.map((section) => (
                <li key={section} className="weakness-item">
                  ⚠ {section}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted-text">Great! All sections are performing well.</p>
          )}
        </section>
      </div>

      {/* Recent Attempts Table */}
      <section className="card">
        <h2>Recent Attempts</h2>
        <div className="attempts-table-container">
          <table className="attempts-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Paper Year</th>
                <th>Score</th>
                <th>Accuracy</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {attempts.slice(0, 10).map((attempt, index) => (
                <tr key={attempt.id}>
                  <td>{index + 1}</td>
                  <td>{attempt.paperYear}</td>
                  <td className="score-cell">{attempt.score}/100</td>
                  <td className="accuracy-cell">{attempt.accuracy}%</td>
                  <td className="date-cell">
                    {new Date(attempt.submittedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="action-row">
        <button className="secondary-button" onClick={() => navigate("/dashboard")}>
          Back to dashboard
        </button>
        <button className="primary-button" onClick={() => navigate("/exam")}>
          Take another mock test
        </button>
      </div>
    </div>
  );
}

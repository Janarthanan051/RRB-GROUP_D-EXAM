import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState(location.state?.result || null);

  useEffect(() => {
    if (!result) {
      const stored = localStorage.getItem("smart-rrb-last-result");
      if (stored) {
        setResult(JSON.parse(stored));
      }
    }
  }, [result]);

  const recommendations = useMemo(() => {
    if (!result?.weakAreas?.length) {
      return ["No weak area data was recorded for this attempt."];
    }

    return result.weakAreas.map((area) => `Revise ${area.section}; accuracy is ${area.accuracy}% in that section.`);
  }, [result]);

  const answerSummary = result?.answerSummary || {
    correct: result?.score || 0,
    incorrect: Math.max(0, (result?.totalQuestions || 0) - (result?.score || 0)),
    unanswered: 0,
    answered: result?.totalQuestions || 0
  };

  const pieData = useMemo(() => ([
    { name: "Correct", value: answerSummary.correct, color: "#22c55e" },
    { name: "Incorrect", value: answerSummary.incorrect, color: "#f97316" },
    { name: "Unanswered", value: answerSummary.unanswered, color: "#94a3b8" }
  ]), [answerSummary]);

  if (!result) {
    return (
      <div className="page-shell center-stage">
        <div className="card result-card">
          <h1>No result available</h1>
          <p className="muted-text">Take a mock test to see score analytics.</p>
          <button className="primary-button" onClick={() => navigate("/dashboard")}>
            Back to dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell result-shell">
      <section className="card result-card">
        <p className="eyebrow">Instant result</p>
        <h1>Your score: {result.score}/{result.totalQuestions}</h1>
        <div className="result-metrics">
          <article>
            <strong>{result.accuracy}%</strong>
            <span>Accuracy</span>
          </article>
          <article>
            <strong>{result.monitoringSummary?.tabSwitchCount || 0}</strong>
            <span>Tab switches</span>
          </article>
          <article>
            <strong>{result.monitoringSummary?.faceAlerts?.length || 0}</strong>
            <span>Face alerts</span>
          </article>
        </div>

        <div className="analysis-grid">
          <div className="card nested-card">
            <h3>Weak areas</h3>
            {result.weakAreas?.length ? (
              result.weakAreas.map((area) => (
                <div key={area.section} className="analysis-row">
                  <span>{area.section}</span>
                  <strong>{area.accuracy}%</strong>
                </div>
              ))
            ) : (
              <p className="muted-text">No weak areas found.</p>
            )}
          </div>

          <div className="card nested-card">
            <h3>Recommendations</h3>
            {recommendations.map((item) => (
              <p key={item} className="recommendation-item">
                {item}
              </p>
            ))}
          </div>
        </div>

        <div className="card nested-card">
          <h3>Answer analysis</h3>
          <p className="muted-text">Correct vs incorrect vs unanswered for this attempt.</p>
          <div className="pie-wrap">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#1a2332", border: "1px solid #4b5563" }} labelStyle={{ color: "#e5e7eb" }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="analysis-row">
            <span>Correct</span>
            <strong>{answerSummary.correct}</strong>
          </div>
          <div className="analysis-row">
            <span>Incorrect</span>
            <strong>{answerSummary.incorrect}</strong>
          </div>
          <div className="analysis-row">
            <span>Unanswered</span>
            <strong>{answerSummary.unanswered}</strong>
          </div>
        </div>

        {result.answerSheet?.length ? (
          <div className="card nested-card">
            <h3>Answer key</h3>
            <div className="answer-list">
              {result.answerSheet.map((question, index) => {
                const isCorrect = question.selectedOption && question.selectedOption === question.correctOption;
                return (
                  <div key={question.id} className="answer-item">
                    <div className="answer-head">
                      <span className="badge">Q{index + 1}</span>
                      <span className="muted-text">{question.section}</span>
                      <span className={`status-chip ${isCorrect ? "correct" : question.selectedOption ? "incorrect" : "unanswered"}`}>
                        {isCorrect ? "Correct" : question.selectedOption ? "Incorrect" : "Unanswered"}
                      </span>
                    </div>
                    <h4>{question.statement}</h4>
                    <div className="answer-options">
                      {([
                        ["A", question.optionA],
                        ["B", question.optionB],
                        ["C", question.optionC],
                        ["D", question.optionD]
                      ]).map(([key, label]) => (
                        <div
                          key={key}
                          className={`answer-option ${question.correctOption === key ? "correct" : ""} ${question.selectedOption === key ? "selected" : ""}`}
                        >
                          <span className="option-letter">{key}</span>
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="action-row">
          <Link className="secondary-button" to="/dashboard">
            Back to dashboard
          </Link>
          <Link className="primary-button" to="/exam">
            Try another mock test
          </Link>
        </div>
      </section>
    </div>
  );
}

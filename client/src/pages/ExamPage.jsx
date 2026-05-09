import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useExamProtection } from "../hooks/useExamProtection";
import { useFaceMonitoring } from "../hooks/useFaceMonitoring";
import { Timer } from "../components/Timer";
import { QuestionCard } from "../components/QuestionCard";
import { MonitoringPanel } from "../components/MonitoringPanel";

export function ExamPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [cameraConsent, setCameraConsent] = useState(false);
  const [selectedYear, setSelectedYear] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewMap, setReviewMap] = useState({});
  const [filterMode, setFilterMode] = useState("all");
  const submitInProgressRef = useRef(false);
  const protection = useExamProtection(started && !paused);
  const monitoring = useFaceMonitoring(started && !paused);

  useEffect(() => {
    let active = true;

    async function loadExam() {
      setLoading(true);
      setLoadError("");
      try {
        const { data } = await api.get("/exams", {
          params: selectedYear ? { year: selectedYear } : {}
        });

        if (!active) {
          return;
        }

        setExam(data);
      } catch (error) {
        if (!active) {
          return;
        }

        if (error.response?.status === 401) {
          setLoadError("Your session expired. Please log in again to load the exam.");
          navigate("/login", { replace: true });
          return;
        }

        setLoadError(error.response?.data?.message || "Unable to load exam.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadExam();

    return () => {
      active = false;
    };
  }, [selectedYear]);

  const questions = exam?.questions || [];
  const totalQuestions = exam?.totalQuestions || questions.length;
  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const hasReviewFlags = useMemo(() => Object.values(reviewMap).some(Boolean), [reviewMap]);
  const allAnswered = totalQuestions > 0 && answeredCount === totalQuestions;
  const filteredQuestions = useMemo(() => {
    return questions
      .map((question, index) => ({ question, index }))
      .filter(({ question }) => {
        if (filterMode === "answered") {
          return Boolean(answers[question.id]);
        }

        if (filterMode === "unanswered") {
          return !answers[question.id];
        }

        if (filterMode === "review") {
          return Boolean(reviewMap[question.id]);
        }

        return true;
      });
  }, [questions, answers, reviewMap, filterMode]);

  useEffect(() => {
    if (!started || protection.tabSwitchCount <= 5 || submitInProgressRef.current) {
      return;
    }

    submitExam("tab-switch-limit");
  }, [started, protection.tabSwitchCount]);

  useEffect(() => {
    if (!started || paused || submitInProgressRef.current) {
      return;
    }

    if (!allAnswered || hasReviewFlags || !exam?.paperYear) {
      return;
    }

    submitExam("all-answered");
  }, [allAnswered, exam?.paperYear, hasReviewFlags, paused, started]);

  useEffect(() => {
    if (!filteredQuestions.length) {
      return;
    }

    const isVisible = filteredQuestions.some(({ index }) => index === currentIndex);
    if (!isVisible) {
      setCurrentIndex(filteredQuestions[0].index);
    }
  }, [filteredQuestions, currentIndex]);

  async function startExam() {
    setStarted(true);
    setPaused(false);
    try {
      await document.documentElement.requestFullscreen?.();
    } catch (error) {
      // The fullscreen warning is captured by the protection hook.
    }
  }

  function togglePause() {
    setPaused((current) => !current);
  }

  async function submitExam(submissionReason = "manual") {
    if (submitInProgressRef.current) {
      return;
    }

    submitInProgressRef.current = true;
    setIsSubmitting(true);
    setSubmitError("");

    if (!exam?.paperYear) {
      submitInProgressRef.current = false;
      setIsSubmitting(false);
      setSubmitError("Exam data is missing. Please reload the exam and try again.");
      return;
    }

    let completed = false;

    const payload = {
      submissionReason,
      paperYear: exam?.paperYear,
      answers: questions.map((question) => ({
        questionId: question.id,
        selectedOption: answers[question.id] || null,
        markedForReview: Boolean(reviewMap[question.id])
      })),
      tabSwitchCount: protection.tabSwitchCount,
      fullscreenWarnings: protection.fullscreenWarnings,
      faceAlerts: monitoring.alerts
    };

    try {
      const { data } = await api.post("/exams/submit", payload);
      localStorage.setItem("smart-rrb-last-result", JSON.stringify(data));
      completed = true;
      navigate("/result", { state: { result: data } });
    } catch (error) {
      setSubmitError(error.response?.data?.message || "Unable to submit the exam. Please try again.");
    } finally {
      if (!completed) {
        submitInProgressRef.current = false;
        setIsSubmitting(false);
      }
    }
  }

  if (loading) {
    return <div className="page-shell center-stage"><div className="card">Loading exam...</div></div>;
  }

  if (!exam) {
    return (
      <div className="page-shell center-stage">
        <div className="card">
          <h1>Unable to load exam.</h1>
          <p className="muted-text">{loadError || "Please try again from the dashboard."}</p>
          <button className="primary-button" type="button" onClick={() => navigate("/dashboard")}>Back to dashboard</button>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="page-shell exam-intro">
        <div className="card intro-card">
          <p className="eyebrow">Camera permission required</p>
          <h1>{exam.examName}</h1>
          <p className="muted-text">
            The camera is used only for monitoring. No video is stored. Tab switching, clipboard actions, and fullscreen exits are logged during the test.
          </p>
          <p className="warning-text">
            If you switch tabs more than 5 times, the exam will auto-submit immediately.
          </p>
          <label>
            <span>Choose paper year from the last 5 years</span>
            <select value={selectedYear} onChange={(event) => setSelectedYear(event.target.value)}>
              <option value="">Latest paper ({exam.paperYear})</option>
              {(exam.availableYears || []).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
          <label className="consent-row">
            <input
              type="checkbox"
              checked={cameraConsent}
              onChange={(event) => setCameraConsent(event.target.checked)}
            />
            <span>I allow camera access for exam monitoring.</span>
          </label>
          <div className="pattern-banner">
            <span>90 minutes</span>
            <span>100 questions</span>
            <span>25 Mathematics</span>
            <span>30 General Intelligence</span>
            <span>25 General Science</span>
            <span>20 Current Affairs</span>
          </div>
          <div className="intro-metrics">
            <span>{exam.totalQuestions || exam.questions.length} questions</span>
            <span>{exam.durationMinutes} minutes</span>
            <span>{exam.sections.length} sections</span>
          </div>
          <p className="muted-text">
            Negative marking: -{exam.scoring?.negativeMark ?? 0.33} for each incorrect answer.
          </p>
          <button className="primary-button" type="button" onClick={startExam} disabled={!cameraConsent}>
            Allow camera access and start exam
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell exam-layout">
      <header className="topbar card">
        <div>
          <p className="eyebrow">Attempt in progress</p>
          <h1>{exam.examName}</h1>
          <p className="muted-text">Candidate: {user?.name}</p>
        </div>
        <div className="topbar-actions">
          <span className="badge">Answered {answeredCount}/{totalQuestions}</span>
          <Timer durationMinutes={exam.durationMinutes} active={started && !paused} onExpire={submitExam} />
          <button className="secondary-button" type="button" onClick={togglePause}>
            {paused ? "Resume" : "Pause"}
          </button>
          <button className="primary-button" type="button" onClick={submitExam} disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit now"}
          </button>
        </div>
      </header>

      {paused ? (
        <div className="card pause-banner">
          <strong>Exam paused.</strong>
          <span className="muted-text">Timer and monitoring are paused. Resume when ready.</span>
          <button className="secondary-button" type="button" onClick={togglePause}>Resume exam</button>
        </div>
      ) : null}

      {submitError ? (
        <div className="card" style={{ marginBottom: "1.5rem" }}>
          <p className="form-error">{submitError}</p>
        </div>
      ) : null}

      <div className="exam-grid">
        <div className="exam-main">
          {currentQuestion ? (
            <QuestionCard
              question={currentQuestion}
              selectedOption={answers[currentQuestion.id] || ""}
              onSelect={(option) => setAnswers((current) => ({ ...current, [currentQuestion.id]: option }))}
              markedForReview={Boolean(reviewMap[currentQuestion.id])}
              onToggleReview={() => setReviewMap((current) => ({ ...current, [currentQuestion.id]: !current[currentQuestion.id] }))}
              disabled={paused || isSubmitting}
            />
          ) : null}

          <div className="card nav-card">
            <div className="nav-filters">
              {[
                { value: "all", label: "All" },
                { value: "answered", label: "Answered" },
                { value: "unanswered", label: "Unanswered" },
                { value: "review", label: "Review" }
              ].map((filter) => (
                <button
                  key={filter.value}
                  className={`filter-button ${filterMode === filter.value ? "active" : ""}`}
                  type="button"
                  onClick={() => setFilterMode(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <button className="secondary-button" type="button" onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))} disabled={paused || isSubmitting}>
              Previous
            </button>
            <div className="navigator-strip">
              {filteredQuestions.map(({ question, index }) => (
                <button
                  key={question.id}
                  type="button"
                  className={`nav-dot ${index === currentIndex ? "active" : ""} ${answers[question.id] ? "answered" : ""} ${reviewMap[question.id] ? "review" : ""}`}
                  onClick={() => setCurrentIndex(index)}
                  disabled={paused || isSubmitting}
                  title={`Question ${index + 1}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <button className="secondary-button" type="button" onClick={() => setCurrentIndex((index) => Math.min(questions.length - 1, index + 1))} disabled={paused || isSubmitting}>
              Next
            </button>
          </div>
        </div>

        <MonitoringPanel
          status={monitoring.status}
          alerts={monitoring.alerts}
          tabSwitchCount={protection.tabSwitchCount}
          fullscreenWarnings={protection.fullscreenWarnings}
          blockedActions={protection.blockedActions}
          facePresent={monitoring.facePresent}
          multipleFaces={monitoring.multipleFaces}
          lookingAway={monitoring.lookingAway}
        />
      </div>
    </div>
  );
}

import { store } from "../models/store.js";

function calculateResults(questions, answers, scoring) {
  const answerMap = new Map(answers.map((answer) => [Number(answer.questionId), answer.selectedOption]));
  const sectionTotals = {};
  const sectionMisses = {};
  const negativeMark = scoring?.negativeMark ?? 0.33;

  let score = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  for (const question of questions) {
    sectionTotals[question.section] = (sectionTotals[question.section] || 0) + 1;
    const selectedOption = answerMap.get(question.id);
    const isCorrect = selectedOption === question.correctOption;

    if (!selectedOption) {
      unansweredCount += 1;
      sectionMisses[question.section] = (sectionMisses[question.section] || 0) + 1;
      continue;
    }

    if (isCorrect) {
      score += 1;
      correctCount += 1;
      continue;
    }

    score -= negativeMark;
    incorrectCount += 1;
    sectionMisses[question.section] = (sectionMisses[question.section] || 0) + 1;
  }

  const totalQuestions = questions.length;
  const accuracy = totalQuestions === 0 ? 0 : Number(((correctCount / totalQuestions) * 100).toFixed(2));
  const weakAreas = Object.entries(sectionMisses).map(([section, missed]) => ({
    section,
    missed,
    total: sectionTotals[section],
    accuracy: Number((((sectionTotals[section] - missed) / sectionTotals[section]) * 100).toFixed(2))
  }));

  return {
    score: Number(score.toFixed(2)),
    totalQuestions,
    accuracy,
    weakAreas,
    correctCount,
    incorrectCount,
    unansweredCount
  };
}

export async function getExam(req, res) {
  const year = req.query.year;
  const paper = await store.getExamPaper(year);
  const questions = (paper?.questions || []).filter((question) => (req.query.section ? question.section === req.query.section : true)).map(({ correctOption, ...question }) => question);

  if (!paper) {
    return res.status(404).json({ message: "No exam paper found" });
  }

  return res.json({
    examName: paper.examName,
    durationMinutes: paper.durationMinutes,
    totalQuestions: paper.totalQuestions,
    paperYear: paper.paperYear,
    availableYears: paper.availableYears,
    sections: paper.sections,
    sectionBreakdown: paper.sectionBreakdown,
    scoring: paper.scoring,
    questions
  });
}

export async function submitExam(req, res) {
  const {
    answers = [],
    tabSwitchCount = 0,
    faceAlerts = [],
    fullscreenWarnings = 0,
    submissionReason = "manual",
    paperYear
  } = req.body;
  const paper = await store.getExamPaper(paperYear);

  if (!paper) {
    return res.status(404).json({ message: "No exam paper found" });
  }

  const answerMap = new Map(answers.map((answer) => [Number(answer.questionId), answer.selectedOption]));
  const result = calculateResults(paper.questions, answers, paper.scoring);
  const answeredCount = result.correctCount + result.incorrectCount;
  const answerSheet = paper.questions.map((question) => ({
    id: question.id,
    section: question.section,
    statement: question.statement,
    optionA: question.optionA,
    optionB: question.optionB,
    optionC: question.optionC,
    optionD: question.optionD,
    correctOption: question.correctOption,
    selectedOption: answerMap.get(question.id) || null
  }));

  const attempt = await store.saveAttempt({
    userId: req.user.id,
    examName: paper.examName,
    paperYear: paper.paperYear,
    ...result,
    answers,
    answerSummary: {
      correct: result.correctCount,
      incorrect: result.incorrectCount,
      unanswered: result.unansweredCount,
      answered: answeredCount
    },
    monitoringSummary: {
      tabSwitchCount,
      faceAlerts,
      fullscreenWarnings,
      submissionReason
    }
  });

  if (tabSwitchCount || faceAlerts.length || fullscreenWarnings || submissionReason !== "manual") {
    await store.saveCheatingLog({
      userId: req.user.id,
      eventType: "monitoring-summary",
      details: {
        tabSwitchCount,
        faceAlerts,
        fullscreenWarnings,
        submissionReason,
        attemptId: attempt.id,
        paperYear: paper.paperYear
      }
    });
  }

  return res.json({
    attemptId: attempt.id,
    ...result,
    scoring: paper.scoring,
    answerSummary: attempt.answerSummary,
    answerSheet,
    monitoringSummary: attempt.monitoringSummary,
    paperYear: paper.paperYear
  });
}

export async function getMyAttempts(req, res) {
  const attempts = await store.getAttemptsByUserId(req.user.id);
  
  return res.json({
    attempts: attempts.map((attempt) => ({
      id: attempt.id,
      examName: attempt.examName,
      paperYear: attempt.paperYear,
      score: attempt.score,
      totalQuestions: attempt.totalQuestions,
      accuracy: attempt.accuracy,
      weakAreas: attempt.weakAreas,
      submittedAt: attempt.submittedAt,
      monitoringSummary: attempt.monitoringSummary
    }))
  });
}

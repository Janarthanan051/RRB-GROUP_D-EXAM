import { store } from "../models/store.js";

export async function listQuestions(req, res) {
  return res.json(await store.listQuestions(req.query.year));
}

export async function addQuestion(req, res) {
  const requiredFields = ["section", "statement", "optionA", "optionB", "optionC", "optionD", "correctOption"];
  const missingField = requiredFields.find((field) => !req.body[field]);

  if (missingField) {
    return res.status(400).json({ message: `Missing field: ${missingField}` });
  }

  const question = await store.addQuestion({
    section: req.body.section,
    statement: req.body.statement,
    optionA: req.body.optionA,
    optionB: req.body.optionB,
    optionC: req.body.optionC,
    optionD: req.body.optionD,
    correctOption: req.body.correctOption,
    difficulty: req.body.difficulty || "medium"
  }, req.body.year);

  return res.status(201).json(question);
}

export async function listResults(req, res) {
  return res.json(await store.listAttempts());
}

export async function listCheatingLogs(req, res) {
  return res.json(await store.listCheatingLogs());
}

export async function getDashboardSummary(req, res) {
  const attempts = await store.listAttempts();
  const logs = await store.listCheatingLogs();

  const totalScore = attempts.reduce((sum, attempt) => sum + attempt.score, 0);
  const averageScore = attempts.length ? Number((totalScore / attempts.length).toFixed(2)) : 0;

  return res.json({
    studentsAttempted: attempts.length,
    averageScore,
    cheatingEvents: logs.length,
    latestAttempts: attempts.slice(-5).reverse()
  });
}

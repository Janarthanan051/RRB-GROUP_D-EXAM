import { Router } from "express";
import {
  addQuestion,
  getDashboardSummary,
  listCheatingLogs,
  listQuestions,
  listResults
} from "../controllers/adminController.js";
import { authenticate, requireRole } from "../middleware/authenticate.js";

const router = Router();

router.get("/summary", authenticate, requireRole("admin"), getDashboardSummary);
router.get("/questions", authenticate, requireRole("admin"), listQuestions);
router.post("/questions", authenticate, requireRole("admin"), addQuestion);
router.get("/results", authenticate, requireRole("admin"), listResults);
router.get("/cheating-logs", authenticate, requireRole("admin"), listCheatingLogs);

export default router;

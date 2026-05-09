import { Router } from "express";
import { submitExam, getExam, getMyAttempts } from "../controllers/examController.js";
import { authenticate } from "../middleware/authenticate.js";

const router = Router();

router.get("/", authenticate, getExam);
router.post("/submit", authenticate, submitExam);
router.get("/my-attempts", authenticate, getMyAttempts);

export default router;

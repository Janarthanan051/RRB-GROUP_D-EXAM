import { Router } from "express";
import { logMonitoringEvent } from "../controllers/monitoringController.js";
import { authenticate } from "../middleware/authenticate.js";

const router = Router();

router.post("/logs", authenticate, logMonitoringEvent);

export default router;

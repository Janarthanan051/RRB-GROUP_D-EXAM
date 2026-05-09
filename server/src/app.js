import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import monitoringRoutes from "./routes/monitoringRoutes.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "smart-rrb-server" });
});

app.use("/api/auth", authRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/monitoring", monitoringRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;

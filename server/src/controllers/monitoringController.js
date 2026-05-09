import { store } from "../models/store.js";

export async function logMonitoringEvent(req, res) {
  const { eventType, details = {} } = req.body;

  if (!eventType) {
    return res.status(400).json({ message: "eventType is required" });
  }

  const record = await store.saveCheatingLog({
    userId: req.user.id,
    eventType,
    details
  });

  return res.status(201).json(record);
}

import express from "express";
import { fetchInsights } from "../services/insights.js";

const router = express.Router();

router.get("/:username", async (req, res) => {
  const { username } = req.params;
  if (!/^[a-zA-Z0-9-]+$/.test(username)) return res.status(400).json({ error: "Invalid username format" });
  try {
    res.json(await fetchInsights(username));
  } catch (error) {
    console.error("Insights failed:", error.message);
    res.status(error.status || 500).json({ error: "Could not load GitHub activity." });
  }
});

export default router;

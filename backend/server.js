const express = require("express");
const cors = require("cors");
const { detectNetwork, luhnCheck, networkLogos } = require("./utils/cardUtils");
const { validationLogs } = require("./store");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: ["http://localhost:3000", "http://127.0.0.1:3000"], credentials: true }));
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// ─── Routes ───────────────────────────────────────────────

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    totalValidations: validationLogs.length,
  });
});

// Validate card
app.post("/api/validate", require("./routes/validate"));

// Logs CRUD
app.get("/api/logs", require("./routes/logs").getLogs);
app.delete("/api/logs", require("./routes/logs").deleteLogs);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n  🚀 CardVerify Backend Server`);
  console.log(`  ───────────────────────────`);
  console.log(`  Local:   http://localhost:${PORT}`);
  console.log(`  Health:  http://localhost:${PORT}/api/health`);
  console.log(`  Status:  Ready\n`);
});

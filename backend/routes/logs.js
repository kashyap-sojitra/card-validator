const { validationLogs } = require("../store");

// GET /api/logs — return recent validation logs
function getLogs(req, res) {
  const limit = Math.min(parseInt(req.query.limit) || 20, 100);
  const logs = validationLogs.slice(0, limit);
  return res.json({ logs, total: validationLogs.length });
}

// DELETE /api/logs — delete single log or clear all
function deleteLogs(req, res) {
  try {
    const { id, all } = req.body;

    if (all) {
      validationLogs.length = 0;
      return res.json({ success: true, message: "All logs cleared" });
    }

    if (id) {
      const idx = validationLogs.findIndex((l) => l.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: "Log not found" });
      }
      validationLogs.splice(idx, 1);
      return res.json({ success: true, message: "Log deleted" });
    }

    return res.status(400).json({ error: "Provide 'id' or 'all: true'" });
  } catch (err) {
    console.error("Delete error:", err.message);
    return res.status(500).json({ error: "Delete failed" });
  }
}

module.exports = { getLogs, deleteLogs };

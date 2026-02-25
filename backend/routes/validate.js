const { detectNetwork, luhnCheck, networkLogos } = require("../utils/cardUtils");
const { validationLogs } = require("../store");

module.exports = function validateCard(req, res) {
  try {
    const { cardNumber, cardHolder, expiryDate, cvv } = req.body;

    // Validation
    if (!cardNumber || typeof cardNumber !== "string") {
      return res.status(400).json({ error: "Card number is required" });
    }

    const cleanNumber = cardNumber.replace(/\s/g, "");

    if (!/^\d+$/.test(cleanNumber)) {
      return res.status(400).json({ error: "Card number must contain only digits" });
    }

    if (cleanNumber.length < 13 || cleanNumber.length > 19) {
      return res.status(400).json({ error: "Card number must be 13-19 digits" });
    }

    // Detect network
    const network = detectNetwork(cleanNumber);
    const networkName = network ? (networkLogos[network]?.name || "Unknown") : "Unknown";

    // Luhn check
    const luhnValid = luhnCheck(cleanNumber);

    // Expiry check
    let expiryValid = false;
    if (expiryDate && /^\d{2}\/\d{2}$/.test(expiryDate)) {
      const [mm, yy] = expiryDate.split("/").map(Number);
      if (mm >= 1 && mm <= 12) {
        const expiry = new Date(2000 + yy, mm);
        expiryValid = expiry > new Date();
      }
    }

    // CVV check
    let cvvValid = false;
    if (cvv) {
      const cvvClean = cvv.replace(/\D/g, "");
      cvvValid = network === "amex" ? cvvClean.length === 4 : cvvClean.length === 3;
    }

    const valid = luhnValid && network.length > 0;
    const last4 = cleanNumber.slice(-4);

    // Save to log
    const logEntry = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
      network,
      networkName,
      last4,
      luhnValid,
      expiryValid,
      cvvValid,
      valid,
      cardHolder: cardHolder || "N/A",
      timestamp: new Date().toISOString(),
    };

    validationLogs.unshift(logEntry);
    if (validationLogs.length > 100) validationLogs.pop();

    return res.json({
      id: logEntry.id,
      valid,
      network: networkName,
      networkKey: network,
      last4,
      luhnCheck: luhnValid,
      expiryValid,
      cvvValid,
      timestamp: logEntry.timestamp,
    });
  } catch (err) {
    console.error("Validation error:", err.message);
    return res.status(500).json({ error: "Validation failed" });
  }
};

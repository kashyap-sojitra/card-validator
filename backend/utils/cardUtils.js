const networkLogos = {
  visa: { name: "Visa", color: "#1A1F71" },
  mastercard: { name: "Mastercard", color: "#EB001B" },
  amex: { name: "Amex", color: "#006FCF" },
  discover: { name: "Discover", color: "#FF6600" },
  rupay: { name: "RuPay", color: "#0072BC" },
  jcb: { name: "JCB", color: "#0E4C96" },
  unionpay: { name: "UnionPay", color: "#D40000" },
  maestro: { name: "Maestro", color: "#6C6BBD" },
};

function detectNetwork(num) {
  const n = num.replace(/\s/g, "");
  if (/^4/.test(n)) return "visa";
  if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  if (/^6(?:011|5)/.test(n)) return "discover";
  if (/^60[0-9]{2}|^65[0-9]{2}|^81[0-9]{2}|^82[0-9]{2}/.test(n)) return "rupay";
  if (/^35(?:2[89]|[3-8])/.test(n)) return "jcb";
  if (/^62/.test(n)) return "unionpay";
  if (/^(50|5[6-9]|6[0-9])/.test(n)) return "maestro";
  return "";
}

function luhnCheck(num) {
  const n = num.replace(/\s/g, "");
  if (!/^\d+$/.test(n) || n.length < 13) return false;
  let sum = 0;
  let alt = false;
  for (let i = n.length - 1; i >= 0; i--) {
    let digit = parseInt(n[i], 10);
    if (alt) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function formatCardNumber(value) {
  const v = value.replace(/\D/g, "");
  const parts = [];
  for (let i = 0; i < v.length; i += 4) {
    parts.push(v.substring(i, i + 4));
  }
  return parts.join(" ");
}

function maskCard(num) {
  const clean = num.replace(/\s/g, "");
  if (clean.length < 8) return clean;
  return "•••• •••• •••• " + clean.slice(-4);
}

module.exports = { networkLogos, detectNetwork, luhnCheck, formatCardNumber, maskCard };

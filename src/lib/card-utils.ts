export const networkLogos: Record<string, { name: string; color: string; gradient: string }> = {
  visa: {
    name: "Visa",
    color: "#1A1F71",
    gradient: "from-blue-700 to-blue-500",
  },
  mastercard: {
    name: "Mastercard",
    color: "#EB001B",
    gradient: "from-red-600 to-yellow-500",
  },
  amex: {
    name: "Amex",
    color: "#006FCF",
    gradient: "from-blue-500 to-cyan-400",
  },
  discover: {
    name: "Discover",
    color: "#FF6600",
    gradient: "from-orange-500 to-orange-400",
  },
  rupay: {
    name: "RuPay",
    color: "#0072BC",
    gradient: "from-blue-600 to-green-500",
  },
  jcb: {
    name: "JCB",
    color: "#0E4C96",
    gradient: "from-blue-800 to-green-600",
  },
  unionpay: {
    name: "UnionPay",
    color: "#D40000",
    gradient: "from-red-700 to-blue-700",
  },
  maestro: {
    name: "Maestro",
    color: "#6C6BBD",
    gradient: "from-blue-600 to-red-500",
  },
};

export function detectNetwork(num: string): string {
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

export function luhnCheck(num: string): boolean {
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

export const testCards = [
  { network: "visa", number: "4111 1111 1111 1111", name: "Visa" },
  { network: "mastercard", number: "5500 0000 0000 0004", name: "Mastercard" },
  { network: "amex", number: "3782 822463 10005", name: "Amex" },
  { network: "discover", number: "6011 1111 1111 1117", name: "Discover" },
  { network: "jcb", number: "3530 1113 3330 0000", name: "JCB" },
  { network: "unionpay", number: "6200 0000 0000 0005", name: "UnionPay" },
];

export function formatCardNumber(value: string): string {
  const v = value.replace(/\D/g, "");
  const parts = [];
  for (let i = 0; i < v.length; i += 4) {
    parts.push(v.substring(i, i + 4));
  }
  return parts.join(" ");
}

export function maskCard(num: string): string {
  const clean = num.replace(/\s/g, "");
  if (clean.length < 8) return clean;
  return "•••• •••• •••• " + clean.slice(-4);
}

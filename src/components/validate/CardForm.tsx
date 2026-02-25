"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback, useRef, useEffect } from "react";
import { CreditCard, User, Calendar, Lock, Loader2, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { detectNetwork, luhnCheck, formatCardNumber, testCards } from "@/lib/card-utils";
import type { ValidationResult } from "@/types";

interface CardFormProps {
  onCardNumberChange: (value: string) => void;
  onCardHolderChange: (value: string) => void;
  onExpiryChange: (value: string) => void;
  onCvvChange: (value: string) => void;
  onCvvFocus: () => void;
  onCvvBlur: () => void;
  onNetworkChange: (network: string) => void;
  onLuhnChange: (valid: boolean | null) => void;
  onExpiryValidChange: (valid: boolean | null) => void;
  onValidationResult: (result: ValidationResult) => void;
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cvv: string;
}

export default function CardForm({
  onCardNumberChange,
  onCardHolderChange,
  onExpiryChange,
  onCvvChange,
  onCvvFocus,
  onCvvBlur,
  onNetworkChange,
  onLuhnChange,
  onExpiryValidChange,
  onValidationResult,
  cardNumber,
  cardHolder,
  expiry,
  cvv,
}: CardFormProps) {
  const [loading, setLoading] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [resultBanner, setResultBanner] = useState<ValidationResult | null>(null);
  const numberInputRef = useRef<HTMLInputElement>(null);

  // Auto-detect network as user types
  useEffect(() => {
    const raw = cardNumber.replace(/\s/g, "");
    if (raw.length >= 1) {
      const net = detectNetwork(raw);
      onNetworkChange(net);
    } else {
      onNetworkChange("");
    }

    if (raw.length >= 13) {
      onLuhnChange(luhnCheck(raw));
    } else {
      onLuhnChange(null);
    }
  }, [cardNumber, onNetworkChange, onLuhnChange]);

  // Validate expiry
  useEffect(() => {
    if (expiry.length === 5) {
      const [mm, yy] = expiry.split("/");
      const month = parseInt(mm, 10);
      const year = parseInt("20" + yy, 10);
      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYear = now.getFullYear();
      const valid = month >= 1 && month <= 12 && (year > currentYear || (year === currentYear && month >= currentMonth));
      onExpiryValidChange(valid);
    } else {
      onExpiryValidChange(null);
    }
  }, [expiry, onExpiryValidChange]);

  const handleCardNumberInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/\D/g, "").slice(0, 19);
      onCardNumberChange(formatCardNumber(raw));
    },
    [onCardNumberChange]
  );

  const handleHolderInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onCardHolderChange(e.target.value.toUpperCase());
    },
    [onCardHolderChange]
  );

  const handleExpiryInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      let val = e.target.value.replace(/\D/g, "").slice(0, 4);
      if (val.length >= 2) {
        val = val.slice(0, 2) + "/" + val.slice(2);
      }
      onExpiryChange(val);
    },
    [onExpiryChange]
  );

  const handleCvvInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onCvvChange(e.target.value.replace(/\D/g, "").slice(0, 4));
    },
    [onCvvChange]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setSubmitState("loading");
    setResultBanner(null);

    const cleanNumber = cardNumber.replace(/\s/g, "");

    // Client-side validation (always available)
    const clientNetwork = detectNetwork(cleanNumber);
    const clientLuhn = luhnCheck(cleanNumber);
    let clientExpiryValid = false;
    if (expiry.length === 5) {
      const [mm, yy] = expiry.split("/");
      const month = parseInt(mm, 10);
      const year = parseInt("20" + yy, 10);
      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYear = now.getFullYear();
      clientExpiryValid = month >= 1 && month <= 12 && (year > currentYear || (year === currentYear && month >= currentMonth));
    }

    try {
      const res = await fetch("/api/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardNumber: cleanNumber,
          cardHolder: cardHolder,
          expiryDate: expiry,
          cvv: cvv,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();

      // Guard against malformed responses
      if (typeof data.valid === "undefined" && typeof data.luhnCheck === "undefined") {
        throw new Error("Invalid API response");
      }

      const result: ValidationResult = {
        id: data.id || Date.now().toString(),
        cardNumber: cardNumber,
        cardHolder: cardHolder,
        expiryDate: expiry,
        network: data.network || "",
        valid: data.valid,
        luhnCheck: data.luhnCheck,
        expiryValid: data.expiryValid,
        last4: data.last4 || cleanNumber.slice(-4),
        timestamp: data.timestamp || new Date().toISOString(),
      };

      setSubmitState(data.valid ? "success" : "error");
      setResultBanner(result);
      onValidationResult(result);

      setTimeout(() => setSubmitState("idle"), 3000);
    } catch {
      // Fallback: use client-side validation when API is unreachable
      const networkName = clientNetwork
        ? ({ visa: "Visa", mastercard: "Mastercard", amex: "Amex", discover: "Discover", rupay: "RuPay", jcb: "JCB", unionpay: "UnionPay", maestro: "Maestro" }[clientNetwork] || "Unknown")
        : "Unknown";

      const isValid = clientLuhn && clientNetwork.length > 0 && clientExpiryValid;

      const result: ValidationResult = {
        id: Date.now().toString(),
        cardNumber: cardNumber,
        cardHolder: cardHolder,
        expiryDate: expiry,
        network: networkName,
        valid: isValid,
        luhnCheck: clientLuhn,
        expiryValid: clientExpiryValid,
        last4: cleanNumber.slice(-4),
        timestamp: new Date().toISOString(),
      };

      setSubmitState(isValid ? "success" : "error");
      setResultBanner(result);
      onValidationResult(result);

      setTimeout(() => setSubmitState("idle"), 3000);
    } finally {
      setLoading(false);
    }
  };

  const fillTestCard = (card: (typeof testCards)[0]) => {
    onCardNumberChange(card.number);
    onCardHolderChange("JOHN DOE");
    onExpiryChange("12/28");
    onCvvChange("123");
  };

  const isFormValid = cardNumber.replace(/\s/g, "").length >= 13 && cardHolder.length > 0 && expiry.length === 5 && cvv.length >= 3;

  return (
    <div className="space-y-5">
      {/* Glassmorphic Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative rounded-2xl overflow-hidden"
      >
        {/* Animated border */}
        <div className="absolute inset-0 rounded-2xl p-[1px]">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/20 via-transparent to-blue-500/20" />
        </div>

        <div className="relative bg-[rgba(15,15,25,0.8)] backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/[0.08]">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Card Number */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-medium text-white/50 uppercase tracking-wider">
                <CreditCard className="w-3.5 h-3.5" />
                Card Number
              </label>
              <div className="relative group">
                <input
                  ref={numberInputRef}
                  type="text"
                  value={cardNumber}
                  onChange={handleCardNumberInput}
                  placeholder="0000 0000 0000 0000"
                  className="w-full h-12 px-4 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/20 text-sm tracking-wider outline-none transition-all duration-300 focus:border-violet-500/50 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/20"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                  autoComplete="off"
                />
                {/* Network icon glow */}
                <AnimatePresence>
                  {detectNetwork(cardNumber.replace(/\s/g, "")) && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Card Holder */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-medium text-white/50 uppercase tracking-wider">
                <User className="w-3.5 h-3.5" />
                Card Holder
              </label>
              <input
                type="text"
                value={cardHolder}
                onChange={handleHolderInput}
                placeholder="JOHN DOE"
                className="w-full h-12 px-4 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/20 text-sm tracking-wider uppercase outline-none transition-all duration-300 focus:border-violet-500/50 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/20"
                autoComplete="off"
              />
            </div>

            {/* Expiry + CVV row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-medium text-white/50 uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5" />
                  Expiry
                </label>
                <input
                  type="text"
                  value={expiry}
                  onChange={handleExpiryInput}
                  placeholder="MM/YY"
                  className="w-full h-12 px-4 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/20 text-sm tracking-wider outline-none transition-all duration-300 focus:border-violet-500/50 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/20"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                  autoComplete="off"
                />
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-medium text-white/50 uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5" />
                  CVV
                </label>
                <input
                  type="password"
                  value={cvv}
                  onChange={handleCvvInput}
                  onFocus={onCvvFocus}
                  onBlur={onCvvBlur}
                  placeholder="•••"
                  maxLength={4}
                  className="w-full h-12 px-4 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/20 text-sm tracking-[0.3em] outline-none transition-all duration-300 focus:border-violet-500/50 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/20"
                  autoComplete="off"
                />
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={!isFormValid || loading}
              className={`
                relative w-full h-13 rounded-xl font-semibold text-sm overflow-hidden transition-all duration-300
                ${
                  !isFormValid
                    ? "bg-white/5 text-white/20 cursor-not-allowed border border-white/5"
                    : submitState === "success"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : submitState === "error"
                    ? "bg-red-500/20 text-red-300 border border-red-500/30"
                    : "bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500 shadow-lg shadow-violet-500/20"
                }
              `}
              whileTap={isFormValid && !loading ? { scale: 0.98 } : {}}
            >
              <AnimatePresence mode="wait">
                {submitState === "loading" ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Validating...
                  </motion.span>
                ) : submitState === "success" ? (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Card Valid!
                  </motion.span>
                ) : submitState === "error" ? (
                  <motion.span
                    key="error"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    Invalid Card
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Validate Card
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* Result Banner */}
      <AnimatePresence>
        {resultBanner && (
          <motion.div
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className={`
              rounded-xl p-4 border backdrop-blur-sm
              ${
                resultBanner.valid
                  ? "bg-emerald-500/10 border-emerald-500/20"
                  : "bg-red-500/10 border-red-500/20"
              }
            `}
          >
            <div className="flex items-start gap-3">
              {resultBanner.valid ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold ${resultBanner.valid ? "text-emerald-300" : "text-red-300"}`}>
                  {resultBanner.valid ? "Card is Valid" : "Card is Invalid"}
                </p>
                <div className="mt-1.5 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-white/40">Network</span>
                    <p className="text-white/70 capitalize">{resultBanner.network || "Unknown"}</p>
                  </div>
                  <div>
                    <span className="text-white/40">Luhn</span>
                    <p className={resultBanner.luhnCheck ? "text-emerald-400" : "text-red-400"}>
                      {resultBanner.luhnCheck ? "Pass" : "Fail"}
                    </p>
                  </div>
                  <div>
                    <span className="text-white/40">Expiry</span>
                    <p className={resultBanner.expiryValid ? "text-emerald-400" : "text-red-400"}>
                      {resultBanner.expiryValid ? "Valid" : "Invalid"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Test Cards Quick Fill */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="space-y-2"
      >
        <p className="text-[10px] font-medium text-white/30 uppercase tracking-wider">Quick Fill — Test Cards</p>
        <div className="flex flex-wrap gap-1.5">
          {testCards.map((card) => (
            <button
              key={card.network}
              onClick={() => fillTestCard(card)}
              className="px-2.5 py-1 rounded-lg text-[10px] font-medium bg-white/[0.04] border border-white/[0.08] text-white/40 hover:text-white/70 hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
            >
              {card.name}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

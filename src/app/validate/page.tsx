"use client";

import { useState, useCallback, useEffect } from "react";
import AnimatedBackground from "@/components/validate/AnimatedBackground";
import ValidateNavbar from "@/components/validate/ValidateNavbar";
import CardPreview from "@/components/validate/CardPreview";
import StatusPills from "@/components/validate/StatusPills";
import CardForm from "@/components/validate/CardForm";
import ValidationHistory from "@/components/validate/ValidationHistory";
import type { LogEntry, ValidationResult } from "@/types";

export default function ValidatePage() {
  // Card state
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [network, setNetwork] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const [luhnValid, setLuhnValid] = useState<boolean | null>(null);
  const [expiryValid, setExpiryValid] = useState<boolean | null>(null);

  // History logs
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // Fetch existing logs on mount
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("/api/logs");
        if (res.ok) {
          const data = await res.json();
          setLogs(data.logs || []);
        }
      } catch {
        // Silently fail — in-memory will be empty on fresh start
      }
    };
    fetchLogs();
  }, []);

  const handleCvvFocus = useCallback(() => setIsFlipped(true), []);
  const handleCvvBlur = useCallback(() => setIsFlipped(false), []);

  const handleValidationResult = useCallback((result: ValidationResult) => {
    const log: LogEntry = {
      id: result.id,
      cardNumber: result.cardNumber,
      cardHolder: result.cardHolder,
      expiryDate: result.expiryDate,
      network: result.network,
      valid: result.valid,
      luhnCheck: result.luhnCheck,
      expiryValid: result.expiryValid,
      last4: result.last4,
      timestamp: result.timestamp,
    };
    setLogs((prev) => [log, ...prev]);
  }, []);

  const handleDeleteLog = useCallback(async (id: string) => {
    try {
      await fetch("/api/logs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    } catch {
      // Continue with local removal regardless
    }
    setLogs((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const handleClearAll = useCallback(async () => {
    try {
      await fetch("/api/logs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ all: true }),
      });
    } catch {
      // Continue with local removal regardless
    }
    setLogs([]);
  }, []);

  const hasInput = cardNumber.replace(/\s/g, "").length > 0;

  return (
    <div className="relative min-h-screen bg-[#07070a] text-white overflow-hidden">
      <AnimatedBackground />
      <ValidateNavbar />

      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text mb-2">Card Validation</h1>
          <p className="text-sm text-white/40">Enter card details to verify using Luhn algorithm &amp; network detection</p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left column: Card Preview + Status Pills (sticky on desktop) */}
          <div className="lg:sticky lg:top-24">
            <CardPreview
              cardNumber={cardNumber}
              cardHolder={cardHolder}
              expiry={expiry}
              cvv={cvv}
              network={network}
              isFlipped={isFlipped}
            />
            <StatusPills
              network={network}
              luhnValid={luhnValid}
              expiryValid={expiryValid}
              hasInput={hasInput}
            />
          </div>

          {/* Right column: Form + History */}
          <div className="space-y-6">
            <CardForm
              cardNumber={cardNumber}
              cardHolder={cardHolder}
              expiry={expiry}
              cvv={cvv}
              onCardNumberChange={setCardNumber}
              onCardHolderChange={setCardHolder}
              onExpiryChange={setExpiry}
              onCvvChange={setCvv}
              onCvvFocus={handleCvvFocus}
              onCvvBlur={handleCvvBlur}
              onNetworkChange={setNetwork}
              onLuhnChange={setLuhnValid}
              onExpiryValidChange={setExpiryValid}
              onValidationResult={handleValidationResult}
            />
            <ValidationHistory
              logs={logs}
              onDelete={handleDeleteLog}
              onClearAll={handleClearAll}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

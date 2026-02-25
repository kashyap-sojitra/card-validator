"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Radar,
  CheckCircle2,
  Globe,
  Code2,
  Shield,
  List,
  Copy,
  Check,
} from "lucide-react";

/* ===== Section Header ===== */
function SectionHeader() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  return (
    <div ref={ref} className="text-center mb-16 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="inline-block px-3 py-1 rounded-full border border-violet-500/30 text-xs
          tracking-widest uppercase text-violet-400 mb-4"
      >
        Features
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="text-3xl lg:text-5xl font-extrabold text-white mb-4"
      >
        Everything You Need to Validate Cards
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="h-0.5 w-32 mx-auto bg-gradient-to-r from-violet-500 to-cyan-500 origin-left mb-4"
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="text-slate-400"
      >
        A complete toolkit for card verification, fraud prevention, and payment intelligence.
      </motion.p>
    </div>
  );
}

/* ===== CARD 1: Network Detection ===== */
function NetworkDetectionCard() {
  const [active, setActive] = useState(0);
  const networks = ["Visa", "Mastercard", "Amex", "Discover"];
  const colors = ["#1A1F71", "#EB001B", "#006FCF", "#FF6600"];

  useEffect(() => {
    const interval = setInterval(() => setActive((p) => (p + 1) % 4), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Radar className="w-8 h-8 text-violet-400" />
          <div className="absolute inset-0 animate-ping">
            <div className="w-8 h-8 rounded-full border border-violet-400/30" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-white">Real-Time Network Detection</h3>
      </div>
      <p className="text-sm text-slate-400">
        Instantly identify the card network from the first digits entered. Support for all
        major networks worldwide.
      </p>
      <div className="flex gap-2 mt-4">
        {networks.map((n, i) => (
          <div
            key={n}
            className="px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-500"
            style={{
              background: i === active ? `${colors[i]}22` : "rgba(255,255,255,0.03)",
              borderWidth: 1,
              borderColor: i === active ? `${colors[i]}66` : "rgba(255,255,255,0.07)",
              color: i === active ? "#fff" : "#64748b",
              boxShadow: i === active ? `0 0 15px ${colors[i]}33` : "none",
            }}
          >
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===== CARD 2: Luhn Validation ===== */
function LuhnCard() {
  const [typed, setTyped] = useState("");
  const [showCheck, setShowCheck] = useState(false);
  const fullNumber = "4111 1111 1111 1111";

  useEffect(() => {
    let idx = 0;
    setShowCheck(false);
    setTyped("");
    const interval = setInterval(() => {
      if (idx < fullNumber.length) {
        setTyped(fullNumber.slice(0, idx + 1));
        idx++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowCheck(true), 400);
        setTimeout(() => {
          setShowCheck(false);
          setTyped("");
          idx = 0;
        }, 3500);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="w-8 h-8 text-emerald-400" />
        <h3 className="text-xl font-bold text-white">Luhn Algorithm Validation</h3>
      </div>
      <p className="text-sm text-slate-400">
        Industry-standard Luhn check ensures every card number passes mathematical validation.
      </p>
      <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-sm text-white/70">
        {typed}
        {!showCheck && <span className="animate-pulse text-violet-400">|</span>}
      </div>
      {showCheck && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 text-emerald-400 text-sm"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <motion.path
              d="M20 6L9 17l-5-5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4 }}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Luhn check passed
        </motion.div>
      )}
    </div>
  );
}

/* ===== CARD 3: Networks Supported ===== */
function NetworksSupportedCard() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const networkList = [
    { name: "Visa", color: "#1A1F71" },
    { name: "Mastercard", color: "#EB001B" },
    { name: "Amex", color: "#006FCF" },
    { name: "Discover", color: "#FF6600" },
    { name: "RuPay", color: "#0072BC" },
    { name: "JCB", color: "#0E4C96" },
    { name: "UnionPay", color: "#D40000" },
    { name: "Maestro", color: "#6C6BBD" },
  ];

  return (
    <div ref={ref} className="space-y-4">
      <div className="flex items-center gap-3">
        <Globe className="w-8 h-8 text-cyan-400" />
        <h3 className="text-xl font-bold text-white">8 Networks Supported</h3>
      </div>
      <p className="text-sm text-slate-400">
        Global coverage across all major card networks.
      </p>
      <div className="grid grid-cols-4 sm:grid-cols-4 gap-2 mt-4">
        {networkList.map((n, i) => (
          <motion.div
            key={n.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 200 }}
            className="group flex items-center justify-center px-2 py-2 rounded-lg
              bg-white/5 border border-white/10 text-xs font-medium text-slate-400
              hover:scale-110 transition-all duration-300 cursor-default"
            style={{ "--hover-color": n.color } as React.CSSProperties}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = `${n.color}66`;
              (e.currentTarget as HTMLElement).style.boxShadow = `0 0 15px ${n.color}33`;
              (e.currentTarget as HTMLElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
              (e.currentTarget as HTMLElement).style.color = "#94a3b8";
            }}
          >
            {n.name}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ===== CARD 4: API Integration ===== */
function APICard() {
  const [copied, setCopied] = useState(false);
  const code = `fetch("/api/validate", {
  method: "POST",
  body: JSON.stringify({
    cardNumber: "4111111111111111"
  })
})`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Code2 className="w-8 h-8 text-violet-400" />
        <h3 className="text-xl font-bold text-white">Instant API Integration</h3>
      </div>
      <p className="text-sm text-slate-400">
        Simple RESTful API. Integrate in minutes with any language.
      </p>
      <div className="relative bg-[#0a0a14] border border-white/10 rounded-xl p-4 font-mono text-xs leading-relaxed">
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 p-1.5 rounded-md bg-white/5 hover:bg-white/10 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
        </button>
        <pre className="text-slate-300 overflow-x-auto">
          <span className="syntax-keyword">fetch</span>
          <span className="syntax-string">(&quot;/api/validate&quot;</span>, {"{"}{"\n"}
          {"  "}<span className="syntax-property">method</span>: <span className="syntax-string">&quot;POST&quot;</span>,{"\n"}
          {"  "}<span className="syntax-property">body</span>: <span className="syntax-keyword">JSON</span>.stringify({"{"}{"\n"}
          {"    "}<span className="syntax-property">cardNumber</span>: <span className="syntax-string">&quot;4111...1111&quot;</span>{"\n"}
          {"  "}{"}"})
          {"\n"}{"}"})
        </pre>
      </div>
    </div>
  );
}

/* ===== CARD 5: Security ===== */
function SecurityCard() {
  const [activeNode, setActiveNode] = useState(0);
  const nodes = ["Input", "Sanitize", "Validate", "Mask", "Log"];

  useEffect(() => {
    const interval = setInterval(() => setActiveNode((p) => (p + 1) % 5), 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Shield className="w-8 h-8 text-violet-400" />
        <h3 className="text-xl font-bold text-white">Enterprise-Grade Security</h3>
      </div>
      <p className="text-sm text-slate-400">
        Multi-layer security pipeline. Cards are sanitized, validated, masked, and logged — never stored.
      </p>
      <div className="flex items-center gap-1 mt-4 overflow-x-auto pb-2">
        {nodes.map((node, i) => (
          <div key={node} className="flex items-center">
            <div
              className="px-3 py-2 rounded-lg text-xs font-medium transition-all duration-500 whitespace-nowrap"
              style={{
                background: i === activeNode ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                borderWidth: 1,
                borderColor: i === activeNode ? "rgba(124,58,237,0.5)" : "rgba(255,255,255,0.07)",
                color: i === activeNode ? "#a855f7" : "#64748b",
                boxShadow: i === activeNode ? "0 0 15px rgba(124,58,237,0.2)" : "none",
              }}
            >
              {node}
            </div>
            {i < nodes.length - 1 && (
              <svg width="24" height="12" viewBox="0 0 24 12" className="mx-0.5 shrink-0">
                <path
                  d="M0 6h18M14 2l4 4-4 4"
                  stroke={i < activeNode ? "#7c3aed" : "#ffffff15"}
                  strokeWidth="1.5"
                  fill="none"
                  className="transition-colors duration-500"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===== CARD 6: Validation Logs ===== */
function LogsCard() {
  const [logs, setLogs] = useState([
    { network: "Visa", last4: "1111", valid: true, id: 1 },
    { network: "Amex", last4: "0005", valid: true, id: 2 },
    { network: "MC", last4: "0004", valid: false, id: 3 },
  ]);

  useEffect(() => {
    const newEntries = [
      { network: "Discover", last4: "1117", valid: true },
      { network: "JCB", last4: "0000", valid: true },
      { network: "Visa", last4: "4242", valid: true },
      { network: "MC", last4: "5556", valid: false },
    ];
    let idx = 0;
    const interval = setInterval(() => {
      const entry = newEntries[idx % newEntries.length];
      setLogs((prev) => [{ ...entry, id: Date.now() }, ...prev.slice(0, 2)]);
      idx++;
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <List className="w-8 h-8 text-cyan-400" />
        <h3 className="text-xl font-bold text-white">Validation History &amp; Logs</h3>
      </div>
      <p className="text-sm text-slate-400">
        Track every validation with detailed logs and audit trails.
      </p>
      <div className="space-y-2 mt-4">
        {logs.map((log) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-between bg-white/5 border border-white/10
              rounded-lg px-3 py-2 text-xs"
          >
            <span className="text-white/70 font-medium w-16">{log.network}</span>
            <span className="font-mono text-slate-500">•••• {log.last4}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                log.valid
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-rose-500/10 text-rose-400"
              }`}
            >
              {log.valid ? "Valid" : "Invalid"}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ===== Main Features Grid ===== */
export default function Features() {
  const cardBase =
    "glass-card p-8 h-full transition-all duration-300 hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)] hover:-translate-y-1";

  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader />

        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
          {/* Row 1: Network Detection + Luhn — balanced hero row */}
          <FeatureCardWrapper className="md:col-span-6 lg:col-span-7" delay={0}>
            <div className={`${cardBase} relative overflow-hidden`}>
              {/* subtle accent glow */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-48 h-48 rounded-full bg-violet-500/[0.07] blur-3xl" />
              <NetworkDetectionCard />
            </div>
          </FeatureCardWrapper>

          <FeatureCardWrapper className="md:col-span-6 lg:col-span-5" delay={0.1}>
            <div className={cardBase}>
              <LuhnCard />
            </div>
          </FeatureCardWrapper>

          {/* Row 2: Networks + API + Logs — equal-thirds info row */}
          <FeatureCardWrapper className="md:col-span-3 lg:col-span-4" delay={0.2}>
            <div className={cardBase}>
              <NetworksSupportedCard />
            </div>
          </FeatureCardWrapper>

          <FeatureCardWrapper className="md:col-span-3 lg:col-span-4" delay={0.25}>
            <div className={`${cardBase} relative overflow-hidden`}>
              <div className="pointer-events-none absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-cyan-500/[0.06] blur-3xl" />
              <APICard />
            </div>
          </FeatureCardWrapper>

          <FeatureCardWrapper className="md:col-span-6 lg:col-span-4" delay={0.3}>
            <div className={cardBase}>
              <LogsCard />
            </div>
          </FeatureCardWrapper>

          {/* Row 3: Security — full-width pipeline */}
          <FeatureCardWrapper className="md:col-span-6 lg:col-span-12" delay={0.35}>
            <div className={`${cardBase} relative overflow-hidden`}>
              <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-24 rounded-full bg-violet-500/[0.04] blur-3xl" />
              <SecurityCard />
            </div>
          </FeatureCardWrapper>
        </div>
      </div>
    </section>
  );
}

function FeatureCardWrapper({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

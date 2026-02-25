"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Lock, Eye, Gauge, ShieldCheck } from "lucide-react";

const securityPoints = [
  {
    Icon: Lock,
    title: "End-to-End Encryption",
    description: "All data in transit is encrypted via TLS 1.3. Your card data never touches an unencrypted channel.",
  },
  {
    Icon: Eye,
    title: "Card Masking",
    description: "Only the last 4 digits are ever stored. Full card numbers are immediately discarded after validation.",
  },
  {
    Icon: Gauge,
    title: "Rate Limiting",
    description: "10 requests/min per IP to prevent card enumeration attacks and brute-force attempts.",
  },
  {
    Icon: ShieldCheck,
    title: "Input Sanitization",
    description: "All inputs are cleaned and validated server-side before any processing occurs.",
  },
];

const orbitBadges = [
  { label: "HTTPS", duration: "20s" },
  { label: "Encrypted", duration: "25s" },
  { label: "Rate Limited", duration: "30s" },
  { label: "Masked", duration: "22s" },
];

export default function Security() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="security" ref={ref} className="relative py-32 px-6 bg-[#080810]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-3 py-1 rounded-full border border-violet-500/30 text-xs
              tracking-widest uppercase text-violet-400 mb-4"
          >
            Security
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white mb-4"
          >
            Built With Security at the Core
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400"
          >
            We never store full card numbers. Ever.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Shield Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-64 h-64">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full border-2 border-violet-500/20 animate-[blob-drift-4_15s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-cyan-500/10 animate-[blob-drift-4_20s_linear_infinite_reverse]" />

              {/* Shield */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <svg width="120" height="140" viewBox="0 0 120 140" fill="none">
                    <defs>
                      <linearGradient id="shieldGrad" x1="0" y1="0" x2="120" y2="140">
                        <stop stopColor="#7c3aed" />
                        <stop offset="1" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M60 10L10 35V70C10 100 30 125 60 135C90 125 110 100 110 70V35L60 10Z"
                      stroke="url(#shieldGrad)"
                      strokeWidth="2"
                      fill="rgba(124,58,237,0.05)"
                      initial={{ pathLength: 0 }}
                      animate={inView ? { pathLength: 1 } : {}}
                      transition={{ duration: 2, delay: 0.5 }}
                    />
                  </svg>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Lock className="w-10 h-10 text-violet-400" />
                  </motion.div>
                </div>
              </div>

              {/* Orbiting badges */}
              {orbitBadges.map((badge, i) => (
                <div
                  key={badge.label}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    animation: `orbit-${i + 1} ${badge.duration} linear infinite`,
                  }}
                >
                  <div className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-400 whitespace-nowrap">
                    {badge.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Security Points */}
          <div className="space-y-6">
            {securityPoints.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex gap-4 group"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-white/5 border border-white/10
                  flex items-center justify-center group-hover:bg-violet-500/10
                  group-hover:border-violet-500/30 transition-all duration-300">
                  <point.Icon className="w-5 h-5 text-slate-400 group-hover:text-violet-400 transition-colors" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">{point.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{point.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

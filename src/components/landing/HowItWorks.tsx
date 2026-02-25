"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Keyboard, Zap, ShieldCheck } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Enter Card Details",
    description: "User enters their card number into your checkout form or directly via the API.",
    Icon: Keyboard,
  },
  {
    num: "02",
    title: "Network Detected Instantly",
    description: "The BIN prefix is analyzed in real-time to identify the card network within milliseconds.",
    Icon: Zap,
  },
  {
    num: "03",
    title: "Validation Result",
    description: "Luhn algorithm runs, expiry is checked, and a detailed result is returned instantly.",
    Icon: ShieldCheck,
  },
];

export default function HowItWorks() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section id="how-it-works" ref={ref} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-3 py-1 rounded-full border border-violet-500/30 text-xs
              tracking-widest uppercase text-violet-400 mb-4"
          >
            How It Works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl lg:text-5xl font-extrabold text-white"
          >
            From Input to Validation in Milliseconds
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Connecting lines (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 px-[15%] pointer-events-none">
            <svg className="w-full h-4" viewBox="0 0 800 16" fill="none">
              <motion.line
                x1="0"
                y1="8"
                x2="800"
                y2="8"
                stroke="url(#lineGrad)"
                strokeWidth="2"
                strokeDasharray="8 4"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              {/* Moving dot */}
              <motion.circle
                r="4"
                fill="#7c3aed"
                animate={inView ? { cx: [0, 400, 800], cy: [8, 8, 8] } : {}}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="800" y2="0">
                  <stop stopColor="#7c3aed" />
                  <stop offset="1" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`relative glass-card p-8 text-center transition-all duration-500 ${
                activeStep === i
                  ? "border-violet-500/50 shadow-[0_0_30px_rgba(124,58,237,0.15)]"
                  : ""
              }`}
            >
              {/* Large bg number */}
              <div className="absolute top-4 right-6 text-6xl font-extrabold gradient-text opacity-10 select-none">
                {step.num}
              </div>

              <div className="relative z-10">
                <div
                  className={`w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center
                  transition-all duration-500 ${
                    activeStep === i
                      ? "bg-violet-500/20 shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                      : "bg-white/5"
                  }`}
                >
                  <step.Icon
                    className={`w-7 h-7 transition-colors duration-500 ${
                      activeStep === i ? "text-violet-400" : "text-slate-500"
                    }`}
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-12 max-w-lg mx-auto"
        >
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
              animate={{
                width: ["0%", "33%", "66%", "100%", "0%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.25, 0.5, 0.75, 1],
              }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-600">
            <span>Input</span>
            <span>Detection</span>
            <span>Result</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

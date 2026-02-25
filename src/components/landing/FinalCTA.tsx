"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Play, Lock, Clock, Shield, CreditCard } from "lucide-react";

export default function FinalCTA() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]
            rounded-full bg-violet-500/15 blur-[150px]"
        />
        <div
          className="absolute top-[30%] left-[20%] w-[400px] h-[400px] rounded-full opacity-10 blur-[100px]"
          style={{ background: "#06b6d4", animation: "blob-drift-2 30s ease-in-out infinite alternate" }}
        />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative glass-card p-12 text-center animated-border overflow-visible"
        >
          {/* Floating card icon */}
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <CreditCard className="w-16 h-16 text-violet-400" />
              <div className="absolute inset-0 bg-violet-500/20 blur-xl rounded-full" />
            </div>
          </motion.div>

          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">
            Start Validating Cards for Free
          </h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">
            No credit card required. Up and running in 5 minutes.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="/validate"
              className="group glow-button h-14 px-8 rounded-[14px] text-white font-semibold
                flex items-center gap-2"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#demo"
              className="group h-14 px-8 rounded-[14px] text-slate-300 font-semibold
                flex items-center gap-2 border border-[rgba(255,255,255,0.15)]
                hover:bg-white/5 hover:border-violet-500/30 transition-all duration-300"
            >
              View Demo
              <Play className="w-4 h-4" />
            </a>
          </div>

          {/* Trust icons */}
          <div className="flex items-center justify-center gap-6 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              Secure
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              &lt; 50ms
            </div>
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              No Storage
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

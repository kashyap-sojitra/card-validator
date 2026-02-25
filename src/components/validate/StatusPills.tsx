"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Wifi, Shield, Calendar } from "lucide-react";

interface StatusPillsProps {
  network: string;
  luhnValid: boolean | null;
  expiryValid: boolean | null;
  hasInput: boolean;
}

export default function StatusPills({ network, luhnValid, expiryValid, hasInput }: StatusPillsProps) {
  const pills = [
    {
      key: "network",
      icon: Wifi,
      label: network ? network.charAt(0).toUpperCase() + network.slice(1) : "Network",
      active: !!network,
      color: "violet",
    },
    {
      key: "luhn",
      icon: Shield,
      label: "Luhn Check",
      active: luhnValid === true,
      failed: luhnValid === false && hasInput,
      color: "emerald",
    },
    {
      key: "expiry",
      icon: Calendar,
      label: "Expiry Valid",
      active: expiryValid === true,
      failed: expiryValid === false && hasInput,
      color: "blue",
    },
  ];

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 mt-6">
      <AnimatePresence mode="popLayout">
        {pills.map((pill) => (
          <motion.div
            key={pill.key}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
              border backdrop-blur-sm transition-colors duration-300
              ${
                pill.active
                  ? pill.color === "violet"
                    ? "bg-violet-500/15 border-violet-500/30 text-violet-300"
                    : pill.color === "emerald"
                    ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                    : "bg-blue-500/15 border-blue-500/30 text-blue-300"
                  : pill.failed
                  ? "bg-red-500/10 border-red-500/30 text-red-400"
                  : "bg-white/5 border-white/10 text-white/30"
              }
            `}
          >
            <pill.icon className="w-3 h-3" />
            <span>{pill.label}</span>
            {pill.active && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`w-1.5 h-1.5 rounded-full ${
                  pill.color === "violet"
                    ? "bg-violet-400"
                    : pill.color === "emerald"
                    ? "bg-emerald-400"
                    : "bg-blue-400"
                }`}
              />
            )}
            {pill.failed && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-1.5 h-1.5 rounded-full bg-red-400"
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Clock, CheckCircle2, XCircle, CreditCard } from "lucide-react";
import { useState } from "react";
import type { LogEntry } from "@/types";

interface ValidationHistoryProps {
  logs: LogEntry[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export default function ValidationHistory({ logs, onDelete, onClearAll }: ValidationHistoryProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    // Small delay for animation
    await new Promise((r) => setTimeout(r, 200));
    onDelete(id);
    setDeletingId(null);
  };

  const formatTime = (ts: string) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="relative rounded-2xl overflow-hidden"
    >
      {/* Subtle border gradient */}
      <div className="absolute inset-0 rounded-2xl p-[1px]">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.06] to-transparent" />
      </div>

      <div className="relative bg-[rgba(15,15,25,0.6)] backdrop-blur-xl rounded-2xl border border-white/[0.06]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-white/40" />
            <span className="text-xs font-medium text-white/50 uppercase tracking-wider">Validation History</span>
            {logs.length > 0 && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/5 text-white/30 border border-white/5">
                {logs.length}
              </span>
            )}
          </div>
          {logs.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-[10px] font-medium text-red-400/60 hover:text-red-400 transition-colors uppercase tracking-wider"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Content */}
        <div className="max-h-[320px] overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="popLayout">
            {logs.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 px-4"
              >
                <div className="relative mb-3">
                  <CreditCard className="w-8 h-8 text-white/10" />
                  <div className="absolute inset-0 blur-xl bg-violet-500/5" />
                </div>
                <p className="text-sm text-white/20 text-center">No validations yet</p>
                <p className="text-xs text-white/10 mt-1 text-center">Results will appear here</p>
              </motion.div>
            ) : (
              logs.map((log, i) => (
                <motion.div
                  key={log.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{
                    opacity: deletingId === log.id ? 0 : 1,
                    x: deletingId === log.id ? 100 : 0,
                  }}
                  exit={{ opacity: 0, x: 100, height: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.03,
                    layout: { duration: 0.3 },
                  }}
                  className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors group"
                >
                  {/* Status dot */}
                  <div className="shrink-0">
                    {log.valid ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-400" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm text-white/70 font-medium"
                        style={{ fontFamily: "var(--font-jetbrains)" }}
                      >
                        •••• {log.last4}
                      </span>
                      {log.network && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/30 capitalize border border-white/5">
                          {log.network}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-white/25 mt-0.5">{formatTime(log.timestamp)}</p>
                  </div>

                  {/* Checks */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                        log.luhnCheck
                          ? "bg-emerald-500/10 text-emerald-400/70"
                          : "bg-red-500/10 text-red-400/70"
                      }`}
                    >
                      L
                    </span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                        log.expiryValid
                          ? "bg-emerald-500/10 text-emerald-400/70"
                          : "bg-red-500/10 text-red-400/70"
                      }`}
                    >
                      E
                    </span>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(log.id)}
                    className="shrink-0 p-1 rounded-md opacity-0 group-hover:opacity-100 text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

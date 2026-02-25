"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => {
    if (!mounted) return [];
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2,
      dur: 18 + Math.random() * 22,
      delay: Math.random() * 8,
      color:
        i % 3 === 0
          ? "rgba(124,58,237,0.25)"
          : i % 3 === 1
          ? "rgba(6,182,212,0.25)"
          : "rgba(255,255,255,0.1)",
    }));
  }, [mounted]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Gradient blobs */}
      <div
        className="absolute w-[700px] h-[700px] rounded-full opacity-[0.14] blur-[140px]"
        style={{
          top: "10%",
          left: "5%",
          background: "#7c3aed",
          animation: "blob-drift-1 25s ease-in-out infinite alternate",
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-[0.12] blur-[130px]"
        style={{
          bottom: "5%",
          right: "5%",
          background: "#06b6d4",
          animation: "blob-drift-2 30s ease-in-out infinite alternate",
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-[0.10] blur-[120px]"
        style={{
          top: "40%",
          right: "30%",
          background: "#4f46e5",
          animation: "blob-drift-3 28s ease-in-out infinite alternate",
        }}
      />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
          animate={{ y: [0, -150, -300], opacity: [0, 0.7, 0] }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

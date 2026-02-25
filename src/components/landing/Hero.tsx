"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Play, ChevronDown, Star } from "lucide-react";
import { networkLogos } from "@/lib/card-utils";

const networks = ["visa", "mastercard", "amex", "discover", "jcb", "unionpay"];
const networkColors: Record<string, string> = {
  visa: "#1A1F71",
  mastercard: "#EB001B",
  amex: "#006FCF",
  discover: "#FF6600",
  jcb: "#003087",
  unionpay: "#00447C",
};

const typewriterSequences = [
  { number: "4111 1111 1111 1111", network: "Visa" },
  { number: "5500 0000 0000 0004", network: "Mastercard" },
  { number: "3782 822463 10005", network: "Amex" },
  { number: "6011 1111 1111 1117", network: "Discover" },
  { number: "3530 1113 3330 0000", network: "JCB" },
  { number: "6200 0000 0000 0005", network: "UnionPay" },
];

function FloatingParticles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(
    () =>
      mounted
        ? Array.from({ length: 40 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: 1 + Math.random() * 2,
            duration: 15 + Math.random() * 25,
            delay: Math.random() * 10,
            color:
              i % 3 === 0
                ? "rgba(124,58,237,0.3)"
                : i % 3 === 1
                ? "rgba(6,182,212,0.3)"
                : "rgba(255,255,255,0.15)",
          }))
        : [],
    [mounted]
  );

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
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
          animate={{
            y: [0, -200, -400],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

function CreditCardVisual({ network }: { network: string }) {
  const info = networkLogos[network] || networkLogos.visa;
  const color = networkColors[network] || "#7c3aed";
  const isVisa = network === "visa";
  const isMastercard = network === "mastercard";
  const isAmex = network === "amex";
  const isDiscover = network === "discover";
  const isJcb = network === "jcb";
  const isUnionpay = network === "unionpay";

  // Mouse-tracking 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    rotateY.set(x * 20);
    rotateX.set(-y * 15);
  }, [mouseX, mouseY, rotateX, rotateY]);

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return (
    <motion.div
      className="relative w-full max-w-[380px] rounded-2xl overflow-hidden"
      style={{
        aspectRatio: "1.586 / 1",
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 800,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Animated glowing border */}
      <motion.div
        className="absolute -inset-[1px] rounded-2xl z-0"
        animate={
          isVisa
            ? {
                background: [
                  "conic-gradient(from 0deg, #1565C050, transparent 40%, #42a5f530, transparent 70%, #1565C050)",
                  "conic-gradient(from 120deg, #1565C050, transparent 40%, #42a5f530, transparent 70%, #1565C050)",
                  "conic-gradient(from 240deg, #1565C050, transparent 40%, #42a5f530, transparent 70%, #1565C050)",
                  "conic-gradient(from 360deg, #1565C050, transparent 40%, #42a5f530, transparent 70%, #1565C050)",
                ],
              }
            : isMastercard
            ? {
                background: [
                  "conic-gradient(from 0deg, #EB001B50, transparent 40%, #FF5F0030, transparent 70%, #EB001B50)",
                  "conic-gradient(from 120deg, #EB001B50, transparent 40%, #FF5F0030, transparent 70%, #EB001B50)",
                  "conic-gradient(from 240deg, #EB001B50, transparent 40%, #FF5F0030, transparent 70%, #EB001B50)",
                  "conic-gradient(from 360deg, #EB001B50, transparent 40%, #FF5F0030, transparent 70%, #EB001B50)",
                ],
              }
            : isAmex
            ? {
                background: [
                  "conic-gradient(from 0deg, #c8c8cd50, transparent 40%, #adadb230, transparent 70%, #c8c8cd50)",
                  "conic-gradient(from 120deg, #c8c8cd50, transparent 40%, #adadb230, transparent 70%, #c8c8cd50)",
                  "conic-gradient(from 240deg, #c8c8cd50, transparent 40%, #adadb230, transparent 70%, #c8c8cd50)",
                  "conic-gradient(from 360deg, #c8c8cd50, transparent 40%, #adadb230, transparent 70%, #c8c8cd50)",
                ],
              }
            : isDiscover
            ? {
                background: [
                  "conic-gradient(from 0deg, #3a3a3f50, transparent 40%, #FF660025, transparent 70%, #3a3a3f50)",
                  "conic-gradient(from 120deg, #3a3a3f50, transparent 40%, #FF660025, transparent 70%, #3a3a3f50)",
                  "conic-gradient(from 240deg, #3a3a3f50, transparent 40%, #FF660025, transparent 70%, #3a3a3f50)",
                  "conic-gradient(from 360deg, #3a3a3f50, transparent 40%, #FF660025, transparent 70%, #3a3a3f50)",
                ],
              }
            : isJcb
            ? {
                background: [
                  "conic-gradient(from 0deg, #0051A550, transparent 40%, #1A6DD430, transparent 70%, #0051A550)",
                  "conic-gradient(from 120deg, #0051A550, transparent 40%, #1A6DD430, transparent 70%, #0051A550)",
                  "conic-gradient(from 240deg, #0051A550, transparent 40%, #1A6DD430, transparent 70%, #0051A550)",
                  "conic-gradient(from 360deg, #0051A550, transparent 40%, #1A6DD430, transparent 70%, #0051A550)",
                ],
              }
            : isUnionpay
            ? {
                background: [
                  "conic-gradient(from 0deg, #0d284750, transparent 40%, #00B4B425, transparent 70%, #0d284750)",
                  "conic-gradient(from 120deg, #0d284750, transparent 40%, #00B4B425, transparent 70%, #0d284750)",
                  "conic-gradient(from 240deg, #0d284750, transparent 40%, #00B4B425, transparent 70%, #0d284750)",
                  "conic-gradient(from 360deg, #0d284750, transparent 40%, #00B4B425, transparent 70%, #0d284750)",
                ],
              }
            : {
                background: [
                  `conic-gradient(from 0deg, ${color}50, transparent 40%, ${color}30, transparent 70%, ${color}50)`,
                  `conic-gradient(from 120deg, ${color}50, transparent 40%, ${color}30, transparent 70%, ${color}50)`,
                  `conic-gradient(from 240deg, ${color}50, transparent 40%, ${color}30, transparent 70%, ${color}50)`,
                  `conic-gradient(from 360deg, ${color}50, transparent 40%, ${color}30, transparent 70%, ${color}50)`,
                ],
              }
        }
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      {/* Card body */}
      <div
        className="absolute inset-[1px] rounded-2xl p-6 z-10 overflow-hidden"
        style={{
          background: isVisa
            ? "linear-gradient(135deg, #0f47af 0%, #1a6dd4 40%, #2196f3 70%, #1976d2 100%)"
            : isMastercard
            ? "linear-gradient(135deg, #1a1a1f 0%, #2a2028 25%, #1f1520 50%, #2a1a25 75%, #181018 100%)"
            : isAmex
            ? "linear-gradient(135deg, #a3a3a8 0%, #c8c8cd 30%, #d8d8dd 55%, #bdbdc2 80%, #adadb2 100%)"
            : isDiscover
            ? "linear-gradient(135deg, #1a1a1e 0%, #2a2a2f 25%, #333338 50%, #2a2a2f 75%, #1e1e22 100%)"
            : isJcb
            ? "linear-gradient(135deg, #002E6E 0%, #0051A5 30%, #1A6DD4 55%, #2B88E6 80%, #0060C0 100%)"
            : isUnionpay
            ? "linear-gradient(140deg, #0a1628 0%, #0d2847 25%, #112e52 45%, #153565 65%, #0d2a4a 85%, #091e38 100%)"
            : `linear-gradient(145deg, ${color}18, #0a0a16 35%, #0c0c1a 65%, ${color}0a)`,
        }}
      >
        {/* ── Visa geometric overlays ── */}
        {isVisa && (
          <>
            {/* Large triangular shape — left */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-20%",
                left: "-15%",
                width: "75%",
                height: "140%",
                background:
                  "linear-gradient(160deg, rgba(30,100,200,0.6) 0%, rgba(20,70,170,0.35) 60%, transparent 100%)",
                clipPath: "polygon(0 0, 100% 15%, 65% 100%, 0 85%)",
              }}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            {/* Diagonal accent — top right */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-10%",
                right: "-5%",
                width: "55%",
                height: "80%",
                background:
                  "linear-gradient(200deg, rgba(40,130,230,0.45) 0%, rgba(25,90,190,0.2) 50%, transparent 100%)",
                clipPath: "polygon(35% 0, 100% 0, 100% 85%, 0% 50%)",
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            />
            {/* Subtle middle stripe */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "25%",
                left: "10%",
                width: "85%",
                height: "50%",
                background:
                  "linear-gradient(135deg, rgba(50,140,240,0.18) 0%, transparent 60%)",
                clipPath: "polygon(0 30%, 100% 0, 100% 70%, 0 100%)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
            {/* Holographic shimmer band */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 42%, rgba(255,255,255,0.06) 48%, transparent 55%)",
                backgroundSize: "250% 100%",
              }}
              animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            {/* Edge light sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%)",
                backgroundSize: "300% 100%",
              }}
              animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
          </>
        )}

        {/* ── Mastercard geometric overlays ── */}
        {isMastercard && (
          <>
            {/* Red circle glow — right */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-30%",
                right: "-20%",
                width: "75%",
                height: "160%",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(235,0,27,0.18) 0%, rgba(235,0,27,0.06) 50%, transparent 75%)",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            {/* Orange circle glow — center-left */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "5%",
                left: "-25%",
                width: "70%",
                height: "150%",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(247,158,27,0.12) 0%, rgba(255,95,0,0.04) 50%, transparent 70%)",
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            />
            {/* Warm shimmer sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(105deg, transparent 25%, rgba(255,150,50,0.12) 38%, rgba(255,200,100,0.06) 45%, transparent 55%)",
                backgroundSize: "250% 100%",
              }}
              animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            {/* Edge light sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,140,50,0.06) 50%, transparent 100%)",
                backgroundSize: "300% 100%",
              }}
              animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
            {/* Subtle noise texture */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.03]"
              style={{
                backgroundImage: "repeating-linear-gradient(45deg, transparent 0px, transparent 2px, rgba(255,150,50,0.15) 2px, rgba(255,150,50,0.15) 3px)",
                backgroundSize: "5px 5px",
              }}
            />
          </>
        )}

        {/* ── Amex Platinum overlays ── */}
        {isAmex && (
          <>
            {/* Centurion medallion circle */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-15%",
                left: "-10%",
                width: "75%",
                height: "130%",
                borderRadius: "50%",
                border: "1.5px solid rgba(0,0,0,0.08)",
                background: "radial-gradient(circle at 45% 48%, rgba(180,180,185,0.35) 0%, rgba(160,160,165,0.15) 40%, transparent 70%)",
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            {/* Inner concentric ring */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-5%",
                left: "0%",
                width: "58%",
                height: "110%",
                borderRadius: "50%",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            {/* Second inner ring */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "5%",
                left: "8%",
                width: "42%",
                height: "90%",
                borderRadius: "50%",
                border: "1px solid rgba(0,0,0,0.05)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            />
            {/* Centurion helmet crest */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "8%",
                left: "12%",
                width: "30%",
                height: "55%",
                borderRadius: "50% 50% 40% 40%",
                background: "linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.02) 60%, transparent 100%)",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            />
            {/* Fine engraving texture */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.035]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 4px), repeating-linear-gradient(90deg, transparent 0px, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
                backgroundSize: "4px 4px",
              }}
            />
            {/* Radial engraving curves */}
            <div
              className="absolute pointer-events-none opacity-[0.04]"
              style={{
                top: "-20%",
                left: "-15%",
                width: "80%",
                height: "140%",
                backgroundImage: "repeating-radial-gradient(circle at 35% 50%, transparent 0px, transparent 18px, rgba(0,0,0,0.12) 18px, rgba(0,0,0,0.12) 19px)",
              }}
            />
            {/* Platinum shimmer sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.22) 35%, rgba(255,255,255,0.1) 42%, transparent 52%)",
                backgroundSize: "250% 100%",
              }}
              animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
            />
            {/* Edge highlight */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)",
                backgroundSize: "300% 100%",
              }}
              animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
            />
          </>
        )}

        {/* ── Discover dark brushed metal overlays ── */}
        {isDiscover && (
          <>
            {/* Horizontal brushed metal texture */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.06]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent 0px, transparent 1px, rgba(255,255,255,0.12) 1px, rgba(255,255,255,0.12) 2px)",
                backgroundSize: "100% 3px",
              }}
            />
            {/* Subtle radial glow — left */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-30%",
                left: "-20%",
                width: "70%",
                height: "160%",
                borderRadius: "50%",
                background: "radial-gradient(ellipse at 40% 50%, rgba(255,255,255,0.04) 0%, transparent 60%)",
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            {/* Orange accent glow — bottom right */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                bottom: "-20%",
                right: "-10%",
                width: "50%",
                height: "80%",
                borderRadius: "50%",
                background: "radial-gradient(ellipse at 60% 60%, rgba(255,100,0,0.06) 0%, transparent 60%)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            />
            {/* Diagonal highlight */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-10%",
                right: "-5%",
                width: "60%",
                height: "120%",
                background: "linear-gradient(155deg, transparent 30%, rgba(255,255,255,0.025) 45%, transparent 60%)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            {/* Metallic shimmer sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.08) 38%, rgba(255,255,255,0.03) 45%, transparent 55%)",
                backgroundSize: "250% 100%",
              }}
              animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            {/* Edge light sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
                backgroundSize: "300% 100%",
              }}
              animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
          </>
        )}

        {/* ── Default overlays for other networks ── */}
        {!isVisa && !isMastercard && !isAmex && !isDiscover && !isJcb && !isUnionpay && (
          <>
            {/* Top edge highlight */}
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            {/* Holographic overlay */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(105deg, transparent 30%, ${color}15 45%, rgba(6,182,212,0.08) 55%, transparent 70%)`,
                backgroundSize: "200% 200%",
                animation: "hero-holo-shift 4s ease-in-out infinite",
              }}
            />

            {/* Light sweep shimmer */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none opacity-[0.12]"
              style={{
                backgroundImage:
                  "linear-gradient(105deg, transparent 0%, transparent 35%, rgba(255,255,255,0.4) 42%, rgba(255,255,255,0.15) 48%, transparent 55%, transparent 100%)",
                backgroundSize: "250% 100%",
                animation: "hero-card-shimmer 3.5s ease-in-out infinite",
              }}
            />

            {/* Inner glow */}
            <motion.div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              animate={{
                background: [
                  `radial-gradient(ellipse at 20% 20%, ${color}15, transparent 60%)`,
                  `radial-gradient(ellipse at 80% 80%, ${color}15, transparent 60%)`,
                  `radial-gradient(ellipse at 20% 80%, ${color}15, transparent 60%)`,
                  `radial-gradient(ellipse at 20% 20%, ${color}15, transparent 60%)`,
                ],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}

        {/* ── JCB Royal Blue overlays ── */}
        {isJcb && (
          <>
            {/* Large sweeping blue gradient band — left */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-25%", left: "-20%", width: "80%", height: "150%",
                background: "linear-gradient(160deg, rgba(0,60,140,0.55) 0%, rgba(0,80,180,0.3) 50%, transparent 100%)",
                clipPath: "polygon(0 0, 85% 10%, 60% 100%, 0 90%)",
              }}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            {/* Diagonal accent — top right */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-15%", right: "-10%", width: "55%", height: "85%",
                background: "linear-gradient(200deg, rgba(30,120,220,0.4) 0%, rgba(15,80,180,0.15) 50%, transparent 100%)",
                clipPath: "polygon(30% 0, 100% 0, 100% 80%, 0% 55%)",
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            />
            {/* Gold accent line */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "12%", left: "5%", right: "5%", height: "1px",
                background: "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.35) 30%, rgba(212,175,55,0.5) 50%, rgba(212,175,55,0.35) 70%, transparent 100%)",
              }}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            />
            {/* Holographic shimmer */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 42%, rgba(255,255,255,0.06) 48%, transparent 55%)",
                backgroundSize: "250% 100%",
              }}
              animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            {/* Edge light sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%)",
                backgroundSize: "300% 100%",
              }}
              animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
          </>
        )}

        {/* ── UnionPay deep navy overlays ── */}
        {isUnionpay && (
          <>
            {/* Large sweeping dark navy band — left */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-30%", left: "-15%", width: "70%", height: "160%",
                background: "linear-gradient(160deg, rgba(10,35,70,0.7) 0%, rgba(15,50,100,0.35) 50%, transparent 100%)",
                clipPath: "polygon(0 0, 90% 15%, 55% 100%, 0 85%)",
              }}
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            {/* Diagonal teal accent — top right */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "-15%", right: "-8%", width: "50%", height: "80%",
                background: "linear-gradient(200deg, rgba(0,180,180,0.12) 0%, rgba(0,120,160,0.06) 50%, transparent 100%)",
                clipPath: "polygon(30% 0, 100% 0, 100% 80%, 0 55%)",
              }}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            />
            {/* Digital circuit dots */}
            <motion.div
              className="absolute inset-0 pointer-events-none opacity-[0.08]"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(0,200,200,0.8) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.08 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            />
            {/* Teal glow orb — center right */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                top: "15%", right: "5%", width: "35%", height: "60%",
                borderRadius: "50%",
                background: "radial-gradient(ellipse, rgba(0,180,180,0.08) 0%, transparent 65%)",
              }}
              animate={{ opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Holographic shimmer */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.08) 42%, rgba(0,200,200,0.06) 48%, transparent 55%)",
                backgroundSize: "250% 100%",
              }}
              animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
            />
            {/* Edge light sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(0,180,200,0.05) 50%, transparent 100%)",
                backgroundSize: "300% 100%",
              }}
              animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
          </>
        )}

        <div className="relative z-10 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            {/* EMV Chip with contactless waves */}
            <div className="flex items-center gap-2">
              <div className="w-11 h-8 rounded-md overflow-hidden relative">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(145deg, #e8c171 0%, #d4a046 50%, #b8862d 100%)",
                  }}
                />
                <div className="absolute inset-[3px] rounded-sm border border-black/10">
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-black/8" />
                  <div className="absolute top-0 bottom-0 left-1/2 w-px bg-black/8" />
                  <div className="absolute top-[30%] left-0 right-0 h-px bg-black/5" />
                  <div className="absolute top-[70%] left-0 right-0 h-px bg-black/5" />
                </div>
                {/* Chip glint */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%)",
                    backgroundSize: "200% 200%",
                  }}
                  animate={{ backgroundPosition: ["0% 0%", "200% 200%"] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                  }}
                />
                {/* Visa chip glow */}
                {isVisa && (
                  <motion.div
                    className="absolute inset-0 rounded-md"
                    style={{ boxShadow: "0 0 12px 2px rgba(212,167,106,0.35)" }}
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                {/* Mastercard chip glow */}
                {isMastercard && (
                  <motion.div
                    className="absolute inset-0 rounded-md"
                    style={{ boxShadow: "0 0 14px 3px rgba(255,120,0,0.35)" }}
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                {/* Amex chip glow */}
                {isAmex && (
                  <motion.div
                    className="absolute inset-0 rounded-md"
                    style={{ boxShadow: "0 0 14px 3px rgba(190,190,195,0.45)" }}
                    animate={{ opacity: [0.35, 0.75, 0.35] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                {/* Discover chip glow */}
                {isDiscover && (
                  <motion.div
                    className="absolute inset-0 rounded-md"
                    style={{ boxShadow: "0 0 12px 2px rgba(255,140,0,0.25)" }}
                    animate={{ opacity: [0.3, 0.65, 0.3] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                {/* JCB chip glow */}
                {isJcb && (
                  <motion.div
                    className="absolute inset-0 rounded-md"
                    style={{ boxShadow: "0 0 12px 2px rgba(212,167,106,0.35)" }}
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                {/* UnionPay chip glow */}
                {isUnionpay && (
                  <motion.div
                    className="absolute inset-0 rounded-md"
                    style={{ boxShadow: "0 0 12px 2px rgba(0,180,180,0.25)" }}
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
              </div>
              {/* Contactless waves */}
              <svg width="20" height="20" viewBox="0 0 24 24" className={isAmex ? "text-gray-500/40" : isMastercard ? "text-orange-300/40" : "text-white/30"}>
                <motion.path
                  d="M9.5 14.5a5 5 0 0 1 0-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ opacity: 0.2, pathLength: 0 }}
                  animate={{ opacity: [0.2, 0.6, 0.2], pathLength: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.path
                  d="M12.5 17a8 8 0 0 0 0-10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ opacity: 0.2, pathLength: 0 }}
                  animate={{ opacity: [0.2, 0.6, 0.2], pathLength: [0, 1, 0] }}
                  transition={{ duration: 2, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.path
                  d="M15.5 19.5a12 12 0 0 0 0-15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ opacity: 0.2, pathLength: 0 }}
                  animate={{ opacity: [0.2, 0.6, 0.2], pathLength: [0, 1, 0] }}
                  transition={{ duration: 2, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>
            </div>
            {/* Network name / Visa logo / Mastercard logo */}
            <AnimatePresence mode="wait">
              {isVisa ? (
                <motion.svg
                  key="visa-logo"
                  viewBox="0 0 780 500"
                  className="w-20 h-auto drop-shadow-[0_2px_8px_rgba(255,255,255,0.25)]"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <path
                    d="M293.2 348.73l33.36-195.76h53.35l-33.38 195.76H293.2zm246.11-191.54c-10.57-3.98-27.17-8.22-47.89-8.22-52.83 0-90.07 26.66-90.33 64.87-.26 28.24 26.58 43.97 46.89 53.36 20.84 9.6 27.84 15.73 27.75 24.31-.13 13.13-16.63 19.12-32.03 19.12-21.41 0-32.79-2.97-50.33-10.31l-6.9-3.13-7.51 44.07c12.49 5.49 35.6 10.25 59.6 10.49 56.19 0 92.72-26.36 93.07-67.14.17-22.38-14.04-39.39-44.87-53.42-18.68-9.1-30.13-15.17-30.01-24.39 0-8.17 9.68-16.91 30.61-16.91 17.46-.27 30.14 3.54 40 7.52l4.78 2.27 7.27-42.49m137.31-4.22h-41.31c-12.81 0-22.39 3.5-28.02 16.31l-79.49 180.45h56.16s9.18-24.2 11.25-29.52c6.14 0 60.67.08 68.47.08 1.6 6.89 6.5 29.44 6.5 29.44h49.63l-43.19-196.76zm-65.84 126.75c4.43-11.32 21.3-54.88 21.3-54.88-.31.52 4.39-11.37 7.08-18.75l3.61 16.95s10.24 46.87 12.39 56.68h-44.38zm-378.67-126.75L178.9 295.6l-5.43-26.32c-16.24-17.86-42.38-38.94-68.84-50.4L152.78 348.6l56.57-.07 84.14-195.59h-56.58"
                    fill="#ffffff"
                  />
                  <path
                    d="M131.92 152.97H46.38l-.68 4.07c67.1 16.28 111.48 55.57 129.89 102.82l-18.73-90.23c-3.23-12.4-12.59-16.16-24.94-16.66"
                    fill="rgba(255,255,255,0.8)"
                  />
                </motion.svg>
              ) : isMastercard ? (
                <motion.svg
                  key="mc-logo"
                  width={48}
                  height={36}
                  viewBox="0 0 48 36"
                  className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)]"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <circle cx={20} cy={18} r={16} fill="#EB001B" opacity="0.9" />
                  <circle cx={28} cy={18} r={16} fill="#F79E1B" opacity="0.9" />
                  <clipPath id="mc-hero-clip">
                    <circle cx={20} cy={18} r={16} />
                  </clipPath>
                  <circle cx={28} cy={18} r={16} fill="#FF5F00" opacity="0.9" clipPath="url(#mc-hero-clip)" />
                </motion.svg>
              ) : isAmex ? (
                <motion.svg
                  key="amex-logo"
                  width={100}
                  height={45}
                  viewBox="0 0 200 90"
                  className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <text x="100" y="32" textAnchor="middle" fill="#1a1a1a" fontFamily="'Arial Black', 'Helvetica Neue', sans-serif" fontWeight="900" fontSize="28" letterSpacing="3">AMERICAN</text>
                  <text x="100" y="68" textAnchor="middle" fill="#1a1a1a" fontFamily="'Arial Black', 'Helvetica Neue', sans-serif" fontWeight="900" fontSize="28" letterSpacing="3">EXPRESS</text>
                </motion.svg>
              ) : isDiscover ? (
                <motion.svg
                  key="discover-logo"
                  width={120}
                  height={22}
                  viewBox="0 0 155 28"
                  className="drop-shadow-[0_2px_6px_rgba(255,140,0,0.2)]"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <text x="2" y="21" textAnchor="start" fill="#ffffff" fontFamily="'Helvetica Neue', Arial, sans-serif" fontWeight="700" fontSize="21" letterSpacing="1.5">DISCOVER</text>
                  <circle cx="137" cy="14" r="11" fill="#FF6600" />
                </motion.svg>
              ) : isJcb ? (
                <motion.svg
                  key="jcb-logo"
                  width={48}
                  height={36}
                  viewBox="0 0 48 36"
                  className="drop-shadow-[0_2px_6px_rgba(0,80,180,0.3)]"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <rect x="2" y="2" width="12" height="32" rx="3" fill="#0066B2" />
                  <text x="8" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">J</text>
                  <rect x="18" y="2" width="12" height="32" rx="3" fill="#E2232A" />
                  <text x="24" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">C</text>
                  <rect x="34" y="2" width="12" height="32" rx="3" fill="#009B3A" />
                  <text x="40" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">B</text>
                </motion.svg>
              ) : isUnionpay ? (
                <motion.svg
                  key="unionpay-logo"
                  width={100}
                  height={38}
                  viewBox="-5 0 113 42"
                  className="drop-shadow-[0_2px_6px_rgba(0,100,130,0.3)]"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <rect x="3" y="2" width="20" height="38" rx="3.5" fill="#E21836" transform="skewX(-7)" />
                  <rect x="15" y="2" width="20" height="38" rx="3.5" fill="#00447C" transform="skewX(-7)" />
                  <rect x="27" y="2" width="20" height="38" rx="3.5" fill="#007B84" transform="skewX(-7)" />
                  <text x="50" y="25" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="12.5" letterSpacing="-0.2" opacity="0.95">UnionPay</text>
                  <text x="50" y="37" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="600" fontSize="7" opacity="0.55">银联</text>
                </motion.svg>
              ) : (
                <motion.span
                  key={info.name}
                  initial={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  transition={{ duration: 0.4 }}
                  className="text-sm font-bold tracking-wider"
                  style={{ color: `${color}cc` }}
                >
                  {info.name}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Card number with staggered reveal */}
          <div
            className={`font-mono text-xl tracking-[0.18em] flex items-center gap-[0.18em] ${
              isVisa || isDiscover || isJcb || isUnionpay || isMastercard
                ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
                : isAmex
                ? "text-gray-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.3)]"
                : "text-white/85"
            }`}
          >
            {["••••", "••••", "••••", "1111"].map((group, gi) => (
              <motion.span
                key={gi}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 * gi, duration: 0.4 }}
              >
                {group}
              </motion.span>
            ))}
          </div>

          <div className="flex justify-between text-xs">
            <div>
              <p className={`text-[9px] uppercase tracking-wider mb-0.5 ${isAmex ? 'text-gray-500/70' : isMastercard ? 'text-orange-200/40' : 'text-white/25'}`}>Card Holder</p>
              <span className={isVisa || isDiscover || isJcb || isUnionpay || isMastercard ? "text-white/80 tracking-wide" : isAmex ? "text-gray-700 tracking-wide" : "text-white/55 tracking-wide"}>
                CARDHOLDER NAME
              </span>
            </div>
            <div className="text-right">
              <p className={`text-[9px] uppercase tracking-wider mb-0.5 ${isAmex ? 'text-gray-500/70' : isMastercard ? 'text-orange-200/40' : 'text-white/25'}`}>Expires</p>
              <span className={isVisa || isDiscover || isJcb || isUnionpay || isMastercard ? "text-white/80" : isAmex ? "text-gray-700" : "text-white/55"}>12/26</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const [currentNetwork, setCurrentNetwork] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [seqIndex, setSeqIndex] = useState(0);

  const { scrollY } = useScroll();
  const blobY = useTransform(scrollY, [0, 800], [0, 160]);

  // Network cycling for card visual
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNetwork((prev) => (prev + 1) % networks.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const seq = typewriterSequences[seqIndex];
    let charIndex = 0;
    setTypedText("");
    setShowResult(false);

    const typeInterval = setInterval(() => {
      if (charIndex < seq.number.length) {
        setTypedText(seq.number.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => setShowResult(true), 300);
        setTimeout(() => {
          setShowResult(false);
          setSeqIndex((prev) => (prev + 1) % typewriterSequences.length);
        }, 2500);
      }
    }, 60);

    return () => clearInterval(typeInterval);
  }, [seqIndex]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.03 },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-16">
      {/* Background Blobs */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: blobY }}>
        <div
          className="absolute top-[10%] left-[10%] w-[700px] h-[700px] rounded-full opacity-[0.12] blur-[120px]"
          style={{ background: "#7c3aed", animation: "blob-drift-1 30s ease-in-out infinite alternate" }}
        />
        <div
          className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full opacity-[0.10] blur-[120px]"
          style={{ background: "#06b6d4", animation: "blob-drift-2 35s ease-in-out infinite alternate" }}
        />
        <div
          className="absolute top-[20%] right-[20%] w-[500px] h-[500px] rounded-full opacity-[0.12] blur-[120px]"
          style={{ background: "#4f46e5", animation: "blob-drift-3 25s ease-in-out infinite alternate" }}
        />
        <div
          className="absolute bottom-[20%] left-[20%] w-[400px] h-[400px] rounded-full opacity-[0.10] blur-[120px]"
          style={{ background: "#a855f7", animation: "blob-drift-4 40s linear infinite" }}
        />
      </motion.div>

      {/* Dot Grid */}
      <div className="absolute inset-0 dot-grid opacity-[0.03] pointer-events-none" />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Two-Column Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT — Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm mb-6
                bg-violet-500/10 border border-violet-500/20 shimmer"
            >
              <span className="text-yellow-400">⚡</span>
              <span className="text-white/90">Trusted by 10,000+ Developers Worldwide</span>
            </motion.div>

            {/* Headlines */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="mb-6"
            >
              <motion.h1 variants={wordVariants} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1]">
                <span className="text-white">Validate Any Card.</span>
              </motion.h1>
              <motion.h1
                variants={wordVariants}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] gradient-text"
              >
                Instantly.
              </motion.h1>
              <motion.h1 variants={wordVariants} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1]">
                <span className="text-white">With Zero Friction.</span>
              </motion.h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-lg sm:text-xl text-slate-400 max-w-xl leading-relaxed mb-8"
            >
              Real-time credit &amp; debit card network detection, Luhn algorithm
              validation, and fraud prevention — all in one powerful API.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-8"
            >
              <a
                href="/validate"
                className="group glow-button h-14 px-8 rounded-[14px] text-white font-semibold
                  flex items-center gap-2 text-base"
              >
                <span className="group-hover:animate-spin inline-block" style={{ animationDuration: "2s" }}>✦</span>
                Start Validating Free
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#demo"
                className="group h-14 px-8 rounded-[14px] text-slate-300 font-semibold
                  flex items-center gap-2 text-base border border-[rgba(255,255,255,0.15)]
                  hover:bg-white/5 hover:border-violet-500/30 transition-all duration-300"
              >
                View Live Demo
                <Play className="w-4 h-4 transition-all duration-300 group-hover:scale-110" />
              </a>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4"
            >
              <div className="flex -space-x-2">
                {["A", "S", "P", "M", "J"].map((initial, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#04040a] bg-gradient-to-br
                      from-violet-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white"
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <span className="text-sm text-slate-400">
                Join 10,000+ developers already using CardVerify
              </span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Card Visual */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 1.0, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            {/* Animated glow beneath card */}
            <motion.div
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-2/3 h-28 rounded-full blur-[80px]"
              animate={{
                background: [
                  `${networkColors.visa}40`,
                  `${networkColors.mastercard}40`,
                  `${networkColors.amex}40`,
                  `${networkColors.discover}40`,
                  `${networkColors.visa}40`,
                ],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-16 bg-cyan-500/8 blur-[50px] rounded-full" />

            {/* Orbiting particles */}
            <div className="absolute inset-0 -m-8 pointer-events-none">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    background: i === 0 ? "rgba(124,58,237,0.6)" : i === 1 ? "rgba(6,182,212,0.5)" : "rgba(168,85,247,0.4)",
                    boxShadow: i === 0 ? "0 0 8px rgba(124,58,237,0.4)" : i === 1 ? "0 0 8px rgba(6,182,212,0.3)" : "0 0 8px rgba(168,85,247,0.3)",
                    top: "50%",
                    left: "50%",
                  }}
                  animate={{
                    rotate: [0 + i * 120, 360 + i * 120],
                    x: [0, Math.cos((i * 2.094)) * 180],
                    y: [0, Math.sin((i * 2.094)) * 120],
                  }}
                  transition={{
                    duration: 10 + i * 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ))}
            </div>

            <motion.div
              className="relative glass-card p-8 flex flex-col items-center gap-5 w-full max-w-md"
              style={{
                transformStyle: "preserve-3d",
              }}
              animate={{
                y: [-6, 6, -6],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Animated top edge glow */}
              <motion.div
                className="absolute top-0 left-[10%] right-[10%] h-px"
                animate={{
                  background: [
                    `linear-gradient(90deg, transparent, ${networkColors.visa}60, transparent)`,
                    `linear-gradient(90deg, transparent, ${networkColors.mastercard}60, transparent)`,
                    `linear-gradient(90deg, transparent, ${networkColors.amex}60, transparent)`,
                    `linear-gradient(90deg, transparent, ${networkColors.discover}60, transparent)`,
                    `linear-gradient(90deg, transparent, ${networkColors.visa}60, transparent)`,
                  ],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              />

              <CreditCardVisual network={networks[currentNetwork]} />

              {/* Typewriter Input */}
              <div className="w-full">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 font-mono text-sm text-white/70
                  backdrop-blur-sm">
                  <span>{typedText}</span>
                  {!showResult && <span className="animate-pulse text-violet-400">|</span>}
                </div>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 flex items-center justify-center gap-2 text-sm"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30
                      flex items-center justify-center text-emerald-400 text-xs">
                      ✓
                    </span>
                    <span className="text-emerald-400 font-medium">
                      Valid — {typewriterSequences[seqIndex].network} Card Detected
                    </span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-slate-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}

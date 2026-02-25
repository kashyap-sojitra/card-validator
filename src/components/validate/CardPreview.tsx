"use client";

import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useState, useCallback } from "react";

interface CardPreviewProps {
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cvv: string;
  network: string;
  isFlipped: boolean;
}

const networkGradients: Record<string, string> = {
  visa: "linear-gradient(135deg, #0f47af 0%, #1a6dd4 40%, #2196f3 70%, #1976d2 100%)",
  mastercard: "linear-gradient(135deg, #1a1a1f 0%, #2a2028 25%, #1f1520 50%, #2a1a25 75%, #181018 100%)",
  amex: "linear-gradient(135deg, #a3a3a8 0%, #c8c8cd 30%, #d8d8dd 55%, #bdbdc2 80%, #adadb2 100%)",
  discover: "linear-gradient(135deg, #1a1a1e 0%, #2a2a2f 25%, #333338 50%, #2a2a2f 75%, #1e1e22 100%)",
  rupay: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)",
  jcb: "linear-gradient(135deg, #002E6E 0%, #0051A5 30%, #1A6DD4 55%, #2B88E6 80%, #0060C0 100%)",
  unionpay: "linear-gradient(140deg, #0a1628 0%, #0d2847 25%, #112e52 45%, #153565 65%, #0d2a4a 85%, #091e38 100%)",
  maestro: "linear-gradient(135deg, #312e81 0%, #6366f1 100%)",
  "": "linear-gradient(135deg, #1e1e2e 0%, #374151 100%)",
};

const networkNames: Record<string, string> = {
  visa: "VISA",
  mastercard: "MASTERCARD",
  amex: "AMERICAN EXPRESS",
  discover: "DISCOVER",
  rupay: "RUPAY",
  jcb: "JCB",
  unionpay: "UNIONPAY",
  maestro: "MAESTRO",
};

/* ─── Visa Geometric Overlay ──────────────────────────── */
function VisaCardOverlay() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large triangular shape — left */}
      <motion.div
        className="absolute"
        style={{
          top: "-20%",
          left: "-15%",
          width: "75%",
          height: "140%",
          background: "linear-gradient(160deg, rgba(30,100,200,0.6) 0%, rgba(20,70,170,0.35) 60%, transparent 100%)",
          clipPath: "polygon(0 0, 100% 15%, 65% 100%, 0 85%)",
        }}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      {/* Diagonal accent — top right */}
      <motion.div
        className="absolute"
        style={{
          top: "-10%",
          right: "-5%",
          width: "55%",
          height: "80%",
          background: "linear-gradient(200deg, rgba(40,130,230,0.45) 0%, rgba(25,90,190,0.2) 50%, transparent 100%)",
          clipPath: "polygon(35% 0, 100% 0, 100% 85%, 0% 50%)",
        }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
      />
      {/* Subtle middle stripe */}
      <motion.div
        className="absolute"
        style={{
          top: "25%",
          left: "10%",
          width: "85%",
          height: "50%",
          background: "linear-gradient(135deg, rgba(50,140,240,0.18) 0%, transparent 60%)",
          clipPath: "polygon(0 30%, 100% 0, 100% 70%, 0 100%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      />
      {/* Holographic shimmer band */}
      <motion.div
        className="absolute inset-0"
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
        className="absolute inset-0"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%)",
          backgroundSize: "300% 100%",
        }}
        animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}

/* ─── Visa Logo SVG ───────────────────────────────────── */
function VisaLogo({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 780 500"
      className={className}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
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
  );
}

/* ─── Amex Platinum Overlay (Centurion Engraving) ─────── */
function AmexOverlay() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Centurion medallion — large circle, center-left */}
      <motion.div
        className="absolute"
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
      {/* Inner concentric ring 1 */}
      <motion.div
        className="absolute"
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
      {/* Inner concentric ring 2 */}
      <motion.div
        className="absolute"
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
      {/* Centurion helmet crest arc */}
      <motion.div
        className="absolute"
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
      {/* Fine engraving line texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 4px)," +
            "repeating-linear-gradient(90deg, transparent 0px, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
          backgroundSize: "4px 4px",
        }}
      />
      {/* Radial engraving curves */}
      <div
        className="absolute opacity-[0.04]"
        style={{
          top: "-20%",
          left: "-15%",
          width: "80%",
          height: "140%",
          backgroundImage:
            "repeating-radial-gradient(circle at 35% 50%, transparent 0px, transparent 18px, rgba(0,0,0,0.12) 18px, rgba(0,0,0,0.12) 19px)",
        }}
      />
      {/* Platinum shimmer sweep */}
      <motion.div
        className="absolute inset-0"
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
        className="absolute inset-0"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)",
          backgroundSize: "300% 100%",
        }}
        animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
      />
    </div>
  );
}

/* ─── Amex Logo (Stacked Text) ────────────────────────── */
function AmexLogo({ className = "", width = 90 }: { className?: string; width?: number }) {
  return (
    <motion.svg
      width={width}
      height={width * 0.45}
      viewBox="0 0 200 90"
      className={className}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <text
        x="100"
        y="32"
        textAnchor="middle"
        fill="#1a1a1a"
        fontFamily="'Arial Black', 'Helvetica Neue', sans-serif"
        fontWeight="900"
        fontSize="28"
        letterSpacing="3"
      >
        AMERICAN
      </text>
      <text
        x="100"
        y="68"
        textAnchor="middle"
        fill="#1a1a1a"
        fontFamily="'Arial Black', 'Helvetica Neue', sans-serif"
        fontWeight="900"
        fontSize="28"
        letterSpacing="3"
      >
        EXPRESS
      </text>
    </motion.svg>
  );
}

/* ─── Mastercard Geometric Overlay (Classic Orange & Red) ── */
function MastercardOverlay() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large red circle glow — right side */}
      <motion.div
        className="absolute"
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
        className="absolute"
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
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(105deg, transparent 25%, rgba(255,150,50,0.12) 38%, rgba(255,200,100,0.06) 45%, transparent 55%)",
          backgroundSize: "250% 100%",
        }}
        animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent 0px, transparent 2px, rgba(255,150,50,0.15) 2px, rgba(255,150,50,0.15) 3px)",
          backgroundSize: "5px 5px",
        }}
      />
    </div>
  );
}

/* ─── Mastercard Circles Logo ─────────────────────────── */
function MastercardLogo({ className = "", size = 40 }: { className?: string; size?: number }) {
  const r = size * 0.42;
  const overlap = size * 0.28;
  return (
    <motion.svg
      width={size}
      height={size * 0.75}
      viewBox={`0 0 ${size} ${size * 0.75}`}
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Red circle */}
      <circle cx={r} cy={size * 0.375} r={r} fill="#EB001B" opacity="0.9" />
      {/* Orange/Yellow circle */}
      <circle cx={size - r} cy={size * 0.375} r={r} fill="#F79E1B" opacity="0.9" />
      {/* Overlap blend */}
      <clipPath id="mc-clip">
        <circle cx={r} cy={size * 0.375} r={r} />
      </clipPath>
      <circle cx={size - r} cy={size * 0.375} r={r} fill="#FF5F00" opacity="0.9" clipPath="url(#mc-clip)" />
    </motion.svg>
  );
}

/* ─── Discover Dark Brushed Metal Overlay ─────────────── */
function DiscoverOverlay() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Horizontal brushed metal texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0px, transparent 1px, rgba(255,255,255,0.12) 1px, rgba(255,255,255,0.12) 2px)",
          backgroundSize: "100% 3px",
        }}
      />
      {/* Subtle dark gradient shape — left */}
      <motion.div
        className="absolute"
        style={{
          top: "-30%",
          left: "-20%",
          width: "70%",
          height: "160%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at 40% 50%, rgba(255,255,255,0.04) 0%, transparent 60%)",
        }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      {/* Orange accent glow — bottom right (subtle) */}
      <motion.div
        className="absolute"
        style={{
          bottom: "-20%",
          right: "-10%",
          width: "50%",
          height: "80%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at 60% 60%, rgba(255,100,0,0.06) 0%, transparent 60%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      />
      {/* Diagonal brushed highlight */}
      <motion.div
        className="absolute"
        style={{
          top: "-10%",
          right: "-5%",
          width: "60%",
          height: "120%",
          background:
            "linear-gradient(155deg, transparent 30%, rgba(255,255,255,0.025) 45%, transparent 60%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      {/* Metallic shimmer sweep */}
      <motion.div
        className="absolute inset-0"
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
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
          backgroundSize: "300% 100%",
        }}
        animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}

/* ─── Discover Logo (DISCOVER text + orange circle) ───── */
function DiscoverLogo({ className = "", width = 120 }: { className?: string; width?: number }) {
  return (
    <motion.svg
      width={width}
      height={width * 0.18}
      viewBox="0 0 155 28"
      className={className}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <text
        x="2"
        y="21"
        textAnchor="start"
        fill="#ffffff"
        fontFamily="'Helvetica Neue', Arial, sans-serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="1.5"
      >
        DISCOVER
      </text>
      <circle cx="137" cy="14" r="11" fill="#FF6600" />
    </motion.svg>
  );
}

/* ─── JCB Royal Blue Overlay ──────────────────────────── */
function JcbOverlay() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large sweeping blue gradient band — left to center */}
      <motion.div
        className="absolute"
        style={{
          top: "-25%",
          left: "-20%",
          width: "80%",
          height: "150%",
          background:
            "linear-gradient(160deg, rgba(0,60,140,0.55) 0%, rgba(0,80,180,0.3) 50%, transparent 100%)",
          clipPath: "polygon(0 0, 85% 10%, 60% 100%, 0 90%)",
        }}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      {/* Diagonal accent — top right */}
      <motion.div
        className="absolute"
        style={{
          top: "-15%",
          right: "-10%",
          width: "55%",
          height: "85%",
          background:
            "linear-gradient(200deg, rgba(30,120,220,0.4) 0%, rgba(15,80,180,0.15) 50%, transparent 100%)",
          clipPath: "polygon(30% 0, 100% 0, 100% 80%, 0% 55%)",
        }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
      />
      {/* Gold accent line across top */}
      <motion.div
        className="absolute"
        style={{
          top: "12%",
          left: "5%",
          right: "5%",
          height: "1px",
          background: "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.35) 30%, rgba(212,175,55,0.5) 50%, rgba(212,175,55,0.35) 70%, transparent 100%)",
        }}
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
      />
      {/* Holographic shimmer band */}
      <motion.div
        className="absolute inset-0"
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
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%)",
          backgroundSize: "300% 100%",
        }}
        animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}

/* ─── JCB Logo (tricolor rounded rectangles) ─────────── */
function JcbLogo({ className = "", width = 48 }: { className?: string; width?: number }) {
  const h = width * 0.75;
  return (
    <motion.svg
      width={width}
      height={h}
      viewBox="0 0 48 36"
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Blue stripe */}
      <rect x="2" y="2" width="12" height="32" rx="3" fill="#0066B2" />
      <text x="8" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">J</text>
      {/* Red stripe */}
      <rect x="18" y="2" width="12" height="32" rx="3" fill="#E2232A" />
      <text x="24" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">C</text>
      {/* Green stripe */}
      <rect x="34" y="2" width="12" height="32" rx="3" fill="#009B3A" />
      <text x="40" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">B</text>
    </motion.svg>
  );
}

/* ─── UnionPay Deep Navy Overlay ──────────────────────── */
function UnionPayOverlay() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large sweeping dark navy band — left */}
      <motion.div
        className="absolute"
        style={{
          top: "-30%",
          left: "-15%",
          width: "70%",
          height: "160%",
          background:
            "linear-gradient(160deg, rgba(10,35,70,0.7) 0%, rgba(15,50,100,0.35) 50%, transparent 100%)",
          clipPath: "polygon(0 0, 90% 15%, 55% 100%, 0 85%)",
        }}
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      {/* Diagonal teal accent — top right */}
      <motion.div
        className="absolute"
        style={{
          top: "-15%",
          right: "-8%",
          width: "50%",
          height: "80%",
          background:
            "linear-gradient(200deg, rgba(0,180,180,0.12) 0%, rgba(0,120,160,0.06) 50%, transparent 100%)",
          clipPath: "polygon(30% 0, 100% 0, 100% 80%, 0 55%)",
        }}
        initial={{ opacity: 0, x: 15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
      />
      {/* Digital circuit dots pattern */}
      <motion.div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,200,200,0.8) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.08 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      />
      {/* Teal glow orb — center right */}
      <motion.div
        className="absolute"
        style={{
          top: "15%",
          right: "5%",
          width: "35%",
          height: "60%",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(0,180,180,0.08) 0%, transparent 65%)",
        }}
        animate={{ opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Holographic shimmer band */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.08) 42%, rgba(0,200,200,0.06) 48%, transparent 55%)",
          backgroundSize: "250% 100%",
        }}
        animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
      />
      {/* Edge light sweep */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,180,200,0.05) 50%, transparent 100%)",
          backgroundSize: "300% 100%",
        }}
        animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}

/* ─── UnionPay Logo (tricolor swoosh) ─────────────────── */
function UnionPayLogo({ className = "", width = 100 }: { className?: string; width?: number }) {
  const h = width * 0.375;
  return (
    <motion.svg
      width={width}
      height={h}
      viewBox="-5 0 113 42"
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Three overlapping parallelogram swooshes */}
      <rect x="3" y="2" width="20" height="38" rx="3.5" fill="#E21836" transform="skewX(-7)" />
      <rect x="15" y="2" width="20" height="38" rx="3.5" fill="#00447C" transform="skewX(-7)" />
      <rect x="27" y="2" width="20" height="38" rx="3.5" fill="#007B84" transform="skewX(-7)" />
      {/* UnionPay text */}
      <text x="50" y="25" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="12.5" letterSpacing="-0.2" opacity="0.95">UnionPay</text>
      {/* 银联 Chinese text */}
      <text x="50" y="37" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="600" fontSize="7" opacity="0.55">银联</text>
    </motion.svg>
  );
}

/* ─── Default Network Badge ───────────────────────────── */
function NetworkBadge({ network }: { network: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={network || "default"}
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 5 }}
        className="text-white/90 font-bold text-sm tracking-wider"
      >
        {networkNames[network] || "CARD"}
      </motion.span>
    </AnimatePresence>
  );
}

export default function CardPreview({
  cardNumber,
  cardHolder,
  expiry,
  cvv,
  network,
  isFlipped,
}: CardPreviewProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), {
    stiffness: 200,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), {
    stiffness: 200,
    damping: 25,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovering(false);
  }, [mouseX, mouseY]);

  const displayHolder = cardHolder || "YOUR NAME HERE";
  const displayExpiry = expiry || "MM/YY";

  const isVisa = network === "visa";
  const isMastercard = network === "mastercard";
  const isAmex = network === "amex";
  const isDiscover = network === "discover";
  const isJcb = network === "jcb";
  const isUnionpay = network === "unionpay";
  const gradient = networkGradients[network] || networkGradients[""];

  // Split card number into 4-digit groups by spaces
  const raw = cardNumber.replace(/\s/g, "");
  const groups: string[] =
    raw.length > 0
      ? Array.from({ length: 4 }, (_, i) => raw.slice(i * 4, i * 4 + 4) || "••••")
      : ["••••", "••••", "••••", "••••"];

  return (
    <div className="relative" style={{ perspective: "1200px" }}>
      <motion.div
        ref={cardRef}
        className="relative w-full max-w-[420px] mx-auto cursor-pointer"
        style={{
          rotateX: isHovering ? rotateX : 0,
          rotateY: isHovering ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="relative"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* ════════════ FRONT FACE ════════════ */}
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{
              aspectRatio: "1.586 / 1",
              backfaceVisibility: "hidden",
              background: gradient,
            }}
          >
            {/* ── Network-specific themed overlays ── */}
            {isVisa && <VisaCardOverlay />}
            {isMastercard && <MastercardOverlay />}
            {isAmex && <AmexOverlay />}
            {isDiscover && <DiscoverOverlay />}
            {isJcb && <JcbOverlay />}
            {isUnionpay && <UnionPayOverlay />}

            {/* ── Default shimmer for un-themed cards ── */}
            {!isVisa && !isMastercard && !isAmex && !isDiscover && !isJcb && !isUnionpay && (
              <>
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.3) 30%, rgba(255,255,255,0.1) 40%, transparent 50%, rgba(255,255,255,0.15) 60%, transparent 70%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer-card 3s ease-in-out infinite",
                  }}
                />
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                    backgroundSize: "24px 24px",
                  }}
                />
              </>
            )}

            {/* Glass rim highlight */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none border border-white/20" />

            <div className="relative z-10 flex flex-col justify-between h-full p-6 sm:p-7">
              {/* Top row: chip + network */}
              <div className="flex items-start justify-between">
                {/* EMV Chip */}
                <div className="w-11 h-8 rounded-md overflow-hidden relative">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(145deg, #d4a76a 0%, #c9943e 50%, #b8862d 100%)",
                    }}
                  />
                  <div className="absolute inset-[3px] rounded-sm border border-[rgba(0,0,0,0.15)]">
                    <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[rgba(0,0,0,0.12)]" />
                    <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[rgba(0,0,0,0.12)]" />
                    <div className="absolute top-1/4 left-0 right-0 h-[1px] bg-[rgba(0,0,0,0.06)]" />
                    <div className="absolute top-3/4 left-0 right-0 h-[1px] bg-[rgba(0,0,0,0.06)]" />
                  </div>
                  {/* Chip glow for themed cards */}
                  {isVisa && (
                    <motion.div
                      className="absolute inset-0 rounded-md"
                      style={{ boxShadow: "0 0 12px 2px rgba(212,167,106,0.35)" }}
                      animate={{ opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {isMastercard && (
                    <motion.div
                      className="absolute inset-0 rounded-md"
                      style={{ boxShadow: "0 0 14px 3px rgba(255,120,0,0.35)" }}
                      animate={{ opacity: [0.3, 0.7, 0.3] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {isAmex && (
                    <motion.div
                      className="absolute inset-0 rounded-md"
                      style={{ boxShadow: "0 0 14px 3px rgba(190,190,195,0.45)" }}
                      animate={{ opacity: [0.35, 0.75, 0.35] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {isDiscover && (
                    <motion.div
                      className="absolute inset-0 rounded-md"
                      style={{ boxShadow: "0 0 12px 2px rgba(255,140,0,0.25)" }}
                      animate={{ opacity: [0.3, 0.65, 0.3] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {isJcb && (
                    <motion.div
                      className="absolute inset-0 rounded-md"
                      style={{ boxShadow: "0 0 12px 2px rgba(212,167,106,0.35)" }}
                      animate={{ opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {isUnionpay && (
                    <motion.div
                      className="absolute inset-0 rounded-md"
                      style={{ boxShadow: "0 0 12px 2px rgba(0,180,180,0.25)" }}
                      animate={{ opacity: [0.3, 0.7, 0.3] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                </div>

                {/* Network logo / name */}
                {isVisa ? (
                  <VisaLogo className="w-20 h-auto drop-shadow-[0_2px_8px_rgba(255,255,255,0.25)]" />
                ) : isMastercard ? (
                  <MastercardLogo size={48} className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)]" />
                ) : isAmex ? (
                  <AmexLogo width={100} className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
                ) : isDiscover ? (
                  <DiscoverLogo width={120} className="drop-shadow-[0_2px_6px_rgba(255,140,0,0.2)]" />
                ) : isJcb ? (
                  <JcbLogo width={48} className="drop-shadow-[0_2px_6px_rgba(0,80,180,0.3)]" />
                ) : isUnionpay ? (
                  <UnionPayLogo width={100} className="drop-shadow-[0_2px_6px_rgba(0,100,130,0.3)]" />
                ) : (
                  <NetworkBadge network={network} />
                )}
              </div>

              {/* Contactless icon */}
              <div className="absolute top-6 left-[4.5rem]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`${isAmex ? 'text-gray-500/60' : isMastercard ? 'text-orange-300/50' : 'text-white/40'} rotate-90`}
                >
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                  <path
                    d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  <path
                    d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                </svg>
              </div>

              {/* Card Number */}
              <div
                className="flex gap-3 sm:gap-4 mt-auto mb-4"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {groups.map((group, i) => (
                  <motion.span
                    key={i}
                    className={`text-lg sm:text-xl tracking-[0.15em] font-medium ${
                      isVisa || isDiscover || isJcb || isUnionpay || isMastercard
                        ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
                        : isAmex
                        ? "text-gray-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.3)]"
                        : "text-white"
                    }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                  >
                    {group}
                  </motion.span>
                ))}
              </div>

              {/* Bottom: Name + Expiry */}
              <div className="flex items-end justify-between">
                <div className="flex-1 min-w-0">
                  <p className={`text-[10px] uppercase tracking-wider mb-0.5 ${isAmex ? 'text-gray-500/70' : isMastercard ? 'text-orange-200/40' : 'text-white/40'}`}>
                    Card Holder
                  </p>
                  <motion.p
                    className={`text-xs sm:text-sm font-medium tracking-wider uppercase truncate ${isAmex ? 'text-gray-700' : isMastercard ? 'text-white/90' : 'text-white/90'}`}
                    key={displayHolder}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {displayHolder}
                  </motion.p>
                </div>
                <div className="text-right ml-4">
                  <p className={`text-[10px] uppercase tracking-wider mb-0.5 ${isAmex ? 'text-gray-500/70' : isMastercard ? 'text-orange-200/40' : 'text-white/40'}`}>
                    Expires
                  </p>
                  <motion.p
                    className={`text-xs sm:text-sm font-medium tracking-wider ${isAmex ? 'text-gray-700' : isMastercard ? 'text-white/90' : 'text-white/90'}`}
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                    key={displayExpiry}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {displayExpiry}
                  </motion.p>
                </div>
              </div>
            </div>
          </div>

          {/* ════════════ BACK FACE ════════════ */}
          <div
            className="absolute inset-0 w-full rounded-2xl overflow-hidden"
            style={{
              aspectRatio: "1.586 / 1",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: isVisa
                ? "linear-gradient(135deg, #0b3d8a 0%, #1565C0 50%, #1976d2 100%)"
                : isMastercard
                ? "linear-gradient(135deg, #181018 0%, #251520 40%, #1f1218 70%, #1a0e15 100%)"
                : isAmex
                ? "linear-gradient(135deg, #929297 0%, #b5b5ba 40%, #c5c5ca 70%, #a8a8ad 100%)"
                : isDiscover
                ? "linear-gradient(135deg, #161619 0%, #222226 40%, #2a2a2e 70%, #1c1c20 100%)"
                : isJcb
                ? "linear-gradient(135deg, #001E4D 0%, #003B8E 50%, #0050A5 100%)"
                : isUnionpay
                ? "linear-gradient(140deg, #081828 0%, #0d2847 50%, #112e52 100%)"
                : gradient,
            }}
          >
            {/* Visa back overlay */}
            {isVisa && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute"
                  style={{
                    top: "-25%",
                    left: "-10%",
                    width: "60%",
                    height: "150%",
                    background:
                      "linear-gradient(160deg, rgba(25,80,180,0.45) 0%, transparent 70%)",
                    clipPath: "polygon(0 0, 100% 20%, 55% 100%, 0 80%)",
                  }}
                />
              </div>
            )}
            {/* Mastercard back overlay */}
            {isMastercard && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute"
                  style={{
                    top: "-30%",
                    right: "-20%",
                    width: "70%",
                    height: "160%",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(235,0,27,0.1) 0%, rgba(255,95,0,0.04) 50%, transparent 70%)",
                  }}
                />
              </div>
            )}
            {/* Amex back overlay */}
            {isAmex && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute"
                  style={{
                    top: "-20%",
                    left: "-10%",
                    width: "65%",
                    height: "140%",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 65%)",
                  }}
                />
                <div
                  className="absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: "repeating-radial-gradient(circle at 30% 50%, transparent 0px, transparent 15px, rgba(0,0,0,0.1) 15px, rgba(0,0,0,0.1) 16px)",
                  }}
                />
              </div>
            )}
            {/* Discover back overlay */}
            {isDiscover && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent 0px, transparent 1px, rgba(255,255,255,0.1) 1px, rgba(255,255,255,0.1) 2px)",
                    backgroundSize: "100% 3px",
                  }}
                />
                <div
                  className="absolute"
                  style={{
                    bottom: "-15%",
                    right: "-10%",
                    width: "45%",
                    height: "70%",
                    borderRadius: "50%",
                    background: "radial-gradient(ellipse, rgba(255,100,0,0.04) 0%, transparent 60%)",
                  }}
                />
              </div>
            )}
            {/* JCB back overlay */}
            {isJcb && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute"
                  style={{
                    top: "-25%",
                    left: "-10%",
                    width: "60%",
                    height: "150%",
                    background: "linear-gradient(160deg, rgba(0,50,130,0.45) 0%, transparent 70%)",
                    clipPath: "polygon(0 0, 100% 20%, 55% 100%, 0 80%)",
                  }}
                />
              </div>
            )}
            {/* UnionPay back overlay */}
            {isUnionpay && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute"
                  style={{
                    top: "-30%",
                    left: "-15%",
                    width: "65%",
                    height: "160%",
                    background: "linear-gradient(160deg, rgba(10,35,70,0.5) 0%, transparent 70%)",
                    clipPath: "polygon(0 0, 100% 15%, 55% 100%, 0 80%)",
                  }}
                />
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(0,200,200,0.6) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
              </div>
            )}

            {/* Glass rim */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none border border-white/20" />

            {/* Magnetic stripe */}
            <div className="mt-8 w-full h-12 bg-[#1a1a1a]" />

            {/* Signature + CVV */}
            <div className="px-6 mt-6 flex items-center gap-3">
              <div className="flex-1 h-10 rounded bg-white/90 relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #ccc 0px, #ccc 1px, transparent 1px, transparent 4px)",
                  }}
                />
              </div>
              <div className="w-16 h-10 rounded bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <span
                  className="text-white font-mono text-sm tracking-[0.2em]"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {cvv ? cvv.replace(/./g, "•") : "•••"}
                </span>
              </div>
            </div>

            {/* Back network logo */}
            {isVisa && (
              <div className="px-6 mt-4 flex justify-end">
                <VisaLogo className="w-16 h-auto opacity-40" />
              </div>
            )}
            {isMastercard && (
              <div className="px-6 mt-4 flex justify-end">
                <MastercardLogo size={36} className="opacity-50" />
              </div>
            )}
            {isAmex && (
              <div className="px-6 mt-4 flex justify-end">
                <AmexLogo width={70} className="opacity-40" />
              </div>
            )}
            {isDiscover && (
              <div className="px-6 mt-4 flex justify-end">
                <DiscoverLogo width={85} className="opacity-40" />
              </div>
            )}
            {isJcb && (
              <div className="px-6 mt-4 flex justify-end">
                <JcbLogo width={36} className="opacity-50" />
              </div>
            )}
            {isUnionpay && (
              <div className="px-6 mt-4 flex justify-end">
                <UnionPayLogo width={80} className="opacity-45" />
              </div>
            )}

            {/* Footer text */}
            <div className="px-6 mt-3">
              <p className="text-[9px] text-white/30 leading-relaxed">
                This card is property of the issuing bank. If found, please return to
                any branch. Use of this card is subject to the card agreement.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Card shadow/glow */}
      <motion.div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4/5 h-8 rounded-full blur-2xl"
        style={{
          background: isVisa
            ? "linear-gradient(135deg, #1565C0 0%, #42a5f5 100%)"
            : isMastercard
            ? "linear-gradient(135deg, #EB001B 0%, #FF5F00 50%, #F79E1B 100%)"
            : isAmex
            ? "linear-gradient(135deg, #a8a8ad 0%, #d0d0d5 100%)"
            : isDiscover
            ? "linear-gradient(135deg, #2a2a2f 0%, #3a3a3f 50%, #FF660030 100%)"
            : isJcb
            ? "linear-gradient(135deg, #002E6E 0%, #0050A5 50%, #1A6DD4 100%)"
            : isUnionpay
            ? "linear-gradient(140deg, #0a1628 0%, #0d2847 50%, #153565 100%)"
            : networkGradients[network] || networkGradients[""],
          opacity: 0.3,
        }}
        animate={{
          opacity: isHovering ? 0.5 : 0.25,
          scaleX: isHovering ? 1.05 : 1,
        }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}

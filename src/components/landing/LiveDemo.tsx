"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CreditCard, CheckCircle2, XCircle, Copy } from "lucide-react";
import { detectNetwork, luhnCheck, formatCardNumber, networkLogos, testCards } from "@/lib/card-utils";

/* ─── Visa SVG Logo ───────────────────────────────────── */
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

/* ─── Mastercard Circles Logo ─────────────────────────── */
function MastercardLogo({ className = "", size = 36 }: { className?: string; size?: number }) {
  const r = size * 0.42;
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
      <circle cx={r} cy={size * 0.375} r={r} fill="#EB001B" opacity="0.9" />
      <circle cx={size - r} cy={size * 0.375} r={r} fill="#F79E1B" opacity="0.9" />
      <clipPath id="mc-clip-demo">
        <circle cx={r} cy={size * 0.375} r={r} />
      </clipPath>
      <circle cx={size - r} cy={size * 0.375} r={r} fill="#FF5F00" opacity="0.9" clipPath="url(#mc-clip-demo)" />
    </motion.svg>
  );
}
/* ─── Amex Logo (Stacked Text) ───────────────────────── */
function AmexLogo({ className = "", width = 80 }: { className?: string; width?: number }) {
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
      <text x="100" y="32" textAnchor="middle" fill="#1a1a1a" fontFamily="'Arial Black', 'Helvetica Neue', sans-serif" fontWeight="900" fontSize="28" letterSpacing="3">AMERICAN</text>
      <text x="100" y="68" textAnchor="middle" fill="#1a1a1a" fontFamily="'Arial Black', 'Helvetica Neue', sans-serif" fontWeight="900" fontSize="28" letterSpacing="3">EXPRESS</text>
    </motion.svg>
  );
}
/* ─── Discover Logo (text + orange circle) ────────────── */
function DiscoverLogo({ className = "", width = 105 }: { className?: string; width?: number }) {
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
/* ─── Card Preview (inline for LiveDemo) ──────────────── */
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
      <rect x="2" y="2" width="12" height="32" rx="3" fill="#0066B2" />
      <text x="8" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">J</text>
      <rect x="18" y="2" width="12" height="32" rx="3" fill="#E2232A" />
      <text x="24" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">C</text>
      <rect x="34" y="2" width="12" height="32" rx="3" fill="#009B3A" />
      <text x="40" y="22" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11">B</text>
    </motion.svg>
  );
}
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
      <rect x="3" y="2" width="20" height="38" rx="3.5" fill="#E21836" transform="skewX(-7)" />
      <rect x="15" y="2" width="20" height="38" rx="3.5" fill="#00447C" transform="skewX(-7)" />
      <rect x="27" y="2" width="20" height="38" rx="3.5" fill="#007B84" transform="skewX(-7)" />
      <text x="50" y="25" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="12.5" letterSpacing="-0.2" opacity="0.95">UnionPay</text>
      <text x="50" y="37" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="600" fontSize="7" opacity="0.55">银联</text>
    </motion.svg>
  );
}
function CardPreview({
  cardNumber,
  network,
  holder,
  expiry,
}: {
  cardNumber: string;
  network: string;
  holder: string;
  expiry: string;
}) {
  const info = networkLogos[network];
  const isVisa = network === "visa";
  const isMastercard = network === "mastercard";
  const isAmex = network === "amex";
  const isDiscover = network === "discover";
  const isJcb = network === "jcb";
  const isUnionpay = network === "unionpay";

  return (
    <div
      className="relative w-full max-w-[360px] aspect-[1.6/1] rounded-2xl overflow-hidden border border-white/10"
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
          : "linear-gradient(135deg, rgba(88,28,135,0.4), #04040a, rgba(8,145,178,0.2))",
      }}
    >
      {/* ── Visa geometric overlays ── */}
      {isVisa && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large triangular shape — left */}
          <motion.div
            className="absolute"
            style={{
              top: "-20%",
              left: "-15%",
              width: "75%",
              height: "140%",
              background:
                "linear-gradient(160deg, rgba(30,100,200,0.6) 0%, rgba(20,70,170,0.35) 60%, transparent 100%)",
              clipPath: "polygon(0 0, 100% 15%, 65% 100%, 0 85%)",
            }}
            initial={{ opacity: 0, x: -20 }}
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
              background:
                "linear-gradient(200deg, rgba(40,130,230,0.45) 0%, rgba(25,90,190,0.2) 50%, transparent 100%)",
              clipPath: "polygon(35% 0, 100% 0, 100% 85%, 0% 50%)",
            }}
            initial={{ opacity: 0, x: 15 }}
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
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 42%, rgba(255,255,255,0.06) 48%, transparent 55%)",
              backgroundSize: "250% 100%",
            }}
            animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        </div>
      )}

      {/* ── Mastercard geometric overlays ── */}
      {isMastercard && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Red circle glow — right */}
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
      )}

      {/* ── Amex Platinum overlays ── */}
      {isAmex && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Centurion medallion circle */}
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
          {/* Inner ring */}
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
          {/* Centurion helmet crest */}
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
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          />
          {/* Fine engraving texture */}
          <div className="absolute inset-0 opacity-[0.035]" style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 4px), repeating-linear-gradient(90deg, transparent 0px, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
            backgroundSize: "4px 4px",
          }} />
          {/* Radial engraving curves */}
          <div className="absolute opacity-[0.04]" style={{
            top: "-20%", left: "-15%", width: "80%", height: "140%",
            backgroundImage: "repeating-radial-gradient(circle at 35% 50%, transparent 0px, transparent 18px, rgba(0,0,0,0.12) 18px, rgba(0,0,0,0.12) 19px)",
          }} />
          {/* Platinum shimmer */}
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: "linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.22) 35%, rgba(255,255,255,0.1) 42%, transparent 52%)",
              backgroundSize: "250% 100%",
            }}
            animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      )}

      {/* Default subtle overlay for other networks */}
      {!isVisa && !isMastercard && !isAmex && !isDiscover && !isJcb && !isUnionpay && (
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      )}

      {/* ── UnionPay deep navy overlays ── */}
      {isUnionpay && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute"
            style={{
              top: "-30%", left: "-15%", width: "70%", height: "160%",
              background: "linear-gradient(160deg, rgba(10,35,70,0.7) 0%, rgba(15,50,100,0.35) 50%, transparent 100%)",
              clipPath: "polygon(0 0, 90% 15%, 55% 100%, 0 85%)",
            }}
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          <motion.div
            className="absolute"
            style={{
              top: "-15%", right: "-8%", width: "50%", height: "80%",
              background: "linear-gradient(200deg, rgba(0,180,180,0.12) 0%, rgba(0,120,160,0.06) 50%, transparent 100%)",
              clipPath: "polygon(30% 0, 100% 0, 100% 80%, 0 55%)",
            }}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          />
          <motion.div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(0,200,200,0.8) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.08 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          />
          <motion.div
            className="absolute"
            style={{
              top: "15%", right: "5%", width: "35%", height: "60%",
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(0,180,180,0.08) 0%, transparent 65%)",
            }}
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.08) 42%, rgba(0,200,200,0.06) 48%, transparent 55%)",
              backgroundSize: "250% 100%",
            }}
            animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      )}

      {/* ── JCB Royal Blue overlays ── */}
      {isJcb && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute"
            style={{
              top: "-25%", left: "-20%", width: "80%", height: "150%",
              background: "linear-gradient(160deg, rgba(0,60,140,0.55) 0%, rgba(0,80,180,0.3) 50%, transparent 100%)",
              clipPath: "polygon(0 0, 85% 10%, 60% 100%, 0 90%)",
            }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          <motion.div
            className="absolute"
            style={{
              top: "-15%", right: "-10%", width: "55%", height: "85%",
              background: "linear-gradient(200deg, rgba(30,120,220,0.4) 0%, rgba(15,80,180,0.15) 50%, transparent 100%)",
              clipPath: "polygon(30% 0, 100% 0, 100% 80%, 0% 55%)",
            }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          />
          <motion.div
            className="absolute"
            style={{
              top: "12%", left: "5%", right: "5%", height: "1px",
              background: "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.35) 30%, rgba(212,175,55,0.5) 50%, rgba(212,175,55,0.35) 70%, transparent 100%)",
            }}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          />
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 42%, rgba(255,255,255,0.06) 48%, transparent 55%)",
              backgroundSize: "250% 100%",
            }}
            animate={{ backgroundPosition: ["200% 0%", "-100% 0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        </div>
      )}

      {/* ── Discover dark brushed metal overlays ── */}
      {isDiscover && (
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
          {/* Subtle dark radial glow — left */}
          <motion.div
            className="absolute"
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
            className="absolute"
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
        </div>
      )}

      {/* Card content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6">
        <div className="flex justify-between items-start">
          {/* Chip */}
          <div className="w-10 h-7 rounded-md overflow-hidden relative">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(145deg, #d4a76a 0%, #c9943e 50%, #b8862d 100%)",
              }}
            />
            <div className="absolute inset-[2px] rounded-sm border border-[rgba(0,0,0,0.15)]">
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[rgba(0,0,0,0.12)]" />
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[rgba(0,0,0,0.12)]" />
            </div>
            {/* Chip pulse for Visa */}
            {isVisa && (
              <motion.div
                className="absolute inset-0 rounded-md"
                style={{ boxShadow: "0 0 10px 2px rgba(212,167,106,0.3)" }}
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            {/* Chip pulse for Mastercard */}
            {isMastercard && (
              <motion.div
                className="absolute inset-0 rounded-md"
                style={{ boxShadow: "0 0 12px 2px rgba(255,120,0,0.3)" }}
                animate={{ opacity: [0.3, 0.65, 0.3] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            {/* Chip pulse for Amex */}
            {isAmex && (
              <motion.div
                className="absolute inset-0 rounded-md"
                style={{ boxShadow: "0 0 12px 2px rgba(190,190,195,0.4)" }}
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            {/* Chip pulse for Discover */}
            {isDiscover && (
              <motion.div
                className="absolute inset-0 rounded-md"
                style={{ boxShadow: "0 0 10px 2px rgba(255,140,0,0.2)" }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            {/* Chip pulse for JCB */}
            {isJcb && (
              <motion.div
                className="absolute inset-0 rounded-md"
                style={{ boxShadow: "0 0 10px 2px rgba(212,167,106,0.3)" }}
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            {/* Chip pulse for UnionPay */}
            {isUnionpay && (
              <motion.div
                className="absolute inset-0 rounded-md"
                style={{ boxShadow: "0 0 10px 2px rgba(0,180,180,0.2)" }}
                animate={{ opacity: [0.3, 0.65, 0.3] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </div>

          {/* Network logo or name */}
          {isVisa ? (
            <VisaLogo className="w-16 h-auto drop-shadow-[0_2px_6px_rgba(255,255,255,0.2)]" />
          ) : isMastercard ? (
            <MastercardLogo size={42} className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]" />
          ) : isAmex ? (
            <AmexLogo width={85} className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
          ) : isDiscover ? (
            <DiscoverLogo width={105} className="drop-shadow-[0_2px_6px_rgba(255,140,0,0.15)]" />
          ) : isJcb ? (
            <JcbLogo width={42} className="drop-shadow-[0_2px_6px_rgba(0,80,180,0.25)]" />
          ) : isUnionpay ? (
            <UnionPayLogo width={90} className="drop-shadow-[0_2px_6px_rgba(0,100,130,0.25)]" />
          ) : (
            <span className="text-sm font-bold text-white/80">
              {info?.name || "Card"}
            </span>
          )}
        </div>

        {/* Card number */}
        <div
          className={`font-mono text-lg tracking-[0.15em] ${
            isVisa || isDiscover || isJcb || isUnionpay || isMastercard
              ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
              : isAmex
              ? "text-gray-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.3)]"
              : "text-white/80"
          }`}
        >
          {cardNumber || "•••• •••• •••• ••••"}
        </div>

        {/* Bottom row */}
        <div className="flex justify-between text-xs">
          <div>
            <p className={`text-[9px] uppercase tracking-wider mb-0.5 ${isAmex ? 'text-gray-500/70' : isMastercard ? 'text-orange-200/40' : 'text-white/35'}`}>
              Card Holder
            </p>
            <span className={`uppercase text-xs font-medium tracking-wider ${isAmex ? 'text-gray-700' : isMastercard ? 'text-white/80' : 'text-white/80'}`}>
              {holder || "CARDHOLDER NAME"}
            </span>
          </div>
          <div className="text-right">
            <p className={`text-[9px] uppercase tracking-wider mb-0.5 ${isAmex ? 'text-gray-500/70' : isMastercard ? 'text-orange-200/40' : 'text-white/35'}`}>
              Expires
            </p>
            <span className={`text-xs font-medium tracking-wider ${isAmex ? 'text-gray-700' : isMastercard ? 'text-white/80' : 'text-white/80'}`}>
              {expiry || "MM/YY"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LiveDemo() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const [cardNumber, setCardNumber] = useState("");
  const [holder, setHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [result, setResult] = useState<null | { valid: boolean; network: string; luhn: boolean }>(null);
  const [isTyping, setIsTyping] = useState(false);

  const network = detectNetwork(cardNumber);

  const handleValidate = useCallback(() => {
    const clean = cardNumber.replace(/\s/g, "");
    const net = detectNetwork(clean);
    const luhn = luhnCheck(clean);
    setResult({
      valid: luhn && net.length > 0,
      network: networkLogos[net]?.name || "Unknown",
      luhn,
    });
  }, [cardNumber]);

  const handleTryCard = useCallback((num: string) => {
    setResult(null);
    setCardNumber("");
    setHolder("");
    setExpiry("");
    setIsTyping(true);

    let idx = 0;
    const interval = setInterval(() => {
      if (idx < num.length) {
        setCardNumber(num.slice(0, idx + 1));
        idx++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        // Auto-validate after typing
        const clean = num.replace(/\s/g, "");
        const net = detectNetwork(clean);
        const luhn = luhnCheck(clean);
        setResult({
          valid: luhn && net.length > 0,
          network: networkLogos[net]?.name || "Unknown",
          luhn,
        });
      }
    }, 60);
  }, []);

  return (
    <section id="demo" ref={ref} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-3 py-1 rounded-full border border-violet-500/30 text-xs
              tracking-widest uppercase text-violet-400 mb-4"
          >
            Live Demo
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white mb-4"
          >
            Try It Yourself — Right Here
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400"
          >
            No signup required. Enter any test card number below.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Left: Validation Form */}
          <div className="glass-card p-8 space-y-6">
            <div className="flex justify-center">
              <CardPreview
                cardNumber={formatCardNumber(cardNumber)}
                network={network}
                holder={holder}
                expiry={expiry}
              />
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wider mb-1 block">Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => {
                    setResult(null);
                    setCardNumber(formatCardNumber(e.target.value));
                  }}
                  placeholder="4111 1111 1111 1111"
                  maxLength={19}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3
                    font-mono text-sm text-white placeholder-slate-600
                    focus:outline-none focus:border-violet-500/50 focus:shadow-[0_0_15px_rgba(124,58,237,0.15)]
                    transition-all duration-300"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wider mb-1 block">Cardholder</label>
                  <input
                    type="text"
                    value={holder}
                    onChange={(e) => setHolder(e.target.value.toUpperCase())}
                    placeholder="JOHN DOE"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3
                      text-sm text-white placeholder-slate-600
                      focus:outline-none focus:border-violet-500/50 transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wider mb-1 block">Expiry</label>
                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    placeholder="12/26"
                    maxLength={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3
                      text-sm text-white placeholder-slate-600
                      focus:outline-none focus:border-violet-500/50 transition-all duration-300"
                  />
                </div>
              </div>

              <button
                onClick={handleValidate}
                disabled={isTyping || cardNumber.length < 4}
                className="w-full glow-button h-12 rounded-xl text-white font-semibold
                  disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                Validate Card
              </button>

              {/* Result */}
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl border ${
                    result.valid
                      ? "bg-emerald-500/10 border-emerald-500/30"
                      : "bg-rose-500/10 border-rose-500/30"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {result.valid ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-400" />
                    )}
                    <span className={`font-bold ${result.valid ? "text-emerald-400" : "text-rose-400"}`}>
                      {result.valid ? "Valid Card" : "Invalid Card"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                    <div>Network: <span className="text-white">{result.network}</span></div>
                    <div>Luhn: <span className={result.luhn ? "text-emerald-400" : "text-rose-400"}>{result.luhn ? "Pass" : "Fail"}</span></div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Right: Test Cards */}
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Sample Test Cards</h3>
            </div>
            <div className="space-y-3">
              {testCards.map((card) => (
                <div
                  key={card.number}
                  className="flex items-center justify-between bg-white/5 border border-white/10
                    rounded-xl px-4 py-3 group hover:border-violet-500/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-slate-400 w-20">{card.name}</span>
                    <span className="font-mono text-sm text-slate-300">{card.number}</span>
                  </div>
                  <button
                    onClick={() => handleTryCard(card.number)}
                    className="px-3 py-1 rounded-lg text-xs font-medium text-violet-400
                      bg-violet-500/10 border border-violet-500/20 hover:bg-violet-500/20
                      transition-all duration-300"
                  >
                    Try This
                  </button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

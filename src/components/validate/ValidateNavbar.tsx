"use client";

import { CreditCard, Lock } from "lucide-react";
import Link from "next/link";

export default function ValidateNavbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 lg:px-8 bg-[rgba(10,10,15,0.85)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="relative">
          <CreditCard className="w-6 h-6 text-violet-500" />
          <div className="absolute inset-0 bg-violet-500/20 blur-lg rounded-full" />
        </div>
        <span className="text-lg font-bold gradient-text">CardVerify</span>
      </Link>

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <div className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
          <div className="relative">
            <Lock className="w-3 h-3 text-emerald-400" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <span>Secured by SSL</span>
        </div>
      </div>
    </nav>
  );
}

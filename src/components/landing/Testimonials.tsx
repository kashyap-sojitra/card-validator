"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const testimonials = [
  {
    quote: "The fastest card validation API I've integrated. Detected Amex in under 20ms.",
    name: "Alex R.",
    role: "Senior Backend Engineer",
    initials: "AR",
  },
  {
    quote: "The Luhn validation saved us from thousands of failed charges.",
    name: "Priya M.",
    role: "Fintech Startup Founder",
    initials: "PM",
  },
  {
    quote: "CardVerify's API docs are the best I've seen. Integrated in 10 minutes flat.",
    name: "Sam K.",
    role: "Full-Stack Developer",
    initials: "SK",
  },
  {
    quote: "Real-time network detection is flawless. Our checkout UX improved dramatically.",
    name: "Maria L.",
    role: "Product Manager",
    initials: "ML",
  },
  {
    quote: "The masked logging feature gives us the audit trail we needed for compliance.",
    name: "James T.",
    role: "CTO",
    initials: "JT",
  },
  {
    quote: "Finally a card validator that handles RuPay and JCB properly!",
    name: "Dev S.",
    role: "Payment Engineer",
    initials: "DS",
  },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div
      className="w-[280px] shrink-0 glass-card p-6 mx-3 group
        hover:-translate-y-1 hover:border-violet-500/50 transition-all duration-300"
    >
      <p className="text-sm italic text-slate-400 leading-relaxed mb-4">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500
            flex items-center justify-center text-xs font-bold text-white"
        >
          {t.initials}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{t.name}</div>
          <div className="text-xs text-slate-500">{t.role}</div>
        </div>
      </div>
      <div className="flex gap-0.5 mt-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  // Double the array for seamless infinite scroll
  const row1 = [...testimonials.slice(0, 3), ...testimonials.slice(0, 3)];
  const row2 = [...testimonials.slice(3), ...testimonials.slice(3)];

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-3 py-1 rounded-full border border-violet-500/30 text-xs
              tracking-widest uppercase text-violet-400 mb-4"
          >
            Testimonials
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white"
          >
            Loved by Developers &amp; Businesses
          </motion.h2>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="space-y-6"
      >
        {/* Row 1 — scrolls left */}
        <div className="overflow-hidden">
          <div className="marquee-track">
            {row1.map((t, i) => (
              <TestimonialCard key={`r1-${i}`} t={t} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div className="overflow-hidden">
          <div className="marquee-track-reverse">
            {row2.map((t, i) => (
              <TestimonialCard key={`r2-${i}`} t={t} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

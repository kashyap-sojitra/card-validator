"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const stats = [
  { value: 99.9, suffix: "%", label: "Accuracy Rate", decimals: 1 },
  { value: 50, prefix: "< ", suffix: "ms", label: "Response Time", decimals: 0 },
  { value: 10, suffix: "M+", label: "Cards Validated", decimals: 0 },
  { value: 8, suffix: "", label: "Networks Supported", decimals: 0 },
];

function useCountUp(end: number, duration: number, start: boolean, decimals: number) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * end).toFixed(decimals)));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [end, duration, start, decimals]);

  return count;
}

export default function StatsBar() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="relative w-full py-12 border-t border-b border-[rgba(255,255,255,0.06)]
        bg-[rgba(255,255,255,0.02)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} inView={inView} index={i} isLast={i === stats.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({
  stat,
  inView,
  index,
  isLast,
}: {
  stat: (typeof stats)[0];
  inView: boolean;
  index: number;
  isLast: boolean;
}) {
  const count = useCountUp(stat.value, 2000, inView, stat.decimals);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`relative flex flex-col items-center text-center group cursor-default
        ${!isLast ? "lg:border-r lg:border-[rgba(255,255,255,0.08)]" : ""}`}
    >
      <div className="transition-transform duration-300 group-hover:-translate-y-1">
        <div className="text-4xl lg:text-5xl font-extrabold gradient-text mb-2">
          {stat.prefix || ""}
          {count}
          {stat.suffix}
        </div>
        <div className="text-sm text-slate-500">{stat.label}</div>
      </div>
    </motion.div>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "How does the Luhn algorithm work?",
    a: "The Luhn algorithm is a checksum formula used to validate card numbers. It doubles every second digit from right to left, subtracts 9 from any result over 9, and checks if the total sum is divisible by 10. This catches most accidental errors in card numbers.",
  },
  {
    q: "Is it safe to send card numbers to your API?",
    a: "Yes. All data is encrypted in transit via TLS 1.3. We never store full card numbers — only the last 4 digits are retained for logging purposes. Our infrastructure is PCI DSS compliant.",
  },
  {
    q: "Which card networks do you support?",
    a: "We support 8 major networks: Visa, Mastercard, American Express, Discover, RuPay, JCB, UnionPay, and Maestro. Network detection happens instantly based on BIN prefixes.",
  },
  {
    q: "How fast is the validation response?",
    a: "Average response time is under 50ms. The Luhn check and network detection are performed in-memory with zero database calls, making it extremely fast.",
  },
  {
    q: "Do you store card numbers in your database?",
    a: "No. Full card numbers are never stored. We only keep the last 4 digits, the detected network, and the validation result. Card data is processed in memory and immediately discarded.",
  },
  {
    q: "Can I use this for production payment flows?",
    a: "CardVerify is designed for validation and detection, not payment processing. Use it to validate card numbers before passing them to your payment gateway (Stripe, PayPal, etc.) to reduce failed charges.",
  },
  {
    q: "Is there a free tier with no credit card required?",
    a: "Yes! Our free tier includes 1,000 validations per month with full API access and all 8 networks. No credit card required to sign up.",
  },
  {
    q: "How do I get my API key?",
    a: "Sign up for a free account, and your API key is generated instantly. You can find it in your dashboard under Settings → API Keys. Keys can be rotated at any time.",
  },
];

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[rgba(255,255,255,0.06)]">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span
          className={`text-sm font-medium transition-all duration-300 ${
            isOpen ? "gradient-text" : "text-slate-200 group-hover:text-white"
          }`}
        >
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 ml-4"
        >
          <Plus className="w-4 h-4 text-slate-500" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-slate-400 leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const leftFaqs = faqs.slice(0, 4);
  const rightFaqs = faqs.slice(4);

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-3 py-1 rounded-full border border-violet-500/30 text-xs
              tracking-widest uppercase text-violet-400 mb-4"
          >
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-x-12"
        >
          <div>
            {leftFaqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
          <div>
            {rightFaqs.map((faq, i) => (
              <FAQItem
                key={i + 4}
                faq={faq}
                isOpen={openIndex === i + 4}
                onToggle={() => setOpenIndex(openIndex === i + 4 ? null : i + 4)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

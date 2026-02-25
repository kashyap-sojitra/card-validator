"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Copy, Check, Zap, CheckCircle2 } from "lucide-react";

const tabs = [
  {
    id: "request",
    label: "Request",
    filename: "POST /api/validate",
    code: `POST /api/validate HTTP/1.1
Content-Type: application/json

{
  "cardNumber": "4111111111111111",
  "expiryDate": "12/26",
  "cardHolder": "JOHN DOE"
}`,
    highlighted: (
      <>
        <span className="syntax-keyword">POST</span> <span className="syntax-string">/api/validate</span> HTTP/1.1{"\n"}
        <span className="syntax-property">Content-Type</span>: <span className="syntax-string">application/json</span>{"\n"}{"\n"}
        {"{"}{"\n"}
        {"  "}<span className="syntax-string">&quot;cardNumber&quot;</span>: <span className="syntax-string">&quot;4111111111111111&quot;</span>,{"\n"}
        {"  "}<span className="syntax-string">&quot;expiryDate&quot;</span>: <span className="syntax-string">&quot;12/26&quot;</span>,{"\n"}
        {"  "}<span className="syntax-string">&quot;cardHolder&quot;</span>: <span className="syntax-string">&quot;JOHN DOE&quot;</span>{"\n"}
        {"}"}
      </>
    ),
  },
  {
    id: "response",
    label: "Response",
    filename: "200 OK",
    code: `{
  "valid": true,
  "network": "Visa",
  "last4": "1111",
  "luhnCheck": true,
  "expiryValid": true,
  "timestamp": "2025-02-23T10:30:00Z"
}`,
    highlighted: (
      <>
        {"{"}{"\n"}
        {"  "}<span className="syntax-string">&quot;valid&quot;</span>: <span className="syntax-boolean">true</span>,{"\n"}
        {"  "}<span className="syntax-string">&quot;network&quot;</span>: <span className="syntax-string">&quot;Visa&quot;</span>,{"\n"}
        {"  "}<span className="syntax-string">&quot;last4&quot;</span>: <span className="syntax-string">&quot;1111&quot;</span>,{"\n"}
        {"  "}<span className="syntax-string">&quot;luhnCheck&quot;</span>: <span className="syntax-boolean">true</span>,{"\n"}
        {"  "}<span className="syntax-string">&quot;expiryValid&quot;</span>: <span className="syntax-boolean">true</span>,{"\n"}
        {"  "}<span className="syntax-string">&quot;timestamp&quot;</span>: <span className="syntax-string">&quot;2025-02-23T10:30:00Z&quot;</span>{"\n"}
        {"}"}
      </>
    ),
  },
  {
    id: "javascript",
    label: "JavaScript",
    filename: "index.js",
    code: `const response = await fetch("/api/validate", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    cardNumber: "4111111111111111"
  })
});
const data = await response.json();
console.log(data.valid); // true`,
    highlighted: (
      <>
        <span className="syntax-keyword">const</span> response = <span className="syntax-keyword">await</span> <span className="syntax-keyword">fetch</span>(<span className="syntax-string">&quot;/api/validate&quot;</span>, {"{"}{"\n"}
        {"  "}<span className="syntax-property">method</span>: <span className="syntax-string">&quot;POST&quot;</span>,{"\n"}
        {"  "}<span className="syntax-property">headers</span>: {"{"} <span className="syntax-string">&quot;Content-Type&quot;</span>: <span className="syntax-string">&quot;application/json&quot;</span> {"}"},{ "\n"}
        {"  "}<span className="syntax-property">body</span>: <span className="syntax-keyword">JSON</span>.stringify({"{"}{"\n"}
        {"    "}<span className="syntax-property">cardNumber</span>: <span className="syntax-string">&quot;4111111111111111&quot;</span>{"\n"}
        {"  "}{"}"})
        {"\n"}{"}"});{"\n"}
        <span className="syntax-keyword">const</span> data = <span className="syntax-keyword">await</span> response.json();{"\n"}
        <span className="syntax-keyword">console</span>.log(data.valid); <span className="syntax-comment">// true</span>
      </>
    ),
  },
  {
    id: "python",
    label: "Python",
    filename: "main.py",
    code: `import requests

response = requests.post(
    "https://api.cardverify.dev/validate",
    json={
        "cardNumber": "4111111111111111",
        "expiryDate": "12/26"
    }
)
print(response.json()["valid"])  # True`,
    highlighted: (
      <>
        <span className="syntax-keyword">import</span> requests{"\n"}{"\n"}
        response = requests.<span className="syntax-keyword">post</span>({"\n"}
        {"    "}<span className="syntax-string">&quot;https://api.cardverify.dev/validate&quot;</span>,{"\n"}
        {"    "}json={"{"}{"\n"}
        {"        "}<span className="syntax-string">&quot;cardNumber&quot;</span>: <span className="syntax-string">&quot;4111111111111111&quot;</span>,{"\n"}
        {"        "}<span className="syntax-string">&quot;expiryDate&quot;</span>: <span className="syntax-string">&quot;12/26&quot;</span>{"\n"}
        {"    "}{"}"}{"\n"}
        ){"\n"}
        <span className="syntax-keyword">print</span>(response.json()[<span className="syntax-string">&quot;valid&quot;</span>])  <span className="syntax-comment"># True</span>
      </>
    ),
  },
  {
    id: "curl",
    label: "cURL",
    filename: "terminal",
    code: `curl -X POST https://api.cardverify.dev/validate \\
  -H "Content-Type: application/json" \\
  -d '{"cardNumber":"4111111111111111"}'`,
    highlighted: (
      <>
        <span className="syntax-keyword">curl</span> -X POST <span className="syntax-string">https://api.cardverify.dev/validate</span> \{"\n"}
        {"  "}-H <span className="syntax-string">&quot;Content-Type: application/json&quot;</span> \{"\n"}
        {"  "}-d <span className="syntax-string">&apos;{`{"cardNumber":"4111111111111111"}`}&apos;</span>
      </>
    ),
  },
];

export default function APIShowcase() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [activeTab, setActiveTab] = useState("request");
  const [copied, setCopied] = useState(false);

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(currentTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [currentTab]);

  return (
    <section id="api" ref={ref} className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-3 py-1 rounded-full border border-violet-500/30 text-xs
              tracking-widest uppercase text-violet-400 mb-4"
          >
            Developer API
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white"
          >
            Integrate in Minutes, Not Hours
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          {/* Tabs */}
          <div className="flex gap-1 mb-0 bg-white/5 rounded-t-2xl p-1 border border-b-0 border-white/10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-violet-500/20 text-violet-300 border border-violet-500/30"
                    : "text-slate-500 hover:text-slate-300 border border-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Code Block */}
          <div className="relative bg-[#0a0a14] border border-white/10 rounded-b-2xl overflow-hidden">
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <span className="text-xs text-slate-500 font-mono">{currentTab.filename}</span>
              </div>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-md bg-white/5 hover:bg-white/10 transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>

            {/* Code */}
            <div className="p-6 overflow-x-auto">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="font-mono text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  {currentTab.highlighted}
                </motion.pre>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">
            <Zap className="w-4 h-4 text-yellow-400" />
            Average response time: &lt; 50ms
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            RESTful JSON API
          </div>
        </motion.div>
      </div>
    </section>
  );
}

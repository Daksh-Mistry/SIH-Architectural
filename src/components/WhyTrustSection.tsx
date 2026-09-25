/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, Cpu, Check, X, ShieldX, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyTrustSection: React.FC = () => {
  return (
    <section id="trust-engine" className="py-20 md:py-28 border-b border-slate-800 bg-[#0B0F19] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <div className="text-xs font-mono text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Under the Hood: Engineering Rigor</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            Why Pure AI Fails on Industrial Fasteners — The Numeric Sensitivity Trap
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Machine learning research demonstrates that embedding models optimize for topical context, not exact scalar quantities. Relying on vector embeddings alone for oil, gas, and power materials creates catastrophic safety vulnerabilities.
          </p>
        </motion.div>

        {/* Visual Comparison: Naive Pure AI vs Hybrid Invariant Guard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left: The Naive Pure AI Failure Mode */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-red-950/20 border border-red-500/40 rounded-lg p-6 sm:p-8 space-y-6 shadow-xl corner-reticle"
          >
            <div className="flex items-center justify-between pb-4 border-b border-red-500/20">
              <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>The Naive "Pure AI" Approach (Vulnerable)</span>
              </div>
              <span className="font-mono text-xs text-red-400 uppercase font-semibold">High Risk</span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-black/60 rounded border border-red-500/30">
                <span className="text-slate-400 block mb-1">Incoming Requisition:</span>
                <span className="text-white font-bold text-sm">HEX BOLT M10 X 50MM SS304 GRADE</span>
              </div>
              <div className="p-3 bg-black/60 rounded border border-red-500/30">
                <span className="text-slate-400 block mb-1">Catalog Candidate:</span>
                <span className="text-slate-300 font-bold text-sm">HEX BOLT M12 X 50MM SS304 GRADE</span>
              </div>
            </div>

            <div className="p-4 bg-red-900/30 border border-red-500/30 rounded font-mono text-xs space-y-2">
              <div className="flex justify-between text-red-300 font-bold">
                <span>Vector Cosine Similarity:</span>
                <span className="text-red-400 font-mono text-sm">0.962 (96.2%)</span>
              </div>
              <p className="text-slate-300 font-sans leading-relaxed text-xs">
                <strong>Why it fails:</strong> The word vectors for <code className="text-red-300 font-mono">M10</code> and <code className="text-red-300 font-mono">M12</code> exist in near-identical contextual embeddings ("hex bolt", "50mm", "SS304"). The model assumes 96% topical match and auto-approves a bolt that will not physically fit the flange bolt hole!
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-red-400 font-mono bg-red-500/10 p-2.5 rounded border border-red-500/20">
              <X className="w-4 h-4 shrink-0" />
              <span>Result: Catastrophic refinery pipe leak or plant shutdown</span>
            </div>
          </motion.div>

          {/* Right: The Antimatter Hybrid Invariant Engine */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-emerald-950/20 border border-emerald-500/40 rounded-lg p-6 sm:p-8 space-y-6 shadow-xl corner-reticle-cyan"
          >
            <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span>The Antimatter Deterministic Guard (Sovereign Safe)</span>
              </div>
              <span className="font-mono text-xs text-emerald-400 uppercase font-semibold">Invariant Guarded</span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-black/60 rounded border border-emerald-500/30 flex justify-between items-center">
                <div>
                  <span className="text-slate-400 block text-[11px]">Layer 1: pgvector Embedding</span>
                  <span className="text-slate-300">Top 50 Candidate Shortlist</span>
                </div>
                <span className="text-cyan-400 font-bold">&lt; 10ms</span>
              </div>
              <div className="p-3 bg-black/60 rounded border border-emerald-500/30 flex justify-between items-center">
                <div>
                  <span className="text-slate-400 block text-[11px]">Layer 2: Jev Calibrated Score</span>
                  <span className="text-slate-300">Attribute Cross-Evaluation</span>
                </div>
                <span className="text-amber-400 font-bold">Score: 0.94</span>
              </div>
              <div className="p-3 bg-emerald-950/60 rounded border border-emerald-500/50 flex justify-between items-center">
                <div>
                  <span className="text-emerald-400 block text-[11px] font-bold">Layer 3: Deterministic Spec Invariant</span>
                  <span className="text-white">thread_diameter check: 10mm == 12mm</span>
                </div>
                <span className="text-red-400 font-bold">HARD VETO</span>
              </div>
            </div>

            <div className="p-4 bg-emerald-900/30 border border-emerald-500/30 rounded font-mono text-xs space-y-2">
              <div className="flex justify-between text-emerald-300 font-bold">
                <span>Deterministic Gate Decision:</span>
                <span className="text-emerald-400">BLOCKED (0% AUTO-SIGN)</span>
              </div>
              <p className="text-slate-300 font-sans leading-relaxed text-xs">
                <strong>Why it succeeds:</strong> Pint and spaCy parsed <code className="text-emerald-300 font-mono">thread_diameter: 10mm</code>. The rule engine enforces an exact scalar constraint. Even with 96% AI confidence, the physical invariant triggers an automatic veto.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 font-mono bg-emerald-500/10 p-2.5 rounded border border-emerald-500/20">
              <Check className="w-4 h-4 shrink-0" />
              <span>Result: Zero false positives on mission-critical hardware</span>
            </div>
          </motion.div>
        </div>

        {/* The 4 Non-Negotiable Deterministic Invariants */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-slate-800 pt-12"
        >
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-6 flex items-center justify-between">
            <span>Four Non-Negotiable Deterministic Invariants</span>
            <span className="text-amber-400">Zero Unsupervised Decisions</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg space-y-2 hover:border-amber-500/40 transition-colors">
              <div className="text-amber-400 font-bold">1. Dimensional Invariant</div>
              <p className="font-sans text-slate-400 text-xs leading-relaxed">
                Nominal pipe bore, flange thickness, thread pitch, and bolt lengths must match within zero-tolerance thresholds.
              </p>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg space-y-2 hover:border-cyan-500/40 transition-colors">
              <div className="text-cyan-400 font-bold">2. Pressure Class Invariant</div>
              <p className="font-sans text-slate-400 text-xs leading-relaxed">
                ASME Class 150 (PN20) cannot match Class 300 (PN50). Over-pressurization risks are eliminated at the schema gate.
              </p>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg space-y-2 hover:border-emerald-500/40 transition-colors">
              <div className="text-emerald-400 font-bold">3. Metallurgy Invariant</div>
              <p className="font-sans text-slate-400 text-xs leading-relaxed">
                Corrosion-resistant alloys (SS316, Inconel 625) cannot pair with carbon steel (A106) despite identical shapes.
              </p>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg space-y-2 hover:border-purple-500/40 transition-colors">
              <div className="text-white font-bold">4. Human Sign-Off Invariant</div>
              <p className="font-sans text-slate-400 text-xs leading-relaxed">
                No autonomous database updates without a signed human cryptographic token (Admin or Plant Engineer).
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

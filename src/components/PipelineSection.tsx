/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Binary, 
  Search, 
  GitFork, 
  RotateCcw, 
  ShieldCheck, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Check, 
  AlertOctagon,
  Sparkles,
  Zap,
  Activity,
  Layers,
  Cpu
} from 'lucide-react';
import { NORMALIZATION_SAMPLE } from '../data/mockCpseData.ts';
import { motion, AnimatePresence } from 'motion/react';

export const PipelineSection: React.FC = () => {
  // Step 2 interactive state: raw vs structured morphing
  const [normView, setNormView] = useState<'raw' | 'parsed'>('parsed');

  // Step 6 interactive state: redacted vs full
  const [redactionView, setRedactionView] = useState<'vault' | 'redacted'>('redacted');

  return (
    <section id="how-it-works" className="py-20 md:py-28 border-b border-slate-800 bg-[#0B0F19] relative">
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
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>The Complete Background Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            How It Works: The 6-Stage Sovereign AI Standardization Engine
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            What happens behind the scenes when a CPSE operator ingests thousands of legacy records. No central approval bottleneck, no hallucinated codes, and complete mathematical reproducibility.
          </p>
        </motion.div>

        {/* 6 Stages with Staggered Scroll-Triggered Motion */}
        <div className="space-y-12">
          {/* Stage 01: Guided Ingestion & Safe Entry */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 corner-reticle shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-xl space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-amber-400 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                    STAGE 01
                  </span>
                  <h3 className="text-xl font-bold text-white">Guided Ingestion & Safe Entry Vault</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  A CPSE operator uploads their legacy material catalog (Excel/CSV/SAP dump). The guided wizard maps messy arbitrary columns (<code className="text-slate-200">MATNR</code>, <code className="text-slate-200">MAKTX</code>, <code className="text-slate-200">LABST</code>) into our standardized intake schema.
                </p>
                <div className="p-4 bg-slate-950/80 rounded border border-slate-800 text-xs text-slate-400 space-y-2">
                  <div className="text-white font-semibold flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>The "Safe Entry" Principle</span>
                  </div>
                  <p className="font-sans leading-relaxed">
                    Data commits immediately into the CPSE's private database vault. Local operators do not wait for central Ministry clearance to continue their daily inventory operations.
                  </p>
                </div>
              </div>

              {/* Visual Schema Mapping */}
              <div className="lg:w-1/2 bg-slate-950 border border-slate-800 rounded-md p-5 font-mono text-xs space-y-3">
                <div className="text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center justify-between">
                  <span>Column Normalization Interface</span>
                  <span className="text-amber-400 font-semibold">Active Mapping</span>
                </div>
                <div className="space-y-2">
                  {[
                    { raw: "MAKTX_DESC", mapped: "raw_description" },
                    { raw: "MATNR_ID", mapped: "legacy_material_code" },
                    { raw: "LABST_QTY", mapped: "stock_quantity" },
                    { raw: "NETPR_INR", mapped: "unit_price_inr" }
                  ].map((row, rIdx) => (
                    <motion.div 
                      key={row.raw}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: rIdx * 0.1 }}
                      className="flex items-center justify-between p-2.5 bg-slate-900/90 rounded border border-slate-800/80 hover:border-amber-500/40 transition-colors"
                    >
                      <span className="text-slate-400 font-mono">Raw SAP: <span className="text-white font-semibold">{row.raw}</span></span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-emerald-400 font-semibold">{row.mapped}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stage 02: NLP Normalization & Attribute Extraction (Morphing Demo) */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 corner-reticle shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-xl space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-amber-400 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                    STAGE 02
                  </span>
                  <h3 className="text-xl font-bold text-white">NLP Normalization Engine</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  An industrial NLP pipeline built on <strong className="text-white">spaCy</strong> and <strong className="text-white">Pint</strong> extracts domain entities from noisy text, disambiguates chemical grades, and deterministically normalizes units (e.g. converting imperial <code className="text-amber-300">2"</code> to metric <code className="text-emerald-300">50.8 mm</code>).
                </p>

                {/* Interactive Toggle Button */}
                <div className="pt-2">
                  <div className="inline-flex p-1 bg-slate-950 rounded border border-slate-800 text-xs font-mono">
                    <button
                      onClick={() => setNormView('raw')}
                      className={`px-3.5 py-2 rounded transition-all cursor-pointer ${
                        normView === 'raw' ? 'bg-amber-400 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Raw Input String
                    </button>
                    <button
                      onClick={() => setNormView('parsed')}
                      className={`px-3.5 py-2 rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                        normView === 'parsed' ? 'bg-amber-400 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Extracted JSON Attributes</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Morphing Box with AnimatePresence */}
              <div className="lg:w-1/2 bg-slate-950 border border-slate-800 rounded-md p-5 font-mono text-xs overflow-hidden">
                <AnimatePresence mode="wait">
                  {normView === 'raw' ? (
                    <motion.div 
                      key="raw-view"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <div className="text-slate-400 text-[11px] uppercase tracking-wider flex items-center justify-between">
                        <span>Unstructured Input (SAP ECC Dump)</span>
                        <span className="text-amber-400">Raw Input String</span>
                      </div>
                      <div className="p-4 bg-slate-900 border border-slate-800 rounded text-cyan-300 break-words leading-relaxed select-all">
                        {NORMALIZATION_SAMPLE.raw}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Problems: Non-standard shorthand (<code className="text-slate-200">VLV BL</code>), mixed imperial units (<code className="text-slate-200">2"</code>), and concatenated temperature ranges.
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="parsed-view"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <div className="text-slate-400 text-[11px] uppercase tracking-wider flex items-center justify-between">
                        <span>spaCy + Pint Output</span>
                        <span className="text-emerald-400 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          <span>Standardized Schema</span>
                        </span>
                      </div>
                      <div className="bg-slate-900/95 border border-slate-800 rounded p-3 text-slate-300 space-y-1.5 text-[11px] max-h-56 overflow-y-auto">
                        {Object.entries(NORMALIZATION_SAMPLE.normalized.attributes).map(([key, val]) => (
                          <div key={key} className="flex items-center justify-between py-1 border-b border-slate-800/60 last:border-none">
                            <span className="text-slate-400">{key}:</span>
                            <span className="text-white font-medium">{val}</span>
                          </div>
                        ))}
                      </div>
                      <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[11px] text-emerald-300 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>Auto-converted 2" → 50.8 mm & 150# → PN20 / 19.6 bar</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Stage 03: Dual Matching Engine */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 corner-reticle shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-xl space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-amber-400 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                    STAGE 03
                  </span>
                  <h3 className="text-xl font-bold text-white">Dual Matching Engine (pgvector + Jev)</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Instead of relying on slow, uncalibrated generative LLMs, the platform deploys a two-tiered retrieval architecture:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded">
                    <div className="text-amber-400 font-bold mb-1">Tier 1: pgvector</div>
                    <p className="text-slate-400 font-sans text-xs">
                      Dense semantic embeddings index across 1M+ catalog codes. Shortlists top 50 nearest candidates in &lt;10ms.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded">
                    <div className="text-cyan-400 font-bold mb-1">Tier 2: Jev Decision Model</div>
                    <p className="text-slate-400 font-sans text-xs">
                      A fast, non-generative cross-encoder that evaluates attribute overlap and produces a <span className="text-white">strictly calibrated confidence score</span>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Match Flow Visualization */}
              <div className="lg:w-1/2 bg-slate-950 border border-slate-800 rounded-md p-4 font-mono text-xs space-y-3">
                <div className="text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800 pb-2">
                  Retrieval & Scoring Execution Path
                </div>
                <div className="space-y-2">
                  <div className="p-2.5 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-slate-400">1. Vector Candidate Sweep:</span>
                      <span className="text-slate-200 block text-xs">pgvector HNSW Cosine Similarity</span>
                    </div>
                    <span className="text-emerald-400 font-bold">50 Shortlisted</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-slate-400">2. Jev Calibrated Inference:</span>
                      <span className="text-slate-200 block text-xs">Cross-Attribute Likelihood Ratio</span>
                    </div>
                    <span className="text-amber-400 font-bold">Score: 0.942 (94.2%)</span>
                  </div>
                  <div className="p-2.5 bg-emerald-500/5 rounded border border-emerald-500/20 text-emerald-300 text-[11px]">
                    Outcome: Statistically calibrated posterior probability, eliminating hallucinated certainty.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stage 04: Confidence Routing & Deterministic Guard */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 corner-reticle shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-xl space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-amber-400 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                    STAGE 04
                  </span>
                  <h3 className="text-xl font-bold text-white">Confidence Routing & Deterministic Spec Veto</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  This is the core trust mechanism of the platform. Matches split based on mathematical confidence thresholds, and are guarded by an unbendable deterministic validation layer:
                </p>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex items-start gap-2 p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-emerald-400 font-bold">≥ 90% Confidence: </span>
                      <span className="text-slate-300">Queued for Admin one-click batch sign-off.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-amber-400 font-bold">&lt; 90% Confidence: </span>
                      <span className="text-slate-300">Dispatched to CPSE plant engineer to review top 5 candidates. If none match, triggers a New NID request.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-2.5 bg-red-500/10 border border-red-500/20 rounded">
                    <AlertOctagon className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-red-400 font-bold">Hard Deterministic Veto: </span>
                      <span className="text-slate-300">Dimension, pressure rating, or material grade mismatches VETO the match immediately, even if AI confidence was 99%.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Routing Decision Tree */}
              <div className="lg:w-1/2 bg-slate-950 border border-slate-800 rounded-md p-4 font-mono text-xs space-y-3">
                <div className="text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800 pb-2">
                  Deterministic Governance Invariants
                </div>
                <div className="p-3 bg-slate-900 rounded border border-slate-800 text-slate-300 space-y-2">
                  <div className="text-amber-400 font-semibold">The Cardinal Rule:</div>
                  <blockquote className="italic border-l-2 border-amber-500 pl-3 text-slate-200">
                    "AI proposes, deterministic rules guard, a human engineer signs off. AI never decides alone."
                  </blockquote>
                  <p className="text-[11px] text-slate-400 pt-1">
                    A 10mm bolt matched to a 12mm catalog entry will trigger an automated structural veto prior to reaching human queues, preventing catastrophic engineering field failures.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stage 05: Deduplication Loop with Animated Cyclic Flow */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 corner-reticle shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-xl space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-amber-400 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                    STAGE 05
                  </span>
                  <h3 className="text-xl font-bold text-white">Event-Driven Deduplication Sweeper Loop</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  When an Admin mints a brand-new NID (for a newly introduced spare part), the system doesn't wait for manual cataloging. An event-driven background sweeper powered by Celery and Redis re-scans all pending items across all CPSE vaults.
                </p>
                <div className="p-4 bg-slate-950/80 rounded border border-slate-800 text-xs text-slate-400 space-y-1.5 font-mono">
                  <div className="text-white font-semibold flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                    <span>Zero Orphaned Duplicates</span>
                  </div>
                  <p className="font-sans text-slate-400 leading-relaxed">
                    If CPSE B submitted an item that failed to match last week, minting the code today by CPSE A automatically pairs CPSE B's item during the next sweeper cycle.
                  </p>
                </div>
              </div>

              {/* Loop diagram with visual flow */}
              <div className="lg:w-1/2 bg-slate-950 border border-slate-800 rounded-md p-4 font-mono text-xs space-y-3">
                <div className="text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center justify-between">
                  <span>Event-Driven Sweeper Circuit</span>
                  <span className="text-cyan-400 flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5 animate-pulse" />
                    <span>Continuous Sweep</span>
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 bg-slate-900 rounded border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">1</span>
                    <span className="text-slate-200">Admin approves New NID creation</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-slate-900 rounded border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs">2</span>
                    <span className="text-slate-200">Redis publishes <code className="text-cyan-300">NID_MINTED_EVENT</code></span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-slate-900 rounded border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">3</span>
                    <span className="text-slate-200">Celery sweeps all pending/unmatched queues</span>
                  </div>
                  <div className="flex items-center gap-3 p-2.5 bg-emerald-500/10 rounded border border-emerald-500/20 text-emerald-300">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Retroactive links resolved without manual intervention</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stage 06: Data Sovereignty & Redaction Gateway */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 corner-reticle shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-xl space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-amber-400 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                    STAGE 06
                  </span>
                  <h3 className="text-xl font-bold text-white">Data Sovereignty & Hardware Redaction Gateway</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Indian CPSEs operate in competitive commercial markets. The platform enforces strict multi-tenant isolation where price contracts, inventory reserves, and supplier identities are stripped prior to external matching.
                </p>

                {/* Redaction View Toggle */}
                <div className="pt-2">
                  <div className="inline-flex p-1 bg-slate-950 rounded border border-slate-800 text-xs font-mono">
                    <button
                      onClick={() => setRedactionView('vault')}
                      className={`px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                        redactionView === 'vault' ? 'bg-amber-400 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Private CPSE Vault Data</span>
                    </button>
                    <button
                      onClick={() => setRedactionView('redacted')}
                      className={`px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                        redactionView === 'redacted' ? 'bg-amber-400 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Boundary AI Packet (Redacted)</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Redaction Interactive Panel with Animation */}
              <div className="lg:w-1/2 bg-slate-950 border border-slate-800 rounded-md p-5 font-mono text-xs space-y-3 overflow-hidden">
                <div className="text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center justify-between">
                  <span>Packet Boundary Inspector</span>
                  <span className={redactionView === 'vault' ? 'text-amber-400 font-semibold' : 'text-emerald-400 font-semibold'}>
                    {redactionView === 'vault' ? 'Confidential State' : 'Sanitized for AI'}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {redactionView === 'vault' ? (
                    <motion.div 
                      key="vault-state"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2 text-slate-300"
                    >
                      <div className="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                        <span className="text-slate-400">Technical Desc:</span>
                        <span className="text-white font-medium">VALVE BALL 2IN SS316 CL150 RF</span>
                      </div>
                      <div className="p-2 bg-red-500/10 rounded border border-red-500/30 flex justify-between text-red-300">
                        <span>Unit Procurement Price:</span>
                        <span className="font-bold">₹18,450.00 / unit</span>
                      </div>
                      <div className="p-2 bg-red-500/10 rounded border border-red-500/30 flex justify-between text-red-300">
                        <span>Warehouse Balance:</span>
                        <span className="font-bold">42 units (Manali Yard 4)</span>
                      </div>
                      <div className="p-2 bg-red-500/10 rounded border border-red-500/30 flex justify-between text-red-300">
                        <span>Registered Vendor ID:</span>
                        <span className="font-bold">VEND-IN-908124 (L&T Valves)</span>
                      </div>
                      <div className="text-[11px] text-red-400">
                        CRITICAL: Commercial columns are locked inside isolated PostgreSQL tenant schema.
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="redacted-state"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2 text-slate-300"
                    >
                      <div className="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                        <span className="text-slate-400">Technical Desc:</span>
                        <span className="text-emerald-400 font-medium">VALVE BALL 2IN SS316 CL150 RF</span>
                      </div>
                      <div className="p-2 bg-slate-900/60 rounded border border-dashed border-slate-800 flex justify-between text-slate-500">
                        <span>Unit Price:</span>
                        <span className="font-mono text-amber-500/60">[STRIPPED_BY_GATEWAY]</span>
                      </div>
                      <div className="p-2 bg-slate-900/60 rounded border border-dashed border-slate-800 flex justify-between text-slate-500">
                        <span>Warehouse Stock:</span>
                        <span className="font-mono text-amber-500/60">[STRIPPED_BY_GATEWAY]</span>
                      </div>
                      <div className="p-2 bg-slate-900/60 rounded border border-dashed border-slate-800 flex justify-between text-slate-500">
                        <span>Vendor Identity:</span>
                        <span className="font-mono text-amber-500/60">[STRIPPED_BY_GATEWAY]</span>
                      </div>
                      <div className="text-[11px] text-emerald-400 flex items-center gap-1.5 pt-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Only sanitized technical engineering parameters cross to the AI matching service.</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

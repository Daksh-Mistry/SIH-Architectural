/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sliders, 
  CheckCircle, 
  UserCheck, 
  AlertTriangle, 
  ShieldAlert, 
  ArrowRight, 
  Check, 
  XCircle,
  FileQuestion,
  Sparkles,
  Zap,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ConfidenceSimulator: React.FC = () => {
  const [confidence, setConfidence] = useState<number>(93);
  const [hasSpecMismatch, setHasSpecMismatch] = useState<boolean>(false);
  const [activeCandidateChoice, setActiveCandidateChoice] = useState<string | null>(null);

  // Determine current routing status
  const isVetoed = hasSpecMismatch;
  const isAutoAdmin = confidence >= 90 && !isVetoed;
  const isHumanReview = confidence < 90 && !isVetoed;

  // Preset scenarios for judges
  const applyPreset = (conf: number, mismatch: boolean) => {
    setConfidence(conf);
    setHasSpecMismatch(mismatch);
    setActiveCandidateChoice(null);
  };

  return (
    <section id="confidence-simulator" className="py-20 md:py-28 border-b border-slate-800 bg-[#0A0E17] bg-blueprint-grid relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Interactive Trust Testbed for SIH Judges</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            Experience the Core Trust Mechanism in Real Time
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Drag the calibrated confidence slider or toggle physical dimension conflicts. Observe how our dual-rail architecture prevents hallucinated matches and ensures deterministic safety.
          </p>
        </motion.div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-lg p-6 space-y-6 corner-reticle shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono text-slate-400 uppercase font-semibold flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-amber-400" />
                <span>Simulation Controls</span>
              </span>
              <span className="text-xs font-mono text-amber-400">Jev Engine</span>
            </div>

            {/* Slider with animated meter bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="confidence-slider" className="text-sm font-semibold text-white">
                  Model Confidence Score:
                </label>
                <motion.span 
                  key={confidence}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.15 }}
                  className={`text-lg font-mono font-bold px-3 py-0.5 rounded ${
                    isVetoed
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : confidence >= 90
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {confidence}%
                </motion.span>
              </div>

              {/* Graphical Meter Progress Bar */}
              <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800 relative">
                <motion.div 
                  className={`h-full rounded-full transition-all duration-150 ${
                    isVetoed
                      ? 'bg-red-500'
                      : confidence >= 90
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                        : 'bg-gradient-to-r from-amber-500 to-amber-400'
                  }`}
                  style={{ width: `${confidence}%` }}
                />
                {/* 90% threshold line indicator */}
                <div 
                  className="absolute top-0 bottom-0 w-0.5 bg-white/80 shadow-sm z-10" 
                  style={{ left: '90%' }} 
                  title="90% Admin Threshold"
                />
              </div>

              <input
                id="confidence-slider"
                type="range"
                min="10"
                max="99"
                value={confidence}
                onChange={(e) => setConfidence(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>0% (No Correlation)</span>
                <span className="text-amber-400 font-semibold">90% Gate Threshold</span>
                <span>100% (Exact Fit)</span>
              </div>
            </div>

            {/* Spec Mismatch Toggle */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-300 font-semibold flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Simulate Physical Spec Conflict</span>
                </span>
                <button
                  type="button"
                  onClick={() => setHasSpecMismatch(!hasSpecMismatch)}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    hasSpecMismatch ? 'bg-red-500 shadow-md shadow-red-500/25' : 'bg-slate-800'
                  }`}
                  aria-pressed={hasSpecMismatch}
                  aria-label="Toggle physical spec conflict"
                >
                  <span
                    className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${
                      hasSpecMismatch ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
              <p className="text-xs text-slate-400 leading-normal font-sans">
                {hasSpecMismatch ? (
                  <span className="text-red-400 font-medium">
                    Conflict ACTIVE: Input specifies 10mm bolt, but catalog candidate is 12mm.
                  </span>
                ) : (
                  <span>
                    No conflict: Units, dimensions, and material grades align within catalog tolerances.
                  </span>
                )}
              </p>
            </div>

            {/* Presets */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-400 uppercase">Test Quick Scenarios:</span>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <button
                  onClick={() => applyPreset(94, false)}
                  className="p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded text-left transition-colors text-slate-300 hover:text-white cursor-pointer"
                >
                  <span className="text-emerald-400 block font-semibold">94% Auto-Route</span>
                  <span className="text-[10px] text-slate-500">Above 90% threshold</span>
                </button>
                <button
                  onClick={() => applyPreset(78, false)}
                  className="p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded text-left transition-colors text-slate-300 hover:text-white cursor-pointer"
                >
                  <span className="text-amber-400 block font-semibold">78% Human Review</span>
                  <span className="text-[10px] text-slate-500">Dispatched to CPSE</span>
                </button>
                <button
                  onClick={() => applyPreset(35, false)}
                  className="p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded text-left transition-colors text-slate-300 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-300 block font-semibold">35% Low Match</span>
                  <span className="text-[10px] text-slate-500">Triggers new NID</span>
                </button>
                <button
                  onClick={() => applyPreset(97, true)}
                  className="p-2.5 bg-slate-950 hover:bg-slate-800 border border-red-500/40 rounded text-left transition-colors text-slate-300 hover:text-white cursor-pointer"
                >
                  <span className="text-red-400 block font-semibold">97% + Spec Veto</span>
                  <span className="text-[10px] text-slate-500">Rules override AI</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Active Path Visualizer (Right) with Dynamic Path Lighting */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-4"
          >
            {/* Path 1: Deterministic Veto */}
            <motion.div 
              animate={{ 
                scale: isVetoed ? 1.02 : 1,
                opacity: isVetoed ? 1 : 0.45 
              }}
              transition={{ duration: 0.3 }}
              className={`p-5 rounded-lg border font-mono transition-all ${
                isVetoed
                  ? 'bg-red-950/40 border-red-500 shadow-xl shadow-red-500/15 corner-reticle'
                  : 'bg-slate-900/40 border-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <ShieldAlert className={`w-5 h-5 ${isVetoed ? 'text-red-400 animate-pulse' : 'text-slate-600'}`} />
                  <span className={`text-sm font-bold ${isVetoed ? 'text-red-300' : 'text-slate-400'}`}>
                    GATE 0: DETERMINISTIC SPEC VETO (HARD OVERRIDE)
                  </span>
                </div>
                {isVetoed && (
                  <span className="text-xs bg-red-500 text-white font-bold px-2 py-0.5 rounded shadow-sm">
                    TRIGGERED
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                {isVetoed ? (
                  <span className="text-red-200">
                    <strong>BLOCKED:</strong> Physical specification mismatch detected between input (10mm) and candidate (12mm). The deterministic rule layer overrides the {confidence}% AI confidence score immediately. Zero tolerance for structural dimensions.
                  </span>
                ) : (
                  <span>
                    Passes all deterministic engineering invariants (dimension, pressure class, material alloy).
                  </span>
                )}
              </p>
            </motion.div>

            {/* Path 2: Auto Admin Sign-Off (>= 90%) */}
            <motion.div 
              animate={{ 
                scale: isAutoAdmin ? 1.02 : 1,
                opacity: isAutoAdmin ? 1 : 0.45 
              }}
              transition={{ duration: 0.3 }}
              className={`p-5 rounded-lg border font-mono transition-all ${
                isAutoAdmin
                  ? 'bg-emerald-950/40 border-emerald-500 shadow-xl shadow-emerald-500/15 corner-reticle'
                  : 'bg-slate-900/40 border-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className={`w-5 h-5 ${isAutoAdmin ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <span className={`text-sm font-bold ${isAutoAdmin ? 'text-emerald-300' : 'text-slate-400'}`}>
                    GATE 1: ADMIN ONE-CLICK SIGN-OFF QUEUE (≥ 90%)
                  </span>
                </div>
                {isAutoAdmin && (
                  <span className="text-xs bg-emerald-500 text-slate-950 font-bold px-2.5 py-0.5 rounded shadow-sm">
                    ACTIVE ROUTE
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed mb-3">
                Calibrated confidence ({confidence}%) exceeds the 90% ministerial threshold with clean deterministic invariants. Item enters the national catalog administrator's accelerated batch approval queue.
              </p>
              {isAutoAdmin && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-slate-900 rounded border border-emerald-500/30 text-xs flex items-center justify-between"
                >
                  <div>
                    <span className="text-slate-400 block text-[11px]">Proposed National Identity:</span>
                    <span className="text-emerald-400 font-bold">NID-40-14-02-08901 (Ball Valve)</span>
                  </div>
                  <button className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded text-xs transition-colors cursor-pointer shadow-md">
                    Admin Sign-Off (1 Click)
                  </button>
                </motion.div>
              )}
            </motion.div>

            {/* Path 3: CPSE Human Review (< 90%) */}
            <motion.div 
              animate={{ 
                scale: isHumanReview ? 1.02 : 1,
                opacity: isHumanReview ? 1 : 0.45 
              }}
              transition={{ duration: 0.3 }}
              className={`p-5 rounded-lg border font-mono transition-all ${
                isHumanReview
                  ? 'bg-amber-950/40 border-amber-500 shadow-xl shadow-amber-500/15 corner-reticle'
                  : 'bg-slate-900/40 border-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <UserCheck className={`w-5 h-5 ${isHumanReview ? 'text-amber-400' : 'text-slate-600'}`} />
                  <span className={`text-sm font-bold ${isHumanReview ? 'text-amber-300' : 'text-slate-400'}`}>
                    GATE 2: CPSE DOMAIN OPERATOR REVIEW (&lt; 90%)
                  </span>
                </div>
                {isHumanReview && (
                  <span className="text-xs bg-amber-400 text-slate-950 font-bold px-2.5 py-0.5 rounded shadow-sm">
                    ACTIVE ROUTE
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed mb-3">
                Score is {confidence}% (below 90% threshold). Dispatched to the originating CPSE's materials engineer. The UI presents the top 5 nearest candidates retrieved from pgvector for manual verification or code minting.
              </p>

              {isHumanReview && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2 text-xs"
                >
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">
                    Shortlisted Candidates Presented to CPSE Reviewer:
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { code: "NID-40-14-02-08901", desc: "Ball Valve 2in Flanged SS316 CL150", score: confidence },
                      { code: "NID-40-14-02-08945", desc: "Ball Valve 2in Threaded SS316 CL150", score: Math.max(confidence - 14, 15) },
                      { code: "NID-40-14-01-04102", desc: "Gate Valve 2in Flanged SS316 CL150", score: Math.max(confidence - 28, 8) }
                    ].map((cand) => (
                      <div 
                        key={cand.code}
                        className={`p-2.5 rounded border flex items-center justify-between cursor-pointer transition-colors ${
                          activeCandidateChoice === cand.code
                            ? 'bg-amber-500/20 border-amber-500 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                        onClick={() => setActiveCandidateChoice(cand.code)}
                      >
                        <div>
                          <span className="font-bold text-white block">{cand.code}</span>
                          <span className="text-[11px] text-slate-400">{cand.desc}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-amber-400 font-bold">{cand.score}%</span>
                          <span className="block text-[10px] text-slate-500">Match Prob</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button 
                      onClick={() => setActiveCandidateChoice('NEW_NID')}
                      className={`text-xs px-3 py-1.5 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${
                        activeCandidateChoice === 'NEW_NID'
                          ? 'bg-purple-600 text-white border-purple-400'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <FileQuestion className="w-3.5 h-3.5" />
                      <span>Flag as "No Match" → Trigger New NID Request</span>
                    </button>

                    {activeCandidateChoice && (
                      <span className="text-emerald-400 font-semibold text-xs flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>Action Selected</span>
                      </span>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

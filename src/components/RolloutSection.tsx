/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ROLLOUT_STAGES } from '../data/mockCpseData.ts';
import { CheckCircle2, ChevronRight, Layers, Milestone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const RolloutSection: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);

  return (
    <section id="rollout-stages" className="py-20 md:py-28 border-b border-slate-800 bg-[#0B0F19] relative">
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
            <Milestone className="w-3.5 h-3.5" />
            <span>Execution Strategy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            Staged Rollout Framework (Non-Calendar Milestone Governance)
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Deployment proceeds in five structured capability stages — governed strictly by verification criteria rather than arbitrary calendar deadlines.
          </p>
        </motion.div>

        {/* Milestone Steps Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {ROLLOUT_STAGES.map((stage, idx) => (
            <motion.button
              key={stage.number}
              whileHover={{ y: -2 }}
              onClick={() => setActiveStage(idx)}
              className={`p-4 rounded-lg text-left transition-all cursor-pointer border ${
                activeStage === idx
                  ? 'bg-slate-900 border-amber-400 shadow-lg ring-1 ring-amber-400/40'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
              }`}
            >
              <div className="flex items-center justify-between font-mono mb-2">
                <span className={`text-xs font-bold ${activeStage === idx ? 'text-amber-400' : 'text-slate-500'}`}>
                  STAGE {stage.number}
                </span>
                {idx < activeStage && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                )}
              </div>
              <div className="text-sm font-bold text-white leading-tight">
                {stage.title}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 font-mono">
                {stage.tagline}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Active Stage Detailed Breakdown with AnimatePresence */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 corner-reticle shadow-2xl">
          <AnimatePresence mode="wait">
            {(() => {
              const current = ROLLOUT_STAGES[activeStage];
              return (
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col lg:flex-row lg:items-start justify-between gap-8"
                >
                  <div className="max-w-xl space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">
                        MILESTONE {current.number} / 05
                      </span>
                      <span className="text-xs font-mono text-slate-400">{current.tagline}</span>
                    </div>

                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {current.title}
                    </h3>

                    <p className="text-base text-slate-300 leading-relaxed font-sans">
                      {current.description}
                    </p>
                  </div>

                  {/* Stage Deliverables */}
                  <div className="lg:w-1/2 bg-slate-950 border border-slate-800 rounded-md p-5 space-y-3 font-mono text-xs">
                    <div className="text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center justify-between">
                      <span>Key Verification Deliverables</span>
                      <span className="text-emerald-400 font-semibold">Exit Criteria</span>
                    </div>

                    <div className="space-y-2 pt-1">
                      {current.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="p-2.5 bg-slate-900/90 rounded border border-slate-800 flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="text-slate-200">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>

          {/* Navigation between stages */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-800 font-mono text-xs">
            <button
              onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
              disabled={activeStage === 0}
              className="px-4 py-2 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              ← Previous Stage
            </button>

            <span className="text-slate-500">
              Stage {activeStage + 1} of {ROLLOUT_STAGES.length}
            </span>

            <button
              onClick={() => setActiveStage(Math.min(ROLLOUT_STAGES.length - 1, activeStage + 1))}
              disabled={activeStage === ROLLOUT_STAGES.length - 1}
              className="px-4 py-2 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1"
            >
              <span>Next Stage</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

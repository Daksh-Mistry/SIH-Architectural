/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TrendingDown, Clock, ShieldCheck, DollarSign, Calculator, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export const ImpactSection: React.FC = () => {
  // Annual consortium MRO spend slider (in Crores INR)
  const [spendInCrores, setSpendInCrores] = useState<number>(2000);

  // Conservative modeling based on targets
  const modeledProcurementSavings = Math.round(spendInCrores * 0.14); // 14% midpoint
  const modeledWorkingCapitalReleased = Math.round(spendInCrores * 0.20); // 20% midpoint

  return (
    <section id="modeled-impact" className="py-20 md:py-28 border-b border-slate-800 bg-[#0A0E17] bg-blueprint-grid relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>Economic & Operational Projections</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            Modeled Impact & Consortium ROI Targets
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Projected metrics modeled on cross-CPSE demand pooling benchmarks. Figures reflect targeted potential savings and capital optimization across public sector operations.
          </p>
        </motion.div>

        {/* 4 Core Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: TrendingDown,
              color: "text-cyan-400",
              bgColor: "bg-cyan-500/10 border-cyan-500/20",
              value: "10–18%",
              title: "Targeted Procurement Cost Reduction",
              desc: "Modeled via joint bulk tenders and national demand aggregation across CPCL, ONGC, and sister refineries."
            },
            {
              icon: DollarSign,
              color: "text-amber-400",
              bgColor: "bg-amber-500/10 border-amber-500/20",
              value: "15–25%",
              title: "Targeted Working Capital Release",
              desc: "Achieved by discovering dormant spare stock in adjacent CPSE warehouses before placing duplicate external purchase orders."
            },
            {
              icon: Clock,
              color: "text-emerald-400",
              bgColor: "bg-emerald-500/10 border-emerald-500/20",
              value: "40–60%",
              title: "Targeted Cycle Time Compression",
              desc: "Sub-10ms semantic retrieval and 90%+ auto-routing queues eliminate multi-week manual material master reconciliation."
            },
            {
              icon: ShieldCheck,
              color: "text-purple-400",
              bgColor: "bg-purple-500/10 border-purple-500/20",
              value: "₹0",
              title: "Proprietary Licensing Fees",
              desc: "Built on 100% open-source software (PostgreSQL, spaCy, Pint, FastAPI) instead of multi-crore SAP MDG vendor licenses."
            }
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-slate-900 border border-slate-800 p-6 rounded-lg space-y-3 shadow-xl corner-reticle"
              >
                <div className={`w-10 h-10 rounded ${card.bgColor} border flex items-center justify-center ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl font-extrabold text-white font-mono tabular-nums">
                  {card.value}
                </div>
                <h3 className="text-sm font-semibold text-slate-200">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Modeled Savings Calculator */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900/90 border border-slate-800 rounded-lg p-6 sm:p-8 corner-reticle shadow-2xl"
        >
          <div className="flex items-center justify-between pb-6 border-b border-slate-800 flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Consortium Savings Projection Model</h3>
                <span className="text-xs text-slate-400 font-mono">Interactive Financial Sensitivity Estimator</span>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Pilot Model Baseline: Oil & Gas / Power Sector Pool
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
            {/* Slider Control */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex justify-between items-center">
                <label htmlFor="spend-slider" className="text-sm font-medium text-slate-300">
                  Consortium Annual MRO / Spares Spend:
                </label>
                <motion.span 
                  key={spendInCrores}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  className="text-xl font-mono font-bold text-amber-400"
                >
                  ₹{spendInCrores.toLocaleString('en-IN')} Crores
                </motion.span>
              </div>
              <input
                id="spend-slider"
                type="range"
                min="500"
                max="10000"
                step="250"
                value={spendInCrores}
                onChange={(e) => setSpendInCrores(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>₹500 Cr (3 CPSE Pilot)</span>
                <span>₹5,000 Cr (Sectoral Pool)</span>
                <span>₹10,000 Cr (National Scale)</span>
              </div>
            </div>

            {/* Projected Output */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono">
              <div className="p-4 bg-slate-950 rounded border border-cyan-500/30">
                <span className="text-slate-400 text-xs block mb-1">Targeted Annual Price Savings</span>
                <span className="text-2xl font-bold text-cyan-400 tabular-nums">
                  ~₹{modeledProcurementSavings} Cr
                </span>
                <span className="text-[11px] text-slate-500 block mt-1 font-sans">Based on ~14% demand pooling</span>
              </div>

              <div className="p-4 bg-slate-950 rounded border border-emerald-500/30">
                <span className="text-slate-400 text-xs block mb-1">Targeted Working Capital Freed</span>
                <span className="text-2xl font-bold text-emerald-400 tabular-nums">
                  ~₹{modeledWorkingCapitalReleased} Cr
                </span>
                <span className="text-[11px] text-slate-500 block mt-1 font-sans">Based on ~20% dead stock reuse</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] font-mono text-slate-500">
            * Note: All economic figures are modeled projections based on pilot parameters; not a commercial guarantee.
          </div>
        </motion.div>
      </div>
    </section>
  );
};

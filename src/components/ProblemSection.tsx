/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AlertTriangle, Database, RefreshCw, EyeOff, Layers, CheckCircle2, Search, ArrowRight } from 'lucide-react';
import { DUPLICATE_ASSET_CASE } from '../data/mockCpseData.ts';
import { motion, AnimatePresence } from 'motion/react';

export const ProblemSection: React.FC = () => {
  const [selectedCpse, setSelectedCpse] = useState(0);

  const totalStockAcrossConsortium = DUPLICATE_ASSET_CASE.examples.reduce((acc, curr) => acc + curr.stockQty, 0);
  const totalValuation = DUPLICATE_ASSET_CASE.examples.reduce((acc, curr) => acc + (curr.stockQty * curr.unitPriceInr), 0);

  return (
    <section id="the-problem" className="py-20 md:py-28 border-b border-slate-800 bg-[#0B0F19] relative">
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
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>The Industrial Bottleneck</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            Decades of Siloed ERPs Have Created a Blind, Fragmented Public Sector Supply Chain
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Central Public Sector Enterprises (Oil & Gas, Power, Steel, Mining, Heavy Engineering) each run their own ERP/SAP systems with custom internal numbering logic. The same physical item gets a completely different code, description, and unit in every PSU.
          </p>
        </motion.div>

        {/* 4 Core Failure Vectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: RefreshCw,
              color: "text-red-400",
              bgColor: "bg-red-500/10 border-red-500/20",
              title: "Duplicate Procurement",
              desc: "CPSEs buy fresh materials on emergency purchase orders while an adjacent public plant holds surplus units in stock."
            },
            {
              icon: Database,
              color: "text-amber-400",
              bgColor: "bg-amber-500/10 border-amber-500/20",
              title: "Fragmented Data Formats",
              desc: "Free-text item descriptions, inconsistent abbreviations, and mixed metric/imperial specifications prevent unified reporting."
            },
            {
              icon: Layers,
              color: "text-cyan-400",
              bgColor: "bg-cyan-500/10 border-cyan-500/20",
              title: "Bloated Working Capital",
              desc: "Billions in capital remain locked in redundant safety stocks because inventory managers have no confidence in national availability."
            },
            {
              icon: EyeOff,
              color: "text-purple-400",
              bgColor: "bg-purple-500/10 border-purple-500/20",
              title: "Zero Inter-CPSE Visibility",
              desc: "Procurement officers cannot see beyond their own plant gates due to commercial confidentiality and legacy schema barriers."
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-slate-900/90 border border-slate-800 p-6 rounded-lg hover:border-slate-700 transition-colors shadow-lg"
              >
                <div className={`w-10 h-10 rounded ${item.bgColor} border flex items-center justify-center ${item.color} mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Visual Evidence: Live Cross-CPSE Asset Comparison with Corner Reticles */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden corner-reticle shadow-2xl"
        >
          {/* Header Bar */}
          <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <Search className="w-3.5 h-3.5" />
                <span>Inter-CPSE Duplicate Asset Case Study</span>
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {DUPLICATE_ASSET_CASE.assetName}
              </h3>
            </div>
            <div className="flex items-center gap-6 font-mono text-xs">
              <div className="p-1.5 px-3 bg-slate-900 rounded border border-slate-800">
                <span className="text-slate-400">Consortium Stock: </span>
                <span className="text-emerald-400 font-bold tabular-nums">{totalStockAcrossConsortium} Units</span>
              </div>
              <div className="p-1.5 px-3 bg-slate-900 rounded border border-slate-800">
                <span className="text-slate-400">Locked Capital: </span>
                <span className="text-white font-bold tabular-nums">₹{(totalValuation / 100000).toFixed(2)} Lakhs</span>
              </div>
            </div>
          </div>

          {/* Interactive Comparison Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            {/* Left selector */}
            <div className="lg:col-span-4 p-4 sm:p-6 space-y-2 bg-slate-950/60">
              <div className="text-xs font-mono text-slate-400 uppercase mb-3 flex items-center justify-between">
                <span>Select Enterprise Catalog:</span>
                <span className="text-[10px] text-slate-500 font-sans">5 PSUs Isolated</span>
              </div>

              {DUPLICATE_ASSET_CASE.examples.map((item, index) => (
                <button
                  key={item.cpseName}
                  onClick={() => setSelectedCpse(index)}
                  className={`w-full text-left p-3 rounded transition-all flex items-start justify-between cursor-pointer ${
                    selectedCpse === index
                      ? 'bg-slate-800/90 border border-amber-500/60 shadow-md text-white'
                      : 'hover:bg-slate-800/40 border border-transparent text-slate-300'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold">{item.cpseName}</div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">{item.materialCode}</div>
                  </div>
                  <div className="text-right font-mono text-xs">
                    <span className="text-emerald-400 font-medium tabular-nums">{item.stockQty} {item.unit}</span>
                  </div>
                </button>
              ))}

              <div className="pt-4 border-t border-slate-800 mt-4">
                <div className="p-3.5 bg-amber-500/5 border border-amber-500/25 rounded text-xs text-slate-300 space-y-1.5">
                  <div className="font-semibold text-amber-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>Exact Keyword Query Failure</span>
                  </div>
                  <p className="text-slate-400 leading-normal font-sans">
                    0 exact string matches between CPCL's <code className="text-slate-200">"VALVE BALL FLG 2IN"</code> and BHEL's <code className="text-slate-200">"50MM NB FLANGED END"</code>. Standard SAP search yields zero inter-plant results.
                  </p>
                </div>
              </div>
            </div>

            {/* Right side: Animated Inspection Details */}
            <div className="lg:col-span-8 p-6 space-y-6">
              <AnimatePresence mode="wait">
                {(() => {
                  const current = DUPLICATE_ASSET_CASE.examples[selectedCpse];
                  return (
                    <motion.div
                      key={current.cpseName}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                        <div>
                          <div className="text-xs font-mono text-slate-400">Enterprise System</div>
                          <div className="text-base font-bold text-white">{current.system}</div>
                          <div className="text-xs text-slate-400">{current.sector}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-mono text-slate-400">Isolated Legacy Code</div>
                          <div className="text-base font-mono font-bold text-amber-400">{current.materialCode}</div>
                          <div className="text-xs text-slate-400">{current.location}</div>
                        </div>
                      </div>

                      {/* Raw String Inspection */}
                      <div className="space-y-2">
                        <div className="text-xs font-mono text-slate-400 uppercase flex items-center justify-between">
                          <span>Legacy Free-Text Description:</span>
                          <span className="text-cyan-400 text-[11px]">Unstructured Raw String</span>
                        </div>
                        <div className="p-3.5 bg-black/60 border border-slate-800 rounded font-mono text-sm text-cyan-300 break-all select-all shadow-inner">
                          {current.rawDescription}
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs">
                        <div className="p-3 bg-slate-950/70 rounded border border-slate-800">
                          <span className="text-slate-500 block mb-1">Local Stock Count</span>
                          <span className="text-white text-sm font-bold tabular-nums">{current.stockQty} {current.unit}</span>
                        </div>
                        <div className="p-3 bg-slate-950/70 rounded border border-slate-800">
                          <span className="text-slate-500 block mb-1">Purchase Book Value</span>
                          <span className="text-white text-sm font-bold tabular-nums">₹{current.unitPriceInr.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="p-3 bg-slate-950/70 rounded border border-slate-800 col-span-2 sm:col-span-1">
                          <span className="text-slate-500 block mb-1">Site Inventory Total</span>
                          <span className="text-emerald-400 text-sm font-bold tabular-nums">₹{(current.stockQty * current.unitPriceInr).toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      {/* Harmonization Outcome */}
                      <div className="p-4 bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-lg">
                        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Harmonized Sovereign National Identity Code (NID)</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="text-xl sm:text-2xl font-mono font-bold text-white tracking-wider flex items-center gap-2">
                            <span>{DUPLICATE_ASSET_CASE.unifiedNid}</span>
                          </div>
                          <div className="text-xs text-slate-300 max-w-sm font-sans">
                            Preserves local code <code className="text-amber-300 font-mono">{current.materialCode}</code> in ERP while enabling national catalog visibility.
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

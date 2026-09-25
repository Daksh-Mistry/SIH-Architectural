/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Network, Shield, Cpu, RefreshCw, Lock, Check } from 'lucide-react';
import { motion } from 'motion/react';

export const SolutionOverview: React.FC = () => {
  return (
    <section id="the-solution" className="py-20 md:py-28 border-b border-slate-800 bg-[#0A0E17] bg-blueprint-dense relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Solution Lead */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Network className="w-3.5 h-3.5" />
            <span>The Architectural Principle</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            A Sovereign Bridge Layer — Not a Forced System Replacement
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            Attempting to force 50+ sovereign Indian CPSEs to scrap their bespoke SAP and Oracle deployments would cost thousands of crores and trigger multi-year operational paralysis. Our solution acts as a <span className="text-white font-medium">lightweight, non-invasive translation layer</span>.
          </p>
        </motion.div>

        {/* The 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: Network,
              color: "text-amber-400",
              bgColor: "bg-amber-500/10 border-amber-500/20",
              title: "100% Non-Invasive Ingestion",
              desc: "CPSE operators continue managing everyday purchase requisitions in their existing ERP screens. The bridge attaches via asynchronous read-replicas and standard API webhooks.",
              checks: [
                "Zero SAP schema alterations required",
                "Legacy codes remain primary local keys"
              ]
            },
            {
              icon: Lock,
              color: "text-cyan-400",
              bgColor: "bg-cyan-500/10 border-cyan-500/20",
              title: "Sovereign Data Vaults",
              desc: "Every CPSE retains a private, physically isolated PostgreSQL tenant schema. Commercial terms, inventory balances, and unit prices remain strictly inaccessible to competitors.",
              checks: [
                "Automatic commercial data redaction",
                "Sovereign MeitY cloud hosting ready"
              ]
            },
            {
              icon: Shield,
              color: "text-emerald-400",
              bgColor: "bg-emerald-500/10 border-emerald-500/20",
              title: "AI Proposes, Humans Sign Off",
              desc: "Zero autonomous catalog alterations. High-confidence candidates queue for rapid one-click admin sign-off; lower-confidence items route to plant engineering reviewers.",
              checks: [
                "Hard deterministic spec veto guards",
                "Immutable audit trail of all actions"
              ]
            }
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-slate-900/90 border border-slate-800 p-6 rounded-lg space-y-4 corner-reticle shadow-xl"
              >
                <div className={`w-10 h-10 rounded ${pillar.bgColor} border flex items-center justify-center ${pillar.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-sans">
                  {pillar.desc}
                </p>
                <ul className="text-xs text-slate-300 space-y-2 pt-2 border-t border-slate-800/80 font-mono">
                  {pillar.checks.map((chk) => (
                    <li key={chk} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{chk}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Visual Bridge Topology Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900/95 border border-slate-800 p-6 sm:p-8 rounded-lg corner-reticle shadow-2xl"
        >
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-6 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>High-Level Bridge Topology</span>
            </span>
            <span className="text-amber-400 font-semibold">Central Hub & Spoke Architecture</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Left: Siloed CPSEs */}
            <div className="space-y-3">
              <div className="text-xs font-mono text-slate-400 mb-2 font-semibold">Decentralized CPSE Silos:</div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded font-mono text-xs flex items-center justify-between hover:border-slate-700 transition-colors">
                <span>CPCL Manali Refinery</span>
                <span className="text-slate-500">SAP ECC 6.0</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded font-mono text-xs flex items-center justify-between hover:border-slate-700 transition-colors">
                <span>ONGC Western Offshore</span>
                <span className="text-slate-500">IBM Maximo</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded font-mono text-xs flex items-center justify-between hover:border-slate-700 transition-colors">
                <span>BHEL Trichy Plant</span>
                <span className="text-slate-500">Oracle ERP</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded font-mono text-xs flex items-center justify-between hover:border-slate-700 transition-colors">
                <span>SAIL Steel Plants</span>
                <span className="text-slate-500">SAP S/4HANA</span>
              </div>
            </div>

            {/* Middle: Bridge & Governance Layer */}
            <div className="p-6 bg-amber-500/5 border border-amber-500/30 rounded-lg space-y-4 text-center corner-reticle shadow-md">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 mx-auto flex items-center justify-center animate-pulse">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <div className="text-base font-bold text-white">NID Bridge Engine</div>
                <div className="text-xs text-amber-400 font-mono mt-0.5">Normalization & Rule-Guarded Match</div>
              </div>
              <div className="text-xs text-slate-400 leading-relaxed font-sans">
                Stripped descriptions pass through spaCy extraction, vector retrieval, and deterministic rule validation before hitting human queues.
              </div>
            </div>

            {/* Right: Unified Sovereign Catalog */}
            <div className="space-y-3">
              <div className="text-xs font-mono text-slate-400 mb-2 font-semibold">Consortium Outcomes:</div>
              <div className="p-3 bg-slate-950 border border-emerald-500/30 rounded font-mono text-xs space-y-1">
                <div className="text-emerald-400 font-semibold">1 National Identity Code</div>
                <div className="text-slate-400">UNSPSC / eCl@ss compliant classification</div>
              </div>
              <div className="p-3 bg-slate-950 border border-cyan-500/30 rounded font-mono text-xs space-y-1">
                <div className="text-cyan-400 font-semibold">Inter-CPSE Surplus Queries</div>
                <div className="text-slate-400">Discover idle stocks across plants before PO issuance</div>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded font-mono text-xs space-y-1">
                <div className="text-white font-semibold">Bulk Demand Aggregation</div>
                <div className="text-slate-400">Joint procurement tenders across oil & power sectors</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

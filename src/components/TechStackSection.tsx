/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TECH_STACK_GROUPS } from '../data/mockCpseData.ts';
import { Terminal, Database, Cpu, ShieldCheck, Layout, Server } from 'lucide-react';
import { motion } from 'motion/react';

const ICONS = [Layout, Terminal, Cpu, Database, ShieldCheck];

export const TechStackSection: React.FC = () => {
  return (
    <section id="tech-stack" className="py-20 md:py-28 border-b border-slate-800 bg-[#0B0F19] relative">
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
            <Server className="w-3.5 h-3.5" />
            <span>System Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            Sovereign, Open-Source Industrial Tech Stack
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Engineered for high-throughput enterprise deployments within Indian sovereign clouds (NIC / MeitY certified). Zero proprietary license fees, zero locked-in commercial LLM APIs.
          </p>
        </motion.div>

        {/* 5 Stack Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {TECH_STACK_GROUPS.map((group, idx) => {
            const IconComponent = ICONS[idx % ICONS.length];
            return (
              <motion.div 
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-slate-900 border border-slate-800 rounded-lg p-5 flex flex-col justify-between hover:border-slate-700 transition-colors shadow-lg corner-reticle"
              >
                <div>
                  <div className="w-8 h-8 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-400 mb-4">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-800">
                    {group.title}
                  </h3>
                  <div className="space-y-3 font-mono text-xs">
                    {group.items.map((item) => (
                      <div key={item.name} className="space-y-0.5">
                        <div className="text-slate-200 font-semibold">{item.name}</div>
                        <div className="text-[11px] text-slate-400 font-sans leading-tight">
                          {item.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 text-[10px] font-mono text-slate-500">
                  GROUP {idx + 1} OF 5
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Open-Source Sovereignty Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 p-4 bg-slate-950 border border-slate-800 rounded-lg font-mono text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 corner-reticle"
        >
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full shrink-0 animate-pulse"></span>
            <span>Zero Third-Party Model Vendor Lock-In: Models deploy locally via vLLM / ONNX Runtime.</span>
          </div>
          <span className="text-amber-400 font-semibold shrink-0">Deployable on NIC Sovereign Cloud</span>
        </motion.div>
      </div>
    </section>
  );
};

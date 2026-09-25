/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowDown, ShieldCheck, Database, Layers, Sparkles, Activity, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import heroRefineryImg from '../assets/images/hero_industrial_refinery_1790329418593.jpg';

interface HeroSectionProps {
  onExploreClick: () => void;
  onSimulatorClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick, onSimulatorClick }) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 border-b border-slate-800/80 bg-blueprint-grid overflow-hidden">
      {/* Dynamic ambient radial gradients */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-amber-500/10 via-cyan-500/5 to-transparent blur-3xl pointer-events-none animate-pulse-slow" 
        aria-hidden="true"
      />
      <div 
        className="absolute top-10 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" 
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Unboxed Metadata Header Line with Entrance Animation */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 mb-6 font-mono tracking-wide"
        >
          <span className="text-amber-400 font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping inline-block" />
            Team Antimatter
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>Smart India Hackathon 2026</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-200">Problem Statement 26099</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-400">MoPNG / Chennai Petroleum Corporation Ltd (CPCL)</span>
        </motion.div>

        {/* Display Headline with Balance & Staggered Reveal */}
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6 [text-wrap:balance]"
          >
            AI-Driven Standardization and Harmonization of Material Codes Across CPSEs
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl mb-8"
          >
            An AI-assisted, human-governed platform that gives every material one <span className="text-white font-medium">National Identity Code (NID)</span> while CPSEs keep their own legacy ERP codes untouched — <span className="text-amber-400 font-medium">a bridge layer, not a replacement</span>.
          </motion.p>

          {/* Action Row */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <button
              onClick={onExploreClick}
              className="px-6 py-3 text-sm font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded transition-all flex items-center gap-2 shadow-lg shadow-amber-500/10 cursor-pointer hover:shadow-amber-500/25 hover:-translate-y-0.5"
            >
              <span>Inspect Background Pipeline</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
            <button
              onClick={onSimulatorClick}
              className="px-6 py-3 text-sm font-medium text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 rounded transition-all flex items-center gap-2 cursor-pointer hover:-translate-y-0.5"
            >
              <span>Test Trust & Routing Gates</span>
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
            </button>
          </motion.div>
        </div>

        {/* Hero Visual Focal Carrier with Engineering Corner Reticles */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="relative rounded-lg border border-slate-700/80 overflow-hidden bg-slate-900/95 shadow-2xl corner-reticle"
        >
          {/* Top Bar for Industrial Command Deck */}
          <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-200 font-medium">SOVEREIGN NATIONAL CATALOG BRIDGE</span>
              <span className="hidden sm:inline text-slate-600">/</span>
              <span className="hidden sm:inline text-slate-400">MULTI-TENANT SCHEMA ISOLATION</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                <span>NON-INVASIVE SYNC</span>
              </span>
              <span className="text-amber-400 font-semibold">SIH-2026-PS-26099</span>
            </div>
          </div>

          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-slate-950 overflow-hidden">
            {/* Fallback Graphic */}
            <div className={`absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 transition-opacity duration-500 ${imgLoaded ? 'opacity-0' : 'opacity-100'} flex items-center justify-center p-8`}>
              <div className="text-center space-y-3">
                <Layers className="w-12 h-12 text-amber-500/40 mx-auto animate-pulse" />
                <p className="text-sm font-mono text-slate-400">Multi-CPSE Material Codification Bridge</p>
              </div>
            </div>

            <img
              src={heroRefineryImg}
              alt="Industrial refinery and energy infrastructure requiring standardized material codification across Indian CPSEs"
              className={`w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-85' : 'opacity-0'}`}
              onLoad={() => setImgLoaded(true)}
              referrerPolicy="no-referrer"
            />

            {/* Subtle radar scanline line sweeping down */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
              <div className="w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scanline" />
            </div>

            {/* Measured contrast scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E17] via-[#0A0E17]/60 to-transparent pointer-events-none" />

            {/* Live Visual Overlay showing the Bridge Concept */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6 pointer-events-auto">
              <div className="space-y-2 max-w-xl">
                <div className="text-xs font-mono text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <Database className="w-3.5 h-3.5" />
                  <span>The Architectural Shift</span>
                </div>
                <p className="text-sm sm:text-base text-slate-200 font-medium">
                  Five different CPSE systems (SAP, Maximo, Oracle) hold five conflicting codes for the same physical valve. The NID bridge assigns one verified national standard without touching their internal ERP databases.
                </p>
              </div>

              {/* Live Bridge Card with motion entrance */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-slate-900/95 border border-slate-700/80 p-3.5 sm:p-4 rounded backdrop-blur-md font-mono text-xs text-slate-300 space-y-2.5 min-w-[280px] shadow-xl corner-reticle-cyan"
              >
                <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-1.5">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <Cpu className="w-3.5 h-3.5 text-amber-400" />
                    <span>Physical Asset</span>
                  </span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Harmonized
                  </span>
                </div>
                <div className="text-white font-semibold text-sm">2" SS316 Ball Valve 150#</div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-slate-400">Assigned NID:</span>
                  <span className="text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30 tracking-wide">
                    NID-40-14-02-08901
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Proof of Rigor / Core Pillars Row */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-800 pt-8 font-mono"
        >
          <div className="space-y-1 p-3 bg-slate-950/40 rounded border border-slate-900">
            <div className="text-2xl font-bold text-white tabular-nums">100%</div>
            <div className="text-xs text-slate-400">Non-Invasive to Legacy ERPs</div>
          </div>
          <div className="space-y-1 p-3 bg-slate-950/40 rounded border border-slate-900">
            <div className="text-2xl font-bold text-amber-400 tabular-nums">≥ 90%</div>
            <div className="text-xs text-slate-400">Confidence Gate for Admin Sign-Off</div>
          </div>
          <div className="space-y-1 p-3 bg-slate-950/40 rounded border border-slate-900">
            <div className="text-2xl font-bold text-cyan-400 tabular-nums">10–18%</div>
            <div className="text-xs text-slate-400">Targeted Procurement Savings</div>
          </div>
          <div className="space-y-1 p-3 bg-slate-950/40 rounded border border-slate-900">
            <div className="text-2xl font-bold text-emerald-400 tabular-nums">Zero</div>
            <div className="text-xs text-slate-400">Autonomous Unsupervised AI Actions</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

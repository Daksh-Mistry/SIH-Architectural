/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NID_SEGMENTS } from '../data/mockCpseData.ts';
import { Info, Check, HelpCircle, Layers, FileCode2, Scan, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import valveSpecImg from '../assets/images/industrial_valve_spec_1790329435145.jpg';

export const NidStructureSection: React.FC = () => {
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(0);
  const [cadImgLoaded, setCadImgLoaded] = useState<boolean>(false);

  return (
    <section id="nid-structure" className="py-20 md:py-28 border-b border-slate-800 bg-[#0A0E17] bg-blueprint-dense relative">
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
            <Scan className="w-3.5 h-3.5" />
            <span>The Taxonomy Standard</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
            The National Identity Code (NID) Structure
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Deliberately aligned with <strong className="text-white">UNSPSC</strong> and <strong className="text-white">eCl@ss</strong> — the world's most battle-tested industrial classification systems. Purely numeric, deterministic, and immutable.
          </p>
        </motion.div>

        {/* The Visual Code Builder Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 mb-12 corner-reticle shadow-2xl"
        >
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Interactive Code Anatomy (Click Segments to Inspect)</span>
            </span>
            <span className="text-amber-400 font-bold">Standard: NID-SS-FF-CC-IIIII</span>
          </div>

          {/* Interactive Code Blocks with Spring Hover */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 font-mono text-lg sm:text-2xl md:text-3xl font-bold pb-6 border-b border-slate-800">
            <span className="px-3.5 sm:px-5 py-2.5 bg-slate-950 text-slate-500 rounded border border-slate-800 select-none">
              NID
            </span>
            <span className="text-slate-600">-</span>

            {NID_SEGMENTS.map((seg, idx) => (
              <React.Fragment key={seg.label}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveSegmentIndex(idx)}
                  className={`px-3.5 sm:px-6 py-2.5 rounded transition-all cursor-pointer flex flex-col items-center relative overflow-hidden ${
                    activeSegmentIndex === idx
                      ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-400/60 shadow-lg shadow-amber-400/20'
                      : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="tracking-wider">{seg.code}</span>
                  <span className={`text-[10px] tracking-normal font-sans uppercase mt-0.5 font-semibold ${
                    activeSegmentIndex === idx ? 'text-slate-950' : 'text-slate-500'
                  }`}>
                    {seg.label}
                  </span>

                  {activeSegmentIndex === idx && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-slate-950" 
                    />
                  )}
                </motion.button>
                {idx < NID_SEGMENTS.length - 1 && <span className="text-slate-600">-</span>}
              </React.Fragment>
            ))}
          </div>

          {/* Segment Deep-Dive Card with AnimatePresence */}
          <div className="pt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSegmentIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs"
              >
                <div className="p-4 bg-slate-950 rounded border border-slate-800 space-y-1">
                  <span className="text-slate-500 block uppercase font-bold text-[11px]">Hierarchy Level:</span>
                  <span className="text-white font-bold text-sm">
                    Level {activeSegmentIndex + 1}: {NID_SEGMENTS[activeSegmentIndex].label} ({NID_SEGMENTS[activeSegmentIndex].digits})
                  </span>
                  <p className="font-sans text-slate-400 text-xs pt-1 leading-relaxed">
                    {NID_SEGMENTS[activeSegmentIndex].description}
                  </p>
                </div>

                <div className="p-4 bg-slate-950 rounded border border-slate-800 space-y-1">
                  <span className="text-slate-500 block uppercase font-bold text-[11px]">Assigned Taxonomy Value:</span>
                  <span className="text-amber-400 font-bold text-sm">
                    {NID_SEGMENTS[activeSegmentIndex].value}
                  </span>
                  <p className="font-sans text-slate-400 text-xs pt-1 leading-relaxed">
                    Strict numeric identifier eliminates linguistic and spelling conflicts across PSUs.
                  </p>
                </div>

                <div className="p-4 bg-slate-950 rounded border border-slate-800 space-y-1">
                  <span className="text-slate-500 block uppercase font-bold text-[11px]">Global Industrial Mapping:</span>
                  <span className="text-emerald-400 font-bold text-sm">
                    {NID_SEGMENTS[activeSegmentIndex].standard}
                  </span>
                  <p className="font-sans text-slate-400 text-xs pt-1 leading-relaxed">
                    Direct equivalence mapping to international UNSPSC and eCl@ss supply chain standards.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Why Material Grade is OUT of the Code */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Engineering Rationale */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 space-y-4 corner-reticle shadow-xl"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider">
              <Info className="w-4 h-4" />
              <span>Crucial Architectural Decision</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Why Material Grade (e.g., "SS316") Stays OUT of the National Code
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              In legacy CPSE databases, operators frequently baked material grades into primary keys (e.g. <code className="text-slate-200">VLV-SS316-02</code>). When an engineer later re-certified the part as dual-grade <code className="text-slate-200">SS316/316L</code> or corrected a typo, the enterprise had to revoke and re-issue the code across thousands of open purchase orders.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono text-xs">
              <div className="p-3.5 bg-slate-950 rounded border border-slate-800 space-y-1">
                <span className="text-amber-400 font-bold block">Taxonomy vs Attribute</span>
                <p className="font-sans text-slate-400 text-xs leading-normal">
                  NID encodes <em>what the item is</em> (category). Material grade is <em>a physical property</em>, stored as an indexed JSON attribute.
                </p>
              </div>
              <div className="p-3.5 bg-slate-950 rounded border border-slate-800 space-y-1">
                <span className="text-emerald-400 font-bold block">Immutable Code Integrity</span>
                <p className="font-sans text-slate-400 text-xs leading-normal">
                  Specs can be updated, expanded, or tested without invalidating the permanent NID foreign key in ERP systems.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-slate-950/90 rounded border border-slate-800 font-mono text-xs text-slate-400">
              <span className="text-slate-500 block mb-1">Attached Searchable Metadata (JSONB):</span>
              <code className="text-cyan-300 block text-[11px]">
                {"{\"grade\": \"SS316 / ASTM A351 CF8M\", \"pressure_rating\": \"Class 150\", \"face_to_face_mm\": 178}"}
              </code>
            </div>
          </motion.div>

          {/* Right: Technical CAD Valve Spec Render Asset with Corner Reticles */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden corner-reticle-cyan shadow-xl"
          >
            <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>PHYSICAL SPEC SCHEMATIC</span>
              <span className="text-amber-400 font-semibold">ASME B16.34</span>
            </div>

            <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
              {/* Fallback frame */}
              <div className={`absolute inset-0 bg-slate-950 flex items-center justify-center p-6 transition-opacity duration-500 ${cadImgLoaded ? 'opacity-0' : 'opacity-100'}`}>
                <div className="text-center space-y-2 font-mono text-xs text-slate-500">
                  <FileCode2 className="w-8 h-8 mx-auto text-slate-600 animate-pulse" />
                  <p>Industrial Flanged Valve Blueprint</p>
                </div>
              </div>

              <img
                src={valveSpecImg}
                alt="Technical CAD rendering of industrial stainless steel ball valve with engineering dimension specifications"
                className={`w-full h-full object-cover transition-opacity duration-700 ${cadImgLoaded ? 'opacity-90' : 'opacity-0'}`}
                onLoad={() => setCadImgLoaded(true)}
                referrerPolicy="no-referrer"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-3 left-3 right-3 p-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded font-mono text-[11px] text-slate-300 flex items-center justify-between">
                <span>NID: 40-14-02-08901</span>
                <span className="text-emerald-400 font-semibold">DN50 / 2" · SS316</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

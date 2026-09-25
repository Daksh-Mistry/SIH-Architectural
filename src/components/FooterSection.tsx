/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUp, ShieldCheck } from 'lucide-react';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-16 text-slate-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Executive Summary Card for SIH Judges */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div>
              <div className="text-amber-400 font-bold uppercase tracking-wider text-xs mb-1">
                Executive Synthesis for SIH 2026 Evaluation Panel
              </div>
              <h4 className="text-lg font-bold text-white font-sans">
                The Sovereign CPSE Material Bridge Architecture
              </h4>
            </div>
            <div className="text-slate-400 text-xs">
              <span className="text-white font-semibold">Problem Statement 26099</span> · Ministry of Petroleum & Natural Gas
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 font-sans text-xs text-slate-300">
            <div>
              <span className="text-amber-400 font-mono font-bold block mb-1">1. Non-Invasive Harmony</span>
              <p className="text-slate-400 leading-relaxed">
                CPSEs keep their existing SAP and Maximo master databases unmodified. The National Identity Code (NID) acts as a universal foreign key without disrupting daily plant operations.
              </p>
            </div>
            <div>
              <span className="text-cyan-400 font-mono font-bold block mb-1">2. Deterministic Safety</span>
              <p className="text-slate-400 leading-relaxed">
                AI vector models never decide mission-critical fasteners alone. Dimensional, pressure, and metallurgy rules exercise immediate veto authority over raw vector similarity scores.
              </p>
            </div>
            <div>
              <span className="text-emerald-400 font-mono font-bold block mb-1">3. Sovereign Multi-Tenancy</span>
              <p className="text-slate-400 leading-relaxed">
                Hardware redaction gateways ensure that commercial pricing, vendor contracts, and warehouse stock levels never leave isolated tenant schemas.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500">
            <span className="text-white font-semibold">Team Antimatter</span>
            <span aria-hidden="true">·</span>
            <span>Smart India Hackathon 2026</span>
            <span aria-hidden="true">·</span>
            <span>MoPNG / CPCL</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

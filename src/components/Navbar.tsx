/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onNavigateToSimulator?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateToSimulator }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0E17]/90 backdrop-blur-md border-b border-slate-800/80">
      {/* Scroll Progress Bar */}
      <div 
        className="h-[2px] bg-gradient-to-r from-amber-500 via-cyan-400 to-amber-500 transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Zone 1: Single text element wordmark */}
        <a 
          href="#" 
          className="text-lg font-bold tracking-tight text-white flex items-center gap-2 group"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="w-2.5 h-2.5 bg-amber-500 rounded-sm inline-block group-hover:scale-110 transition-transform"></span>
          <span>Antimatter NID</span>
        </a>

        {/* Zone 2: 4-6 clean text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <button 
            onClick={() => handleScrollTo('the-problem')}
            className="hover:text-amber-400 transition-colors text-left"
          >
            The Crisis
          </button>
          <button 
            onClick={() => handleScrollTo('the-solution')}
            className="hover:text-amber-400 transition-colors text-left"
          >
            Bridge Architecture
          </button>
          <button 
            onClick={() => handleScrollTo('how-it-works')}
            className="hover:text-amber-400 transition-colors text-left"
          >
            6-Step Pipeline
          </button>
          <button 
            onClick={() => handleScrollTo('trust-engine')}
            className="hover:text-amber-400 transition-colors text-left"
          >
            Rule Guard & AI
          </button>
          <button 
            onClick={() => handleScrollTo('nid-structure')}
            className="hover:text-amber-400 transition-colors text-left"
          >
            NID Anatomy
          </button>
          <button 
            onClick={() => handleScrollTo('rollout-stages')}
            className="hover:text-amber-400 transition-colors text-left"
          >
            Rollout Stages
          </button>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => {
              if (onNavigateToSimulator) {
                onNavigateToSimulator();
              } else {
                handleScrollTo('confidence-simulator');
              }
            }}
            className="px-4 py-2 text-xs font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded transition-colors flex items-center gap-1.5 whitespace-nowrap shadow-sm shadow-amber-500/10 cursor-pointer"
          >
            <span>Test Routing Logic</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu toggle button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0D1322] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <button 
            onClick={() => handleScrollTo('the-problem')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-300 hover:text-amber-400"
          >
            The Crisis
          </button>
          <button 
            onClick={() => handleScrollTo('the-solution')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-300 hover:text-amber-400"
          >
            Bridge Architecture
          </button>
          <button 
            onClick={() => handleScrollTo('how-it-works')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-300 hover:text-amber-400"
          >
            6-Step Pipeline
          </button>
          <button 
            onClick={() => handleScrollTo('trust-engine')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-300 hover:text-amber-400"
          >
            Rule Guard & AI
          </button>
          <button 
            onClick={() => handleScrollTo('nid-structure')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-300 hover:text-amber-400"
          >
            NID Anatomy
          </button>
          <button 
            onClick={() => handleScrollTo('rollout-stages')}
            className="block w-full text-left py-2 text-sm font-medium text-slate-300 hover:text-amber-400"
          >
            Rollout Stages
          </button>
          <div className="pt-2">
            <button
              onClick={() => {
                handleScrollTo('confidence-simulator');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 text-center text-xs font-semibold text-slate-900 bg-amber-400 rounded transition-colors"
            >
              Test Routing Logic
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

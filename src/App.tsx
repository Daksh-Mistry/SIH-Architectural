/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { ProblemSection } from './components/ProblemSection.tsx';
import { SolutionOverview } from './components/SolutionOverview.tsx';
import { PipelineSection } from './components/PipelineSection.tsx';
import { ConfidenceSimulator } from './components/ConfidenceSimulator.tsx';
import { WhyTrustSection } from './components/WhyTrustSection.tsx';
import { NidStructureSection } from './components/NidStructureSection.tsx';
import { TechStackSection } from './components/TechStackSection.tsx';
import { ImpactSection } from './components/ImpactSection.tsx';
import { RolloutSection } from './components/RolloutSection.tsx';
import { FooterSection } from './components/FooterSection.tsx';

export default function App() {
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0E17] text-slate-100 font-sans selection:bg-amber-500/20 selection:text-amber-200">
      {/* 3-Zone Top Navigation Contract */}
      <Navbar onNavigateToSimulator={() => scrollToId('confidence-simulator')} />

      <main>
        {/* Hero Section */}
        <HeroSection 
          onExploreClick={() => scrollToId('the-problem')}
          onSimulatorClick={() => scrollToId('confidence-simulator')}
        />

        {/* The Problem Section */}
        <ProblemSection />

        {/* The Solution Section */}
        <SolutionOverview />

        {/* 6-Stage Pipeline Section */}
        <PipelineSection />

        {/* Core Interactive Moment: Confidence Simulator */}
        <ConfidenceSimulator />

        {/* Why Pure AI Fails: The Number Sensitivity Trap */}
        <WhyTrustSection />

        {/* NID Anatomy & Code Structure Section */}
        <NidStructureSection />

        {/* Sovereign Industrial Tech Stack */}
        <TechStackSection />

        {/* Modeled Economic & Operational Impact */}
        <ImpactSection />

        {/* Staged Rollout Strategy (No Calendar Dates) */}
        <RolloutSection />
      </main>

      {/* Executive Footer */}
      <FooterSection />
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function ISSBConvergence() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gradient">ISSB Convergence Map</h1>
        <p className="text-gray-400">The shift from alphabet soup (SASB, TCFD, CDSB) to a unified global baseline</p>
      </div>

      <div className="glass-card p-8">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">IFRS S1 & S2 Standards</h2>
        
        <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-8">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-32 h-32 rounded-full border border-dashed border-gray-500 flex items-center justify-center bg-white/5">
              <span className="font-bold text-gray-400">SASB</span>
            </div>
            <div className="w-32 h-32 rounded-full border border-dashed border-gray-500 flex items-center justify-center bg-white/5">
              <span className="font-bold text-gray-400">TCFD</span>
            </div>
          </div>

          <div className="hidden md:block w-16 border-t-2 border-white/20 relative">
            <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 w-3 h-3 border-t-2 border-r-2 border-white/20 rotate-45"></div>
          </div>

          <div className="w-64 h-64 rounded-full border-2 border-primary/50 flex flex-col items-center justify-center bg-primary/10 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
            <span className="font-bold text-2xl text-white">ISSB</span>
            <span className="text-sm text-primary mt-2">The New Baseline</span>
          </div>
        </div>

        <div className="mt-12 text-gray-300 leading-relaxed text-center max-w-3xl mx-auto">
          <p>This analytics engine is built on the core components that now form the ISSB. <br/><br/>
          By mapping to TCFD (Governance, Strategy, Risk Management, Metrics/Targets) and SASB (Industry-specific materiality), our system is inherently future-proofed for ISSB IFRS S1 and S2 reporting mandates.</p>
        </div>
      </div>
    </motion.div>
  );
}

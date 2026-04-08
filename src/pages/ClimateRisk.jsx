import React from 'react';
import { motion } from 'framer-motion';

export default function ClimateRisk() {
  const risks = [
    { company: "Oracle", physical: "Low Data Center exposure to sea level rise. High reliance on grid cooling.", transition: "Low. Tech sector faces minimal carbon price risks compared to heavy industry." },
    { company: "Walmart", physical: "High. Vast physical real estate network exposed to extreme weather events (hurricanes, floods) disrupting supply chains.", transition: "Medium. Fleet electrification and supplier emissions (Scope 3) compliance costs." },
    { company: "TCS", physical: "Low to Medium. Concentrated workforce hubs in climate-vulnerable cities (e.g., Chennai floods).", transition: "Low. Primary risk is energy cost for operations." },
    { company: "Reliance Jio", physical: "Medium. Telecom tower infrastructure vulnerable to cyclonic activities.", transition: "High. Energy-intensive network operations exposed to shifting fossil fuel subsidies and tariffs." }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gradient">TCFD Climate Risk Analysis</h1>
        <p className="text-gray-400">Assessing Physical and Transition risks across the cohort</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 border border-white/5">
          <h3 className="text-xl font-bold mb-4 text-rose-500">Physical Risks</h3>
          <p className="text-sm text-gray-400 mb-6 w-5/6">Risks resulting from climate change can be event driven (acute) or longer-term shifts (chronic).</p>
          <div className="space-y-4">
            {risks.map((r) => (
              <div key={r.company} className="p-4 bg-white/5 rounded-lg border border-white/5">
                <span className="font-bold text-white block mb-1">{r.company}</span>
                <span className="text-sm text-gray-300">{r.physical}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 border border-white/5">
          <h3 className="text-xl font-bold mb-4 text-amber-500">Transition Risks</h3>
          <p className="text-sm text-gray-400 mb-6 w-5/6">Risks associated with the transition to a lower-carbon economy (policy, legal, tech, market).</p>
          <div className="space-y-4">
            {risks.map((r) => (
              <div key={r.company} className="p-4 bg-white/5 rounded-lg border border-white/5">
                <span className="font-bold text-white block mb-1">{r.company}</span>
                <span className="text-sm text-gray-300">{r.transition}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

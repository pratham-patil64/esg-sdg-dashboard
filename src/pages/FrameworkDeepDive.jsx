import React from 'react';
import { motion } from 'framer-motion';

export default function FrameworkDeepDive() {
  const frameworks = [
    { name: "GRI (Global Reporting Initiative)", desc: "Focuses on economic, environmental, and social impacts towards sustainable development.", usage: "Used extensively for universal ESG disclosures like human rights, diversity, and general emissions." },
    { name: "SASB (Sustainability Accounting Standards Board)", desc: "Industry-specific standards focusing on financially material sustainability information.", usage: "Crucial for sector-specific nuances (e.g., Data Center PUE for Oracle, Fleet efficiency for Walmart)." },
    { name: "TCFD (Task Force on Climate-related Financial Disclosures)", desc: "Centered around physical and transition climate risks and financial modeling.", usage: "Used for Climate Risk management and Board-level ESG oversight metrics." }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gradient">Framework Deep Dive</h1>
        <p className="text-gray-400">Understanding the structural foundation of our metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {frameworks.map((fw, idx) => (
          <motion.div 
            key={idx}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-semibold mb-4 text-primary">{fw.name}</h3>
            <div className="space-y-4 text-sm text-gray-300">
              <p><strong className="text-white">Core Focus:</strong><br/>{fw.desc}</p>
              <p><strong className="text-white">Application in Dashboard:</strong><br/>{fw.usage}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-card p-8 mt-8">
        <h2 className="text-2xl font-bold mb-6">How Metrics Intersect</h2>
        <div className="p-6 bg-black/30 rounded-xl border border-white/5 space-y-4 text-gray-300">
          <p>KPIs are rarely confined to a single framework. For instance, **Scope 1 Emissions** are tracked under <strong>GRI 305-1</strong>, structured for financial materiality under <strong>SASB</strong> models, and form the basis of the <strong>TCFD</strong> transition risk analysis.</p>
          <div className="h-1 w-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full my-4"></div>
          <p>Furthermore, these frameworks feed directly into mapping to the <strong>17 UN SDGs</strong>, providing a universal vocabulary for impact.</p>
        </div>
      </div>
    </motion.div>
  );
}

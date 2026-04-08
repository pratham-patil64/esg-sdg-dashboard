import React from 'react';
import { motion } from 'framer-motion';

export default function GlobalAdoption() {
  const regions = [
    { name: "European Union", status: "Advanced Regulatory", details: "CSRD implemented. Highest strictness on Scope 3 & Double Materiality.", color: "border-blue-500" },
    { name: "United States", status: "Emerging Regulatory", details: "SEC Climate Disclosure requirements pending. California leading with SB 253 & 261.", color: "border-red-500" },
    { name: "India", status: "Maturing Regulatory", details: "BRSR (Business Responsibility and Sustainability Report) mandatory for top 1000 listed entities. High focus on social and local procurement.", color: "border-orange-500" }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gradient">Global ESG Regulatory Adoption</h1>
        <p className="text-gray-400">Contextualizing entity performance within global jurisdictions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {regions.map((r, i) => (
          <div key={i} className={`glass-card p-6 border-t-4 ${r.color}`}>
            <h3 className="text-xl font-bold mb-1">{r.name}</h3>
            <span className="inline-block px-2 py-1 bg-white/10 text-xs rounded text-gray-300 mb-4">{r.status}</span>
            <p className="text-sm text-gray-400 leading-relaxed">{r.details}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 mt-8">
        <h2 className="text-2xl font-bold mb-4 text-white">Impact on Cohort</h2>
        <ul className="space-y-4 text-gray-300">
          <li className="flex items-start">
            <span className="text-primary mr-3 font-bold">•</span>
            <div>
              <strong className="text-white">TCS & Reliance Jio:</strong> Highly exposed to India's BRSR framework which heavily emphasizes the "Social" and "Governance" components alongside energy transition.
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-primary mr-3 font-bold">•</span>
            <div>
              <strong className="text-white">Walmart & Oracle:</strong> Historically guided by voluntary SASB/TCFD frameworks, now shifting towards mandatory compliance (SEC in the US, CSRD in EU operations).
            </div>
          </li>
        </ul>
      </div>
    </motion.div>
  );
}

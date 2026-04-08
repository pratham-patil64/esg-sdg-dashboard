import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { companiesData } from '../data';

export default function Emissions() {
  // Extract emissions data
  const data = companiesData.map(company => {
    const env = company.esg.environmental;
    const s1 = env.find(k => k.metric.includes("Scope 1")).value;
    const s2 = env.find(k => k.metric.includes("Scope 2")).value;
    const s3 = env.find(k => k.metric.includes("Scope 3")).value;
    return {
      name: company.name,
      "Scope 1": s1,
      "Scope 2": s2,
      "Scope 3": s3
    };
  });

  // Color mapping
  const colors = {
    "Scope 1": "#10b981", // primary
    "Scope 2": "#3b82f6", // secondary
    "Scope 3": "#f59e0b"  // amber
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass p-4 rounded-lg bg-black/80 border border-white/10">
          <p className="font-bold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
              <span className="text-gray-300">{entry.name}:</span>
              <span className="font-mono">{(entry.value / 1000000).toFixed(2)}M tCO2e</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 h-full">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gradient">Scope 1, 2 & 3 Emissions Dashboard</h1>
        <p className="text-gray-400">Comparative analysis of GHG emissions across entities (Note: Logarithmic scale visualization due to Walmart's heavy Scope 3 footprint)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 lg:col-span-2 h-[500px]">
          <h3 className="text-xl font-semibold mb-6">Emissions Breakdown (Absolute)</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="name" stroke="#ffffff50" />
              <YAxis stroke="#ffffff50" tickFormatter={(v) => `${(v/1000000).toFixed(1)}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="Scope 1" stackId="a" fill={colors["Scope 1"]} />
              <Bar dataKey="Scope 2" stackId="a" fill={colors["Scope 2"]} />
              <Bar dataKey="Scope 3" stackId="a" fill={colors["Scope 3"]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-3 text-secondary">Why is Scope 3 so large?</h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              Scope 3 encompasses the entire value stream. For Retailers like Walmart, this includes the embedded carbon of all goods sold ("purchased goods and services"). For Tech giants, it includes customer use of sold products.
            </p>
            <div className="px-3 py-2 bg-white/5 rounded border border-white/10 text-xs font-mono text-gray-400">
              GRI 305-3 / TCFD GHG Protocol
            </div>
          </div>
          <div className="glass-card p-6 border-l-4 border-l-primary">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Decarbonization Priorities</h3>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>• Focus on supply chain mapping for Scope 3 reduction.</li>
              <li>• Oracle & Jio prioritizing 100% renewable energy for Scope 2 mitigation.</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

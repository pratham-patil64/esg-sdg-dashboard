import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { companiesData } from '../data';
import { calculateCompanyScore } from '../utils/scoring';

export default function CompanyAnalysis() {
  const [selectedCompany, setSelectedCompany] = useState(companiesData[0].name);
  const [activePillar, setActivePillar] = useState('environmental');

  const company = companiesData.find(c => c.name === selectedCompany);
  const kpis = company.esg[activePillar];
  const scores = calculateCompanyScore(company);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gradient">Company Analysis</h1>
          <p className="text-gray-400">Deep dive into individual KPI performance and source tracking</p>
        </div>
        <select 
          className="bg-card border border-white/20 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-primary"
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
        >
          {companiesData.map(c => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 flex flex-col justify-center items-center text-center">
          <h3 className="text-gray-400 mb-2">Overall ESG Score</h3>
          <div className="text-5xl font-bold text-white mb-2">{scores.total}</div>
          <p className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">Normalized (0-100)</p>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center items-center text-center cursor-pointer hover:bg-white/5 transition-colors" onClick={() => setActivePillar('environmental')}>
          <h3 className="text-gray-400 mb-2">Environmental</h3>
          <div className={`text-4xl font-bold ${activePillar === 'environmental' ? 'text-green-500' : 'text-white'}`}>{scores.E}</div>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center items-center text-center cursor-pointer hover:bg-white/5 transition-colors" onClick={() => setActivePillar('social')}>
          <h3 className="text-gray-400 mb-2">Social</h3>
          <div className={`text-4xl font-bold ${activePillar === 'social' ? 'text-blue-500' : 'text-white'}`}>{scores.S}</div>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center items-center text-center cursor-pointer hover:bg-white/5 transition-colors" onClick={() => setActivePillar('governance')}>
          <h3 className="text-gray-400 mb-2">Governance</h3>
          <div className={`text-4xl font-bold ${activePillar === 'governance' ? 'text-purple-500' : 'text-white'}`}>{scores.G}</div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="flex border-b border-white/10">
          {['environmental', 'social', 'governance'].map(pillar => (
            <button
              key={pillar}
              className={`flex-1 py-4 font-medium capitalize transition-colors ${activePillar === pillar ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5'}`}
              onClick={() => setActivePillar(pillar)}
            >
              {pillar} KPIs
            </button>
          ))}
        </div>
        <div className="p-0 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-black/20 text-gray-400 text-sm">
                <th className="p-4 border-b border-white/10">Metric</th>
                <th className="p-4 border-b border-white/10">Value</th>
                <th className="p-4 border-b border-white/10">Framework</th>
                <th className="p-4 border-b border-white/10">SDGs</th>
                <th className="p-4 border-b border-white/10">Source</th>
                <th className="p-4 border-b border-white/10">Score (N)</th>
              </tr>
            </thead>
            <tbody>
              {kpis.map((kpi, idx) => (
                <tr key={idx} className="hover:bg-white/5 border-b border-white/5 transition-colors text-sm">
                  <td className="p-4 font-medium text-gray-200">{kpi.metric}</td>
                  <td className="p-4 font-mono text-primary">{kpi.value} {kpi.unit}</td>
                  <td className="p-4 text-xs text-gray-400">{kpi.framework}</td>
                  <td className="p-4">
                    <div className="flex gap-1 flex-wrap">
                      {kpi.sdg_links.map(sdg => (
                        <span key={sdg} className="inline-block px-2 py-0.5 rounded bg-gray-800 text-xs border border-gray-700">SDG {sdg}</span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-xs text-gray-400 max-w-[200px] truncate" title={kpi.source}>{kpi.source}</td>
                  <td className="p-4 font-mono">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden w-16">
                        <div className="h-full bg-primary" style={{ width: `${kpi.normalizedScore}%` }}></div>
                      </div>
                      <span className="text-xs">{kpi.normalizedScore}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

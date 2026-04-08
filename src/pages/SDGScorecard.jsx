import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { companiesData } from '../data';
import { SDGs, getSdgColor } from '../utils/sdgMapping';
import { calculateSdgScores } from '../utils/scoring';

export default function SDGScorecard() {
  const [selectedCompany, setSelectedCompany] = useState(companiesData[0].name);
  const company = companiesData.find(c => c.name === selectedCompany);
  const sdgScores = calculateSdgScores(company);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gradient">SDG Scorecard Map</h1>
          <p className="text-gray-400">Tracing KPI impact against all 17 UN Sustainable Development Goals</p>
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

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {SDGs.map((sdg, index) => {
          const sdgData = sdgScores[sdg.id];
          const hasScore = sdgData && sdgData.score !== null;
          
          return (
            <motion.div 
              key={sdg.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`glass-card p-4 flex flex-col items-center text-center justify-between min-h-[140px] border-b-4 relative group overflow-hidden ${!hasScore && 'opacity-50 grayscale'}`}
              style={{ borderBottomColor: sdg.color }}
            >
              <div className="w-full text-left flex justify-between items-start mb-2 relative z-0">
                <span className="font-mono font-bold text-lg opacity-80" style={{ color: sdg.color }}>{sdg.id}</span>
                {hasScore && <span className="text-xs bg-white/10 px-1.5 py-0.5 rounded text-gray-400 opacity-80" title="Mapped KPIs">{sdgData.mappedKPIs} KPIs</span>}
              </div>
              <h3 className="text-xs font-medium text-white mb-3 line-clamp-2 relative z-0">{sdg.name}</h3>
              {hasScore ? (
                <div className="mt-auto w-full relative z-0">
                  <div className="text-xl font-bold mb-1" style={{ color: sdg.color }}>{sdgData.score}</div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full" style={{ width: `${sdgData.score}%`, backgroundColor: sdg.color }}></div>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-gray-500 mt-auto relative z-0">No Data</div>
              )}
              
              {hasScore && sdgData.sources && sdgData.sources.length > 0 && (
                <div className="absolute inset-0 bg-card/95 backdrop-blur z-10 p-3 flex flex-col justify-start items-center rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="text-[10px] text-gray-400 uppercase tracking-widest mb-2 font-bold border-b border-white/10 w-full pb-1">Data Sources</h4>
                  <div className="w-full space-y-1.5 overflow-y-auto text-left">
                    {sdgData.sources.map((src, i) => (
                      <div key={i} className="text-[11px] leading-tight text-gray-200">{src}</div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-4">SDG Value Mapping Logic</h3>
        <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
          The SDG Score is derived by computing the aggregate <code>average(normalized KPI values)</code> for every KPI explicitly mapped to an SDG. A score of "No Data" implies that the selected entity has not disclosed materials explicitly advancing this goal within the tracked taxonomy. Universal goals like SDG 13 (Climate Action) naturally aggregate high concentrations of environmental metrics cross-industry.
        </p>
      </div>
    </motion.div>
  );
}

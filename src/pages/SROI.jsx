import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { companiesData } from '../data';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function SROI() {
  const [selectedCompany, setSelectedCompany] = useState(companiesData[0].name);

  const getSROIMetrics = (companyName) => {
    switch(companyName) {
      case "Oracle": return { investment: 25, benefits: 120, ratio: 4.8, drivers: ["STEM Education ($90M Proxy)", "Philanthropic Grants ($20M)", "Carbon Avoidance ($10M)"] };
      case "Walmart": return { investment: 120, benefits: 540, ratio: 4.5, drivers: ["Community Health Access ($200M Proxy)", "Meal Donations Value ($240M)", "Disaster Relief ($100M)"] };
      case "TCS": return { investment: 95, benefits: 580, ratio: 6.1, drivers: ["Youth Skills Earning Premium ($400M Proxy)", "Local Tech Ecosystem Stimulation ($100M)", "Digital Literacy ($80M)"] };
      case "Reliance Jio": return { investment: 110, benefits: 850, ratio: 7.7, drivers: ["Digital Breadth Economic Uplift ($500M)", "Rural Financial Inclusion ($250M)", "Remote Healthcare ($100M)"] };
      default: return { investment: 50, benefits: 150, ratio: 3.0, drivers: ["General CSR Value", "Community uplift"] };
    }
  };

  const metrics = getSROIMetrics(selectedCompany);

  // Generate generic 5-year projection chart data
  const projectionData = [
    { year: 'Year 1', value: metrics.investment },
    { year: 'Year 2', value: metrics.investment * 1.5 },
    { year: 'Year 3', value: metrics.investment * 2.2 },
    { year: 'Year 4', value: metrics.investment * 3.1 },
    { year: 'Year 5', value: metrics.benefits }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gradient">Social Return on Investment (SROI)</h1>
          <p className="text-gray-400">Quantifying the financial value of social and environmental impact</p>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-center items-center">
          <h3 className="text-gray-400 mb-2 font-medium">Total Investment Yield</h3>
          <div className="text-5xl font-bold text-white">${metrics.investment}M</div>
          <span className="text-xs text-secondary mt-1 tracking-wide">Input CapEx / OpEx</span>
        </div>
        
        <div className="glass-card p-6 flex flex-col justify-center items-center relative overflow-hidden bg-gradient-to-br from-card to-card">
          <div className="absolute inset-0 bg-primary/10"></div>
          <h3 className="text-primary mb-2 font-bold uppercase tracking-wider relative z-10">SROI Ratio</h3>
          <div className="text-6xl font-bold text-white relative z-10">{metrics.ratio}x</div>
          <span className="text-xs text-gray-300 mt-2 relative z-10">For every $1 invested, ${metrics.ratio} is created</span>
        </div>

        <div className="glass-card p-6 flex flex-col justify-center items-center text-center">
          <h3 className="text-gray-400 mb-2 font-medium">Net Present Value (Social)</h3>
          <div className="text-5xl font-bold text-white">${metrics.benefits}M</div>
          <span className="text-xs text-accent mt-1 tracking-wide">Modeled Outcome Value</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold mb-6">Value Creation Drivers</h3>
          <div className="space-y-4">
            {metrics.drivers.map((driver, idx) => (
              <div key={idx} className="p-4 bg-white/5 rounded-lg border border-white/5 flex items-center shadow-sm">
                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold mr-4">
                  {idx + 1}
                </div>
                <div className="text-sm font-medium text-gray-200">{driver}</div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 border border-blue-500/30 bg-blue-500/10 rounded-lg text-xs leading-relaxed text-blue-200">
            <strong>Methodology Note:</strong> This SROI calculation utilizes impact proxy models (e.g., monetizing STEM education outcomes based on future earning premium benchmarks). Physical framework validation pending independent third-party assurance.
          </div>
        </div>

        <div className="glass-card p-6 h-[400px]">
          <h3 className="text-xl font-bold mb-6">5-Year Value Projection</h3>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={projectionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="year" stroke="#ffffff50" />
              <YAxis stroke="#ffffff50" tickFormatter={(val) => `$${val}M`}/>
              <Tooltip 
                contentStyle={{ backgroundColor: '#121826', border: '1px solid #ffffff10', borderRadius: '8px' }}
                formatter={(val) => [`$${val}M`, 'Generated Value']}
              />
              <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { companiesData } from '../data';
import { calculateCompanyScore } from '../utils/scoring';

export default function Compare() {
  const scores = companiesData.map(c => ({ name: c.name, ...calculateCompanyScore(c) }));

  const radarData = [
    { subject: 'Environmental', ...scores.reduce((acc, curr) => ({ ...acc, [curr.name]: curr.E }), {}) },
    { subject: 'Social', ...scores.reduce((acc, curr) => ({ ...acc, [curr.name]: curr.S }), {}) },
    { subject: 'Governance', ...scores.reduce((acc, curr) => ({ ...acc, [curr.name]: curr.G }), {}) },
  ];

  const colors = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6"];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gradient">Company Comparison Benchmark</h1>
        <p className="text-gray-400">Evaluating Oracle, Walmart, TCS, and Reliance Jio across pillars</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 h-[450px]">
          <h3 className="text-xl font-semibold mb-4 text-center">ESG Pillar Radar</h3>
          <ResponsiveContainer width="100%" height="85%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
              <PolarGrid stroke="#ffffff30" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <RechartsTooltip contentStyle={{ backgroundColor: '#121826', border: 'none', borderRadius: '8px' }} />
              <Legend />
              {companiesData.map((c, i) => (
                <Radar key={c.name} name={c.name} dataKey={c.name} stroke={colors[i]} fill={colors[i]} fillOpacity={0.4} />
              ))}
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6 h-[450px]">
          <h3 className="text-xl font-semibold mb-4 text-center">Overall ESG Score (Weighted)</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={scores} margin={{ top: 20, right: 30, left: 0, bottom: 5 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={true} vertical={false}/>
              <XAxis type="number" domain={[0, 100]} stroke="#ffffff50" />
              <YAxis dataKey="name" type="category" stroke="#ffffff50" width={80} />
              <RechartsTooltip cursor={{fill: '#ffffff10'}} contentStyle={{ backgroundColor: '#121826', border: '1px solid #ffffff10', borderRadius: '8px' }} />
              <Bar dataKey="total" fill="#10b981" radius={[0, 4, 4, 0]}>
                {scores.map((entry, index) => (
                  <cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="glass-card p-8">
        <h2 className="text-xl font-bold mb-4">How ESG Score is Calculated</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-center">
            <h4 className="text-green-500 font-bold mb-1">Environmental</h4>
            <p className="text-2xl font-mono text-white">40% Weight</p>
          </div>
          <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-center">
            <h4 className="text-blue-500 font-bold mb-1">Social</h4>
            <p className="text-2xl font-mono text-white">30% Weight</p>
          </div>
          <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-center">
            <h4 className="text-purple-500 font-bold mb-1">Governance</h4>
            <p className="text-2xl font-mono text-white">30% Weight</p>
          </div>
        </div>
        <div className="text-gray-300 space-y-2 text-sm leading-relaxed">
          <p><strong>1. Normalization:</strong> KPI values are normalized strictly on a 0-100 scale using the min-max normalization methodology: <code>normalized = (value - min) / (max - min) * 100</code>.</p>
          <p><strong>2. Aggregation:</strong> The normalized values for all tracked KPIs within a pillar (e.g., Environmental) are averaged to form the Pillar Score.</p>
          <p><strong>3. Weighting:</strong> The final ESG Score applies the weights to the aggregate Pillar Scores, reflecting the relative materiality of Environmental indicators for these major entities.</p>
        </div>
      </div>
    </motion.div>
  );
}

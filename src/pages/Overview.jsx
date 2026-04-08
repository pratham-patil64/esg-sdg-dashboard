import React from 'react';
import { motion } from 'framer-motion';
import { Target, BarChart2, Globe2, ShieldCheck, ArrowRight, Activity, Leaf, Users, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ icon: Icon, title, value, subtext, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="glass-card p-6 relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon size={64} />
    </div>
    <div className="flex items-center space-x-4 mb-4">
      <div className="p-3 rounded-lg bg-primary/20 text-primary">
        <Icon size={24} />
      </div>
      <h3 className="text-gray-400 font-medium">{title}</h3>
    </div>
    <div className="space-y-1">
      <h2 className="text-4xl font-bold font-sans text-white">{value}</h2>
      <p className="text-sm text-green-400">{subtext}</p>
    </div>
  </motion.div>
);

const PillarButton = ({ icon: Icon, title, colorClass, to }) => (
  <Link to={to}>
    <motion.div 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`glass p-6 rounded-xl border border-white/5 hover:border-${colorClass}-500/50 transition-colors flex items-center justify-between cursor-pointer`}
    >
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-lg bg-${colorClass}-500/20 text-${colorClass}-400`}>
          <Icon size={24} />
        </div>
        <span className="font-semibold text-lg">{title}</span>
      </div>
      <ArrowRight size={20} className="text-gray-500" />
    </motion.div>
  </Link>
);

export default function Overview() {
  return (
    <div className="space-y-8 pb-10">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative rounded-3xl overflow-hidden p-10 lg:p-16 border border-white/10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-card to-secondary/20 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay z-0"></div>
        
        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-6 border-primary/30 text-primary"
          >
            <ShieldCheck size={16} />
            <span className="text-sm font-medium">Enterprise Intelligence System</span>
          </motion.div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Next-Gen <span className="text-gradient">ESG Analytics</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
            A premium sustainability command center tracking real-time performance across Oracle, Walmart, TCS, and Reliance Jio. Fully mapped to GRI, SASB, TCFD, and all 17 UN SDGs.
          </p>
        </div>
      </motion.div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Globe2} title="SDGs Mapped" value="17/17" subtext="100% Comprehensive coverage" delay={0.1} />
        <StatCard icon={Activity} title="KPIs Tracked" value="40+" subtext="Per enterprise entity" delay={0.2} />
        <StatCard icon={Target} title="Frameworks" value="3" subtext="GRI, SASB, TCFD aligned" delay={0.3} />
        <StatCard icon={ShieldCheck} title="Explainability" value="100%" subtext="Transparent scoring engine" delay={0.4} />
      </div>

      {/* Drill-down Navigation */}
      <div className="pt-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <BarChart2 className="text-primary" />
          <span>Explore Pillars & Logic</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PillarButton icon={Leaf} title="Environmental KPIs" colorClass="green" to="/analysis" />
          <PillarButton icon={Users} title="Social KPIs" colorClass="blue" to="/analysis" />
          <PillarButton icon={Scale} title="Governance KPIs" colorClass="purple" to="/analysis" />
          <PillarButton icon={Globe2} title="SDG Mapping Logic" colorClass="orange" to="/sdg" />
        </div>
      </div>
    </div>
  );
}

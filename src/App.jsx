import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Target, Factory, BarChart3, ArrowRightLeft, Globe2, AlertTriangle, Scale, Grip, Menu } from 'lucide-react';
import { useState } from 'react';

// Placeholders for Pages
import Overview from './pages/Overview';
import FrameworkDeepDive from './pages/FrameworkDeepDive';
import Emissions from './pages/Emissions';
import CompanyAnalysis from './pages/CompanyAnalysis';
import Compare from './pages/Compare';
import GlobalAdoption from './pages/GlobalAdoption';
import ClimateRisk from './pages/ClimateRisk';
import ISSBConvergence from './pages/ISSBConvergence';
import SDGScorecard from './pages/SDGScorecard';
import SROI from './pages/SROI';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const navItems = [
    { name: 'Overview', path: '/', icon: LayoutDashboard },
    { name: 'Framework Deep Dive', path: '/frameworks', icon: Target },
    { name: 'Scope 1-2-3 Emissions', path: '/emissions', icon: Factory },
    { name: 'Company Analysis', path: '/analysis', icon: BarChart3 },
    { name: 'Compare', path: '/compare', icon: ArrowRightLeft },
    { name: 'Global ESG Adoption', path: '/global', icon: Globe2 },
    { name: 'Climate Risk Analysis', path: '/climate-risk', icon: AlertTriangle },
    { name: 'ISSB Convergence', path: '/issb', icon: Scale },
    { name: 'SDG Scorecard', path: '/sdg', icon: Grip },
    { name: 'SROI Impact', path: '/sroi', icon: Target },
  ];

  return (
    <div className={`fixed inset-y-0 left-0 bg-card border-r border-white/10 w-64 transform transition-transform duration-300 ease-in-out z-50 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static`}>
      <div className="p-6">
        <h1 className="text-xl font-bold text-gradient leading-tight">ESG Intelligence</h1>
        <p className="text-xs text-gray-400 mt-1">GRI, SASB, TCFD + SDG</p>
      </div>
      <nav className="mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-6 py-3 text-sm font-medium transition-colors ${
                isActive ? 'bg-primary/10 text-primary border-r-2 border-primary' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
              onClick={() => {
                if (window.innerWidth < 768) setIsOpen(false);
              }}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-background overflow-hidden selection:bg-primary/30">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        
        <div className="flex-1 flex flex-col relative overflow-hidden">
          {/* Mobile Header */}
          <header className="md:hidden flex items-center justify-between p-4 glass z-40">
            <h1 className="text-lg font-bold text-gradient">ESG Intelligence</h1>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-300">
              <Menu size={24} />
            </button>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-x-hidden overflow-y-auto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full">
              <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/frameworks" element={<FrameworkDeepDive />} />
                <Route path="/emissions" element={<Emissions />} />
                <Route path="/analysis" element={<CompanyAnalysis />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/global" element={<GlobalAdoption />} />
                <Route path="/climate-risk" element={<ClimateRisk />} />
                <Route path="/issb" element={<ISSBConvergence />} />
                <Route path="/sdg" element={<SDGScorecard />} />
                <Route path="/sroi" element={<SROI />} />
              </Routes>
            </div>
          </main>
        </div>
        
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </div>
    </BrowserRouter>
  );
}

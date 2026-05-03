import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingPage from './components/LoadingPage';
import AnimatedBackground from './components/AnimatedBackground';
import KPISection from './components/KPISection';
import ChinaMapSection from './components/ChinaMapSection';
import TrendSection from './components/TrendSection';
import IndustrySection from './components/IndustrySection';
import SalarySection from './components/SalarySection';
import JobMarketSection from './components/JobMarketSection';
import OutlookSection from './components/OutlookSection';
import Footer from './components/Footer';
import { BarChart3, MapPin, TrendingUp, Briefcase, ChevronUp } from 'lucide-react';

function Navigation() {
  const [activeSection, setActiveSection] = useState('');

  const navItems = [
    { id: 'kpi', label: '核心指标', icon: BarChart3 },
    { id: 'map', label: '就业流向', icon: MapPin },
    { id: 'trend', label: '趋势分析', icon: TrendingUp },
    { id: 'industry', label: '行业薪酬', icon: Briefcase },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/70 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FC5F7A] to-[#22D3EE] flex items-center justify-center shadow-md">
              <BarChart3 size={16} className="text-white" />
            </div>
            <span className="text-slate-800 font-bold text-sm hidden md:block">大学生就业数据洞察</span>
          </div>

          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-white shadow-md'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                }`}
                style={activeSection === item.id ? { background: 'linear-gradient(135deg, #FC5F7A 0%, #22D3EE 100%)' } : {}}
              >
                <item.icon size={14} />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useState(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  if (!visible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-gradient-to-br from-[#FC5F7A] to-[#22D3EE] flex items-center justify-center shadow-lg shadow-[#FC5F7A]/30 hover:shadow-xl transition-shadow"
    >
      <ChevronUp size={20} className="text-white" />
    </motion.button>
  );
}

export default function App() {
  const [showLoading, setShowLoading] = useState(true);

  const handleEnter = () => {
    setShowLoading(false);
  };

  return (
    <div className="min-h-screen bg-white relative">
      <AnimatedBackground />
      <AnimatePresence>
        {showLoading && (
          <motion.div
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <LoadingPage onEnter={handleEnter} />
          </motion.div>
        )}
      </AnimatePresence>

      {!showLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative z-10"
        >
          <Navigation />
          <div className="pt-14">
            <KPISection />
            <ChinaMapSection />
            <TrendSection />
            <IndustrySection />
            <SalarySection />
            <JobMarketSection />
            <OutlookSection />
            <Footer />
          </div>
          <BackToTop />
        </motion.div>
      )}
    </div>
  );
}


import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Target, 
  Lock, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  BarChart3, 
  Users, 
  Star,
  ChevronDown,
  Command
} from 'lucide-react';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import Methodology from './components/Methodology';
import SocialProof from './components/SocialProof';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500 selection:text-white">
      {/* Navbar - Simple and Premium */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#050505]/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl flex items-center justify-center glow-effect transform group-hover:rotate-6 transition-transform duration-300">
              <Command size={20} className="text-white" />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase italic">
              Arben<span className="text-indigo-500">Evolution</span>
            </span>
          </div>
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="hidden md:block bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-indigo-500 hover:text-white transition-all duration-300"
          >
            Acessar Agora
          </button>
        </div>
      </nav>

      <main>
        <Hero />
        <ProblemSection />
        <Methodology />
        <SocialProof />
        <Pricing />
      </main>

      <Footer />
    </div>
  );
};

export default App;

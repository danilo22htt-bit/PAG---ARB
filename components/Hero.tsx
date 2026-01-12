
import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden hero-gradient">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Protocolo de Ordem Absoluta
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-gradient uppercase">
            Organize sua vida agora <br />
            <span className="text-indigo-500 italic">ou viva no automático.</span>
          </h1>
          
          <p className="max-w-xl mx-auto text-base md:text-lg text-slate-400 leading-relaxed font-light">
            A engenharia por trás dos 1%. O <span className="text-white font-semibold">Arben Evolution</span> é a estrutura tática para quem busca soberania absoluta através da ordem e execução.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-10 py-5 bg-indigo-600 rounded-xl font-bold text-lg flex items-center gap-3 hover:bg-indigo-700 transition-all duration-300 glow-effect w-full sm:w-auto overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              INICIAR RECONFIGURAÇÃO
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold">1400</span>
              <span className="text-[9px] uppercase tracking-widest">Executores</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold">98%</span>
              <span className="text-[9px] uppercase tracking-widest">Aprovação</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold">1:1</span>
              <span className="text-[9px] uppercase tracking-widest">Foco Total</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold">∞</span>
              <span className="text-[9px] uppercase tracking-widest">Evolução</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background elements */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute top-1/2 -right-24 w-64 h-64 bg-purple-600/10 rounded-full blur-[100px]"></div>
    </section>
  );
};

export default Hero;

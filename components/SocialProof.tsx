
import React from 'react';
import { Star, Quote, User } from 'lucide-react';

const SocialProof: React.FC = () => {
  const testimonials = [
    {
      name: "Marcus Vinícius",
      role: "Empreendedor Digital",
      content: "Eu estava estagnado há 2 anos. Após 30 dias de Arben Evolution, tripliquei minha produtividade simplesmente por saber o que NÃO fazer.",
    },
    {
      name: "Ana Luíza",
      role: "Estrategista de Carreira",
      content: "O Modo Caverna salvou minha clareza mental. Antes era tudo caos, hoje eu tenho controle absoluto sobre cada decisão tática.",
    },
    {
      name: "Roberto S.",
      role: "Performance Specialist",
      content: "O melhor investimento do ano. O framework de organização pessoal é imbatível. Prático, direto e sem distrações.",
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-indigo-500 font-bold tracking-widest uppercase text-sm text-center md:text-left">Eles Mudaram a Realidade</h2>
            <h3 className="text-4xl md:text-5xl font-black text-gradient text-center md:text-left">FEEDBACK DOS EXECUTORES</h3>
          </div>
          <div className="flex items-center gap-1 text-yellow-500 pb-2">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            <span className="ml-2 text-white font-bold">4.9/5</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="relative p-8 rounded-3xl card-bg border border-white/5 hover:bg-white/[0.03] transition-colors">
              <Quote className="absolute top-6 right-8 text-indigo-500/20" size={40} />
              <p className="text-slate-300 leading-relaxed mb-8 relative z-10 font-medium">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <p className="text-slate-500 text-[10px] uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;

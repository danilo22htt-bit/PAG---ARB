
import React from 'react';
import { Zap, Target, Clock, BarChart3 } from 'lucide-react';

const Methodology: React.FC = () => {
  const steps = [
    {
      icon: <Clock className="text-indigo-500" />,
      title: "O Alicerce Arben",
      desc: "A estrutura necessária para sua nova realidade. Organizamos seu caos e instalamos a base essencial para você finalmente avançar."
    },
    {
      icon: <Target className="text-indigo-500" />,
      title: "Execução Direta",
      desc: "Chega de planejar e não agir. O Arben transforma suas ideias em passos táticos simples que geram progresso imediato."
    },
    {
      icon: <Zap className="text-indigo-500" />,
      title: "Protocolo Cave Mode",
      desc: "O segredo da alta performance. Um método de foco profundo para você produzir em dias o que outros levam meses."
    },
    {
      icon: <BarChart3 className="text-indigo-500" />,
      title: "Domínio de Realidade",
      desc: "O controle total do seu tempo e resultados. O sistema Arben se torna seu novo padrão, tornando a evolução inevitável."
    }
  ];

  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-indigo-500 font-bold tracking-widest uppercase text-sm">Sua Transformação</h2>
          <h3 className="text-4xl md:text-6xl font-black text-gradient uppercase">O CAMINHO DA EVOLUÇÃO</h3>
          <p className="text-slate-400 max-w-2xl mx-auto italic">"O método é o único caminho para a liberdade e para uma nova realidade de resultados."</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="group p-8 rounded-3xl card-bg border border-white/5 hover:border-indigo-500/50 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {step.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{step.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 md:p-12 rounded-[2rem] bg-gradient-to-br from-indigo-900/20 to-indigo-600/5 border border-indigo-500/20 text-center space-y-6">
          <p className="text-2xl md:text-3xl font-bold max-w-3xl mx-auto leading-tight">
            "A estrutura tática é o <span className="text-indigo-500 italic">protocolo definitivo</span> para quem decidiu abandonar o piloto automático e assumir o comando."
          </p>
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white text-black rounded-xl font-bold hover:bg-indigo-500 hover:text-white transition-all duration-300 uppercase tracking-tighter text-sm"
          >
            EU QUERO ESTA ESTRUTURA
          </button>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
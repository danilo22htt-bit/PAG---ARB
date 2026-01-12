
import React from 'react';
import { ShieldAlert, Target, Lock, ArrowDown, XCircle } from 'lucide-react';

const ProblemSection: React.FC = () => {
  const painPoints = [
    "Acordar sem propósito e sem um plano de batalha definido.",
    "Sentir o tempo escorrer pelos dedos enquanto nada muda.",
    "O cemitério de ideias: dezenas de projetos iniciados e zero execução.",
    "A exaustão mental paralisante ao final de um dia improdutivo."
  ];

  return (
    <section className="py-24 bg-[#080808] border-y border-white/5 relative overflow-hidden">
      {/* Subtle background glow for the 'Problem' side */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-red-500/5 blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: The Problem */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-widest">
                <ShieldAlert size={12} />
                O Alerta do Sistema
              </div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1]">
                VOCÊ ESTÁ <span className="text-red-600">PRESO</span> EM UM CICLO DE MEDIOCRIDADE?
              </h2>
            </div>

            <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl">
              A maioria das pessoas passa o dia "ocupada", mas nunca produz nada de relevante. Elas são escravas de notificações, dopamina barata e uma procrastinação invisível que consome anos de vida.
            </p>

            <div className="grid gap-4">
              {painPoints.map((item, i) => (
                <div key={i} className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-red-500/20 transition-all duration-300">
                  <div className="p-2 rounded-lg bg-red-500/10 text-red-500 group-hover:scale-110 transition-transform">
                    <XCircle size={18} />
                  </div>
                  <span className="text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/20">
              <div className="text-indigo-500 italic font-medium leading-relaxed">
                "A verdade dói: se você não reconfigurar o seu sistema agora, sua realidade será exatamente a mesma daqui a 5 anos."
              </div>
            </div>
          </div>
          
          {/* Right Column: The Solution Card */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1 bg-gradient-to-b from-indigo-500/30 to-purple-500/30 rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
            
            <div className="relative card-bg p-8 md:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-3xl bg-indigo-600 flex items-center justify-center mb-8 shadow-lg shadow-indigo-600/40">
                <Target size={40} className="text-white" />
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold mb-4">A Mudança Começa com a <span className="text-indigo-500">Ordem.</span></h3>
              <p className="text-slate-400 text-sm mb-10 leading-relaxed">
                O Arben Evolution substitui o caos por um protocolo de execução milimétrico.
              </p>

              <div className="w-full space-y-6 text-left">
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                    <Lock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Mente Blindada</h4>
                    <p className="text-slate-500 text-xs mt-1">Elimine as distrações que roubam seu foco e sua energia vital todos os dias.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                    <ArrowDown size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Protocolo Arben</h4>
                    <p className="text-slate-500 text-xs mt-1">Um sistema testado de organização pessoal que trabalha para você de forma automática.</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 w-full text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black">Evolução Sistêmica</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSection;

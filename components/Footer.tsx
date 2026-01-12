
import React from 'react';
import { Command } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
        <div className="flex items-center justify-center gap-3">
          <div className="w-7 h-7 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-lg flex items-center justify-center">
            <Command size={16} className="text-white" />
          </div>
          <span className="font-black text-lg tracking-tighter uppercase italic">Arben<span className="text-indigo-500">Evolution</span></span>
        </div>
        
        <div className="text-slate-500 text-xs space-y-4">
          <p>© 2024 Arben Evolution - Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
          <p className="max-w-2xl mx-auto italic opacity-50">
            Aviso Legal: Os resultados podem variar de pessoa para pessoa. A metodologia exige comprometimento e execução do aluno. Este produto não garante enriquecimento rápido ou resultados sem esforço.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

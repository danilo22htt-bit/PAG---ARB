
import React from 'react';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-black text-gradient">A DECISÃO É AGORA</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Sua antiga realidade termina aqui. Escolha o seu próximo nível por um valor simbólico.</p>
        </div>

        <div className="max-w-xl mx-auto relative">
          {/* Badge de Oferta Limitada */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
            <div className="bg-indigo-600 text-white px-6 py-1 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl">
              Oferta Especial de Acesso
            </div>
          </div>

          <div className="card-bg rounded-[2.5rem] border-2 border-indigo-500/50 p-8 md:p-12 shadow-[0_0_50px_rgba(79,70,229,0.2)]">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-2xl font-black italic">ARBEN <span className="text-indigo-500">EVOLUTION</span></h3>
                <p className="text-slate-400 text-sm">Protocolo Digital de Elite</p>
              </div>
              <div className="text-right">
                <span className="block text-slate-500 line-through text-sm">R$ 197,00</span>
                <span className="text-4xl font-black text-white">R$ 39,90</span>
                <span className="block text-xs text-indigo-400 mt-1 uppercase tracking-tighter">Pagamento Único</span>
              </div>
            </div>

            <div className="space-y-5 mb-10">
              {[
                "O Manual de Reconfiguração de Realidade",
                "Framework de Execução: Modo Caverna",
                "Sistema de Ordem e Organização Pessoal",
                "Acesso Vitalício ao Ecossistema Digital"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-indigo-500/20 p-1 rounded-full">
                    <CheckCircle2 size={16} className="text-indigo-500 shrink-0" />
                  </div>
                  <span className="text-slate-200 text-sm font-semibold tracking-wide uppercase">{item}</span>
                </div>
              ))}
            </div>

            <a 
              href="https://pay.kiwify.com.br/PKZGez5" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl rounded-2xl transition-all duration-300 glow-effect mb-6 flex items-center justify-center gap-3"
            >
              <Zap size={24} fill="currentColor" />
              QUERO MEU ACESSO AGORA
            </a>

            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-slate-400 text-xs uppercase font-bold tracking-widest">
                <ShieldCheck size={16} className="text-green-500" />
                7 Dias de Garantia Incondicional
              </div>
              <div className="flex gap-2 opacity-50 grayscale scale-75">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Preview */}
        <div className="mt-20 max-w-3xl mx-auto space-y-4">
          <h4 className="text-xl font-bold text-center mb-8">Perguntas Frequentes</h4>
          {[
            { q: "Por que o valor é tão acessível?", a: "Nossa missão é democratizar a alta performance. Queremos que o preço não seja uma barreira para quem realmente deseja mudar de realidade." },
            { q: "O pagamento é recorrente?", a: "Não. É um pagamento único de R$ 39,90 para acesso vitalício ao protocolo digital e futuras atualizações." },
            { q: "Como recebo o material?", a: "Imediatamente após a confirmação do pagamento, você receberá o link de acesso direto no seu e-mail." }
          ].map((faq, i) => (
            <details key={i} className="group p-6 rounded-2xl card-bg border border-white/5 cursor-pointer">
              <summary className="font-bold flex justify-between items-center list-none">
                {faq.q}
                <div className="group-open:rotate-180 transition-transform"><CheckCircle2 size={20} className="text-indigo-500" /></div>
              </summary>
              <p className="mt-4 text-slate-400 text-sm">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      {/* Background Blurs */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-900/10 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Pricing;

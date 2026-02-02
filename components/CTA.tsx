import React from 'react';
import { WHATSAPP_LINK } from '../constants';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const CTA: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 text-center shadow-2xl relative overflow-hidden group">
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 opacity-10 blur-[100px] -mr-48 -mt-48 group-hover:opacity-20 transition-opacity duration-700"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600 opacity-10 blur-[100px] -ml-48 -mb-48 group-hover:opacity-20 transition-opacity duration-700"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="text-red-500 font-bold tracking-widest uppercase text-sm mb-6 block">
              {language === 'pt' ? 'Não Perca Esta Oportunidade' : 'Don\'t Miss This Opportunity'}
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
              {t.cta.title.split('Académica')[0].split('Academic')[0]}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">
                {language === 'pt' ? ' Académico' : ' Academic'}
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-lg font-light leading-relaxed">
              {t.cta.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold text-lg transition-all transform hover:scale-105 flex items-center gap-3 shadow-xl shadow-red-600/20"
              >
                <MessageCircle size={24} /> {language === 'pt' ? 'Contactar Especialista' : 'Contact Specialist'}
              </a>
              <div className="flex items-center gap-3 text-slate-400 font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                {language === 'pt' ? 'Resposta em menos de 2 horas' : 'Response in under 2 hours'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
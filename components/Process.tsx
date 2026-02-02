import React from 'react';
import { WHATSAPP_LINK } from '../constants';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

import { useLanguage } from '../LanguageContext';

const Process: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="process" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-red-600 font-bold tracking-widest uppercase text-sm font-inter">
              {language === 'pt' ? 'Como Funciona' : 'How it Works'}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mt-4 mb-4">
              {t.process.title}
            </h2>
            <p className="text-slate-600 text-lg font-light leading-relaxed">
              {t.process.description}
            </p>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white bg-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 group"
          >
            {language === 'pt' ? 'Iniciar Candidatura' : 'Start Application'} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-slate-100 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {t.process.steps.map((step: any, index: number) => (
              <div key={index} className="relative group">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-red-200 shadow-sm hover:shadow-2xl transition-all duration-500 h-full flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold text-2xl mb-6 shadow-lg group-hover:bg-red-600 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 border-4 border-white">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-red-600 transition-colors">{step.title}</h3>
                  <p className="text-sm text-slate-500 font-light leading-relaxed">{step.description}</p>

                  <div className="mt-8 flex items-center gap-2 text-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <CheckCircle2 size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">
                      {language === 'pt' ? 'Especialista Zyph' : 'Zyph Expert'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
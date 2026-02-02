import React from 'react';
import { Check, Star, Globe, Award } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';
import cuGate from '../assets/cu-gate.jpg';
import cuBuilding from '../assets/cu-building.png';
import { useLanguage } from '../LanguageContext';

interface UniversityProps {
  onOpenPage: () => void;
  onOpenTour?: () => void;
}

const University: React.FC<UniversityProps> = ({ onOpenPage, onOpenTour }) => {
  const { language, t } = useLanguage();

  return (
    <section id="university" className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-sm font-bold">
              <Star size={14} fill="currentColor" /> {t.university.tag}
            </div>

            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight">
              Chandigarh <span className="text-red-600">University</span>
            </h2>

            <p className="text-xl text-slate-600 leading-relaxed font-light">
              {t.university.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.university.highlights.map((item: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-red-600 font-bold" />
                  </div>
                  <span className="text-slate-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Globe size={18} className="text-red-600" /> {t.university.programsTitle}
              </h4>
              <div className="flex flex-wrap gap-2">
                {t.university.programs.map((prog: string, idx: number) => (
                  <span key={idx} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:border-red-200 transition-colors">
                    {prog}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-red-600/5 rounded-full blur-3xl"></div>
            <div className="relative">
              <img
                src={cuGate}
                alt="Entrada da Chandigarh University"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs">
                <div className="flex items-center gap-4 mb-2">
                  <Award className="text-amber-500" size={32} />
                  <div className="font-bold text-slate-900">{t.university.rankingsBadgeTitle}</div>
                </div>
                <p className="text-slate-500 text-sm">
                  {t.university.rankingsBadgeText}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Infrastructure Strip */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 overflow-hidden relative group">
          <div className="absolute inset-0 z-0">
            <img
              src={cuBuilding}
              alt="Infraestrutura da CU"
              className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-serif font-bold text-white mb-4">{t.university.techTitle}</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                {t.university.techDescription}
              </p>
              <div className="flex gap-6">
                <div className="text-center px-8 py-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="text-2xl font-bold text-white">900+</div>
                  <div className="text-slate-500 text-xs text-uppercase font-bold tracking-wider">{t.university.patents}</div>
                </div>
                <div className="text-center px-8 py-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="text-2xl font-bold text-white">250+</div>
                  <div className="text-slate-500 text-xs text-uppercase font-bold tracking-wider">{t.university.agreements}</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-center md:justify-end gap-4">
              <button
                onClick={onOpenPage}
                className="px-8 py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-all shadow-xl shadow-white/5 whitespace-nowrap"
              >
                {t.university.learnMore}
              </button>
              <button
                onClick={onOpenTour}
                className="px-8 py-4 bg-red-600/20 hover:bg-red-600/30 text-white backdrop-blur-md border border-red-500/30 rounded-xl font-bold transition-all whitespace-nowrap"
              >
                {language === 'pt' ? 'Tour Virtual' : 'Virtual Tour'}
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default University;

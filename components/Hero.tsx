import React from 'react';
import { ArrowRight, Play, Award } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';
import heroBg from '../assets/hero-bg.jpg';

interface HeroProps {
  onOpenModal: () => void;
}

import { useLanguage } from '../LanguageContext';

interface HeroProps {
  onOpenModal: () => void;
  onOpenTour?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenModal, onOpenTour }) => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Chandigarh University Campus"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/40 z-10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-500 text-sm font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            {t.hero.tag}
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
            {t.hero.title.replace('Índia', '').replace('India', '')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">
              {t.hero.title.includes('Índia') ? 'Índia' : 'India'}
            </span>
          </h1>

          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
            {t.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onOpenModal}
              className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-red-600/30"
            >
              {t.hero.cta} <ArrowRight size={20} />
            </button>
            <button
              onClick={onOpenTour}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2"
            >
              {t.hero.secondaryCta} <Award size={20} />
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
            <div>
              <div className="text-3xl font-bold text-white font-serif">A+</div>
              <div className="text-slate-400 text-xs uppercase tracking-widest font-bold">{t.hero.stats.naac}</div>
            </div>
            <div className="h-10 w-px bg-slate-700"></div>
            <div>
              <div className="text-3xl font-bold text-white font-serif">TOP 2%</div>
              <div className="text-slate-400 text-xs uppercase tracking-widest font-bold">{t.hero.stats.ranking}</div>
            </div>
            <div className="h-10 w-px bg-slate-700"></div>
            <div>
              <div className="text-3xl font-bold text-white font-serif">50%</div>
              <div className="text-slate-400 text-xs uppercase tracking-widest font-bold">{t.hero.stats.scholarship}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Stats Card - Floating */}
      <div className="hidden lg:block absolute right-20 bottom-32 z-20 max-w-xs transition-all duration-1000">
        <div className="bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white">
              <Award size={24} />
            </div>
            <div>
              <div className="text-white font-bold text-sm">{t.hero.badge.title}</div>
              <div className="text-red-500 font-bold">{t.hero.badge.date}</div>
            </div>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            {t.hero.badge.text}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

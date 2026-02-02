import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Building2, GraduationCap, Users, HandHeart } from 'lucide-react';
import studentCulture from '../assets/student-culture.jpg';
import heroBg2 from '../assets/hero-bg-2.jpg';

const About: React.FC = () => {
  const { t } = useLanguage();

  const icons = [Building2, GraduationCap, Users, HandHeart];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image Grid */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="pt-12">
                <img
                  src={studentCulture}
                  alt="Estudantes em intercâmbio cultural"
                  className="rounded-3xl shadow-2xl w-full h-[400px] object-cover transform -rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              </div>
              <div>
                <img
                  src={heroBg2}
                  alt="Vida no Campus"
                  className="rounded-3xl shadow-2xl w-full h-[400px] object-cover transform rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              </div>
            </div>
            {/* Decorative Badges */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 hidden md:block z-20">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">100+</div>
                <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{t.about.statsBadge}</div>
              </div>
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-red-600/5 rounded-full blur-3xl"></div>
          </div>

          {/* Text Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <span className="text-red-600 font-bold tracking-widest uppercase text-sm font-inter">{t.about.tag}</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight">
                {t.about.title}
              </h2>
              <p className="text-xl text-slate-600 font-light leading-relaxed">
                {t.about.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {t.about.features.map((feature: any, index: number) => {
                const Icon = icons[index];
                return (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-200 transition-all duration-300 group">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm mb-1">{feature.title}</h3>
                      <p className="text-[12px] text-slate-500 leading-snug">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
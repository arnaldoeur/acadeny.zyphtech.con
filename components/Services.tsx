import React from 'react';
import { useLanguage } from '../LanguageContext';
import { BookOpen, FileCheck, FileText, Plane, Globe2, Building2 } from 'lucide-react';

const Services: React.FC = () => {
  const { t } = useLanguage();

  const icons = [BookOpen, FileCheck, FileText, Plane, Globe2, Building2];

  return (
    <section id="services" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 font-bold tracking-wider uppercase text-sm font-inter">{t.services.title}</span>
          <h2 className="text-4xl font-serif font-bold text-slate-900 mt-2">{t.services.title}</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto font-light text-lg">
            {t.hero.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.list.map((service: any, index: number) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full -mr-16 -mt-16 group-hover:bg-red-600/10 transition-colors duration-500"></div>

                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mb-8 group-hover:bg-red-600 group-hover:text-white transition-all duration-500 shadow-sm">
                  <Icon size={32} />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-red-600 transition-colors">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
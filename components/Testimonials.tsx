import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Testimonials: React.FC = () => {
  const { language, t } = useLanguage();
  const [startIndex, setStartIndex] = useState(0);

  const testimonialsList = t.testimonials.list;
  const itemsPerPage = 3;
  const maxIndex = Math.max(0, testimonialsList.length - itemsPerPage);

  const next = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const visibleTestimonials = testimonialsList.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section id="testimonials" className="py-24 bg-slate-900 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/20 text-red-500 text-sm font-bold mb-4">
            {language === 'pt' ? 'Histórias de Sucesso' : 'Success Stories'}
          </div>
          <h2 className="text-4xl font-serif font-bold text-white mb-4">{t.testimonials.title}</h2>
          <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed text-lg">
            {t.testimonials.description}
          </p>
        </div>

        <div className="relative">
          {/* Navigation Buttons - Desktop */}
          <div className="hidden md:block absolute top-1/2 -left-4 lg:-left-16 -translate-y-1/2 z-20">
            <button
              onClick={prev}
              className="p-4 rounded-full bg-slate-800 text-white border border-white/5 hover:bg-red-600 hover:border-red-600 transition-all shadow-xl"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="hidden md:block absolute top-1/2 -right-4 lg:-right-16 -translate-y-1/2 z-20">
            <button
              onClick={next}
              className="p-4 rounded-full bg-slate-800 text-white border border-white/5 hover:bg-red-600 hover:border-red-600 transition-all shadow-xl"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* 3-Card Grid for Desktop, 1-Card for Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial: any, idx: number) => (
              <div
                key={startIndex + idx}
                className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white/5 hover:border-red-600/30 transition-all duration-500 group flex flex-col h-full"
              >
                <div className="flex items-center gap-1 text-amber-500 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>

                <div className="relative mb-6 flex-grow">
                  <Quote className="absolute -top-2 -left-2 text-red-600/10 w-10 h-10" />
                  <p className="text-lg text-slate-200 italic leading-relaxed relative z-10 font-serif line-clamp-5">
                    "{testimonial.content}"
                  </p>
                </div>

                <div className="mt-auto flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className="relative">
                    <div className="absolute inset-0 bg-red-600 rounded-full blur-md opacity-20"></div>
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover relative z-10 border-2 border-white/10"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full bg-slate-800 text-white border border-white/5 hover:bg-red-600 transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="p-3 rounded-full bg-slate-800 text-white border border-white/5 hover:bg-red-600 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setStartIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${startIndex === i ? 'bg-red-600 w-8' : 'bg-slate-700'}`}
              ></button>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block p-1 bg-slate-800/80 backdrop-blur-md rounded-2xl border border-white/5">
            <div className="flex flex-col md:flex-row items-center gap-8 px-8 py-6">
              <div className="text-left">
                <div className="text-3xl font-bold text-white">100+</div>
                <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                  {language === 'pt' ? 'Estudantes Moçambicanos' : 'Mozambican Students'}
                </div>
              </div>
              <div className="hidden md:block w-px h-10 bg-slate-700"></div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white">50%</div>
                <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                  {language === 'pt' ? 'Bolsas Médias' : 'Average Scholarships'}
                </div>
              </div>
              <div className="hidden md:block w-px h-10 bg-slate-700"></div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                  {language === 'pt' ? 'Suporte na Índia & MZ' : 'Support in India & MZ'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
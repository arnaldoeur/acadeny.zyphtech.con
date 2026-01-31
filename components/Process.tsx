import React from 'react';
import { STEPS, WHATSAPP_LINK } from '../constants';
import { ArrowRight } from 'lucide-react';

const Process: React.FC = () => {
  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-4">
              Your Journey to India in <span className="text-red-600">5 Simple Steps</span>
            </h2>
            <p className="text-slate-600 text-lg">
              We have simplified the complex international admission process into a clear, manageable path.
            </p>
          </div>
          <a 
            href={WHATSAPP_LINK}
            className="hidden md:flex items-center gap-2 text-red-600 font-bold hover:text-red-700 transition-colors"
          >
            Start Application <ArrowRight size={20} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {STEPS.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector Line (Desktop) */}
              {index !== STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 -z-10 group-hover:bg-red-200 transition-colors"></div>
              )}
              
              <div className="bg-white p-6 rounded-xl border border-gray-100 hover:border-red-200 shadow-sm hover:shadow-md transition-all h-full flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300 border-4 border-white">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <a 
            href={WHATSAPP_LINK}
            className="inline-flex items-center gap-2 text-red-600 font-bold hover:text-red-700 transition-colors"
          >
            Start Application <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;
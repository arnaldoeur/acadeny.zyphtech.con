import React from 'react';
import { WHATSAPP_LINK } from '../constants';
import { MessageCircle } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-red-900 to-slate-900 rounded-3xl p-8 sm:p-16 text-center shadow-2xl relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          
          <h2 className="relative z-10 text-3xl sm:text-5xl font-serif font-bold text-white mb-6">
            Start Your Academic Journey Today
          </h2>
          <p className="relative z-10 text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
            Don't let this opportunity pass. Apply now for the upcoming intake and secure your partial scholarship.
          </p>
          
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-full transition-all transform hover:-translate-y-1 shadow-lg"
          >
            <MessageCircle size={24} />
            Chat with Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
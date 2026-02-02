import React from 'react';
import { MessageCircle, CheckCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

interface FloatingCTAProps {
  onOpenModal: () => void;
}

const FloatingCTA: React.FC<FloatingCTAProps> = ({ onOpenModal }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-row-reverse items-center gap-4">
      {/* WhatsApp Trigger */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white p-4 rounded-2xl shadow-xl transition-all duration-300 transform hover:scale-105 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>

      {/* Simulation Trigger */}
      <button
        onClick={onOpenModal}
        className="flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 animate-pulse-subtle group border-2 border-white/20"
      >
        <CheckCircle className="w-6 h-6" />
        <div className="text-left">
          <div className="text-[10px] uppercase font-bold tracking-widest leading-none mb-1">Simulador</div>
          <div className="font-bold text-sm leading-none">Ver Elegibilidade</div>
        </div>
      </button>
    </div>
  );
};

export default FloatingCTA;
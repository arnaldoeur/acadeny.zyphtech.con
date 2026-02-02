import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { COMPANY_NAME, WHATSAPP_LINK } from '../constants';

import logoHorizontal from '../assets/logo-horizontal.png';

import { useLanguage } from '../LanguageContext';

interface NavbarProps {
  onNavigateUniversity?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigateUniversity }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: language === 'pt' ? 'Início' : 'Home', href: '#hero' },
    { label: language === 'pt' ? 'Sobre' : 'About', href: '#about' },
    { label: language === 'pt' ? 'A Universidade' : 'The University', href: '#university' },
    { label: language === 'pt' ? 'Serviços' : 'Services', href: '#services' },
    { label: language === 'pt' ? 'Processo' : 'Process', href: '#process' },
  ];

  const toggleLanguage = () => {
    const newLang = language === 'pt' ? 'en' : 'pt';
    setLanguage(newLang);
  };

  return (
    <nav className={`fixed w-full z-40 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-xl py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="flex items-center">
              <img
                src={logoHorizontal}
                alt={COMPANY_NAME}
                className={`h-14 md:h-16 w-auto transition-all duration-300 ${scrolled ? 'brightness-100' : 'brightness-0 invert'}`}
              />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (item.href === '#university' && onNavigateUniversity) {
                    e.preventDefault();
                    onNavigateUniversity();
                  }
                }}
                className={`text-sm font-bold uppercase tracking-wider transition-colors hover:text-red-600 ${scrolled ? 'text-slate-700' : 'text-white/90'}`}
              >
                {item.label}
              </a>
            ))}

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all hover:bg-red-600/10 ${scrolled ? 'border-slate-200 text-slate-700' : 'border-white/20 text-white'
                }`}
              title={language === 'pt' ? 'Switch to English' : 'Mudar para Português'}
            >
              <img
                src={language === 'pt' ? 'https://flagcdn.com/w40/mz.png' : 'https://flagcdn.com/w40/in.png'}
                alt={language === 'pt' ? 'Mozambique Flag' : 'India Flag'}
                className="w-5 h-auto rounded-sm shadow-sm"
              />
              <span className="text-xs font-bold uppercase tracking-tighter">
                {language === 'pt' ? 'PT' : 'EN'}
              </span>
            </button>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg flex items-center gap-2 group ${scrolled
                ? 'bg-red-600 text-white hover:bg-red-700 shadow-red-600/20'
                : 'bg-white text-slate-900 hover:bg-slate-100'
                }`}
            >
              {language === 'pt' ? 'Candidate-se' : 'Apply Now'} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            {/* Mobile Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${scrolled ? 'border-slate-200 text-slate-700' : 'border-white/20 text-white'
                }`}
            >
              <img
                src={language === 'pt' ? 'https://flagcdn.com/w40/mz.png' : 'https://flagcdn.com/w40/in.png'}
                alt={language === 'pt' ? 'Mozambique Flag' : 'India Flag'}
                className="w-5 h-auto rounded-sm shadow-sm"
              />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-xl transition-colors ${scrolled ? 'text-slate-900 bg-slate-50' : 'text-white bg-white/10'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute top-0 left-0 w-full h-screen bg-white transition-all duration-500 transform ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'} z-50`}>
        <div className="p-4 flex justify-between items-center border-b border-slate-100">
          <img src={logoHorizontal} alt={COMPANY_NAME} className="h-12 w-auto" />
          <button onClick={() => setIsOpen(false)} className="p-2 text-slate-900 bg-slate-100 rounded-xl">
            <X size={24} />
          </button>
        </div>
        <div className="px-6 py-12 flex flex-col items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                setIsOpen(false);
                if (item.href === '#university' && onNavigateUniversity) {
                  e.preventDefault();
                  onNavigateUniversity();
                }
              }}
              className="text-2xl font-serif font-bold text-slate-900 hover:text-red-600 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full block text-center px-8 py-5 rounded-2xl bg-red-600 text-white font-bold text-xl shadow-2xl shadow-red-600/30"
          >
            {language === 'pt' ? 'Falar com Especialista' : 'Talk to Expert'}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
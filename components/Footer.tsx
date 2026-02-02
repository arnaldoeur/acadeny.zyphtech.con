import React from 'react';
import { Facebook, Instagram, Mail, Phone } from 'lucide-react';
import { COMPANY_NAME, WHATSAPP_NUMBER } from '../constants';
import logoFooter from '../assets/logo-footer.png';
import { useLanguage } from '../LanguageContext';

interface FooterProps {
  onNavigatePrivacy: () => void;
  onNavigateTerms: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigatePrivacy, onNavigateTerms }) => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logoFooter} alt={COMPANY_NAME} className="h-16 w-auto" />
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md mb-6">
              {language === 'pt'
                ? 'Servindo estudantes moçambicanos com integridade e excelência. Somos o seu parceiro dedicado para alcançar o sucesso académico na Índia.'
                : 'Serving Mozambican students with integrity and excellence. We are your dedicated partner in achieving academic success in India.'}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">
              {language === 'pt' ? 'Links Rápidos' : 'Quick Links'}
            </h4>
            <ul className="space-y-3">
              <li><a href="#about" className="hover:text-red-400 transition-colors">
                {language === 'pt' ? 'Sobre Nós' : 'About Us'}
              </a></li>
              <li><a href="#university" className="hover:text-red-400 transition-colors">
                {language === 'pt' ? 'Universidade Parceira' : 'Partner University'}
              </a></li>
              <li><a href="#services" className="hover:text-red-400 transition-colors">
                {language === 'pt' ? 'Nossos Serviços' : 'Our Services'}
              </a></li>
              <li><a href="#process" className="hover:text-red-400 transition-colors">
                {language === 'pt' ? 'Processo de Admissão' : 'Admission Process'}
              </a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">
              {language === 'pt' ? 'Contacte-nos' : 'Contact Us'}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-red-500" />
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-red-400 transition-colors">+{WHATSAPP_NUMBER}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-red-500" />
                <a href="mailto:info@zyphconsulting.com" className="hover:text-red-400 transition-colors">info@zyphconsulting.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. {language === 'pt' ? 'Todos os direitos reservados.' : 'All rights reserved.'}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <button onClick={onNavigatePrivacy} className="hover:text-slate-300">
              {language === 'pt' ? 'Política de Privacidade' : 'Privacy Policy'}
            </button>
            <button onClick={onNavigateTerms} className="hover:text-slate-300">
              {language === 'pt' ? 'Termos de Serviço' : 'Terms of Service'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
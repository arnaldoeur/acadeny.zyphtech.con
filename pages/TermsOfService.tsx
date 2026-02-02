import React, { useEffect } from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface LegalPageProps {
    onBack: () => void;
}

const TermsOfService: React.FC<LegalPageProps> = ({ onBack }) => {
    const { language } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
            <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8 md:p-16 relative">
                <button
                    onClick={onBack}
                    className="absolute top-8 left-8 p-2 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
                >
                    <ArrowLeft size={24} />
                </button>

                <div className="text-center mb-16 mt-12">
                    <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-6">
                        <FileText size={32} />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
                        {language === 'pt' ? 'Termos de Serviço' : 'Terms of Service'}
                    </h1>
                    <p className="text-slate-500">
                        {language === 'pt' ? 'Última atualização: 02 de Fevereiro de 2026' : 'Last updated: February 02, 2026'}
                    </p>
                </div>

                <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-light leading-relaxed">
                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">1. {language === 'pt' ? 'Aceitação dos Termos' : 'Acceptance of Terms'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'Ao acessar e usar este site, você concorda em cumprir e ficar vinculado a estes Termos de Serviço.'
                                : 'By accessing and using this website, you agree to comply with and be bound by these Terms of Service.'}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">2. {language === 'pt' ? 'Serviços de Consultoria' : 'Consulting Services'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'A Zyph fornece serviços de consultoria educacional para estudantes interessados em estudar na Índia. As informações fornecidas são para fins orientativos.'
                                : 'Zyph provides educational consulting services for students interested in studying in India. The information provided is for guidance purposes.'}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">3. {language === 'pt' ? 'Precisão das Informações' : 'Accuracy of Information'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'Embora nos esforcemos para manter as informações atualizadas, taxas, cursos e requisitos de admissão estão sujeitos a alterações pelas instituições.'
                                : 'While we strive to keep information updated, fees, courses, and admission requirements are subject to change by the institutions.'}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">4. {language === 'pt' ? 'Responsabilidade' : 'Liability'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'A Zyph não se responsabiliza por decisões de admissão tomadas pelas universidades ou por mudanças nas políticas de vistos consulares.'
                                : 'Zyph is not liable for admission decisions made by universities or changes in consular visa policies.'}
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;

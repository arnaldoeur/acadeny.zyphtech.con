import React, { useEffect } from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface LegalPageProps {
    onBack: () => void;
}

const PrivacyPolicy: React.FC<LegalPageProps> = ({ onBack }) => {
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
                        <Shield size={32} />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
                        {language === 'pt' ? 'Política de Privacidade' : 'Privacy Policy'}
                    </h1>
                    <p className="text-slate-500">
                        {language === 'pt' ? 'Última atualização: 02 de Fevereiro de 2026' : 'Last updated: February 02, 2026'}
                    </p>
                </div>

                <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-light leading-relaxed">
                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">1. {language === 'pt' ? 'Coleta de Informações' : 'Information Collection'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'Coletamos informações que você nos fornece diretamente, como nome, número de telefone e dados acadêmicos ao usar nosso simulador de elegibilidade ou formulários de contato.'
                                : 'We collect information you provide directly to us, such as name, phone number, and academic data when using our eligibility simulator or contact forms.'}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">2. {language === 'pt' ? 'Uso das Informações' : 'Use of Information'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'Usamos as informações para avaliar sua elegibilidade para bolsas de estudo, processar sua inscrição na Chandigarh University e comunicar atualizações importantes.'
                                : 'We use the information to assess your scholarship eligibility, process your application to Chandigarh University, and communicate important updates.'}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">3. {language === 'pt' ? 'Compartilhamento de Dados' : 'Data Sharing'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'Suas informações são compartilhadas exclusivamente com a equipe de admissões da Chandigarh University e consultores autorizados da Zyph.'
                                : 'Your information is shared exclusively with the Chandigarh University admissions team and authorized Zyph consultants.'}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">4. {language === 'pt' ? 'Segurança' : 'Security'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'Implementamos medidas de segurança técnicas e organizacionais para proteger seus dados pessoais contra acesso não autorizado e uso indevido.'
                                : 'We implement technical and organizational security measures to protect your personal data against unauthorized access and misuse.'}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">5. {language === 'pt' ? 'Contacto' : 'Contact'}</h3>
                        <p>
                            {language === 'pt'
                                ? 'Se tiver dúvidas sobre nossa política de privacidade, entre em contato através de info@zyphconsulting.com.'
                                : 'If you have questions about our privacy policy, please contact us at info@zyphconsulting.com.'}
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;

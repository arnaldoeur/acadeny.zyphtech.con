import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, GraduationCap, Globe, MessageCircle, BookOpen } from 'lucide-react';
import { CATEGORIZED_COURSES } from '../constants';
import { useLanguage } from '../LanguageContext';

interface EligibilityModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const EligibilityModal: React.FC<EligibilityModalProps> = ({ isOpen, onClose }) => {
    const { language, t } = useLanguage();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        nome: '',
        whatsapp: '',
        pais: language === 'pt' ? 'Moçambique' : 'Mozambique',
        categoria: '',
        curso: '',
        statusEscolar: '',
        financeiroPronto: '',
        nivelIngles: '',
        objetivo: 'Licenciatura'
    });

    // Reset session on language toggle
    React.useEffect(() => {
        setStep(1);
        setFormData({
            nome: '',
            whatsapp: '',
            pais: language === 'pt' ? 'Moçambique' : 'Mozambique',
            categoria: '',
            curso: '',
            statusEscolar: '',
            financeiroPronto: '',
            nivelIngles: '',
            objetivo: 'Licenciatura'
        });
    }, [language]);


    if (!isOpen) return null;

    const handleNext = () => setStep(step + 1);
    const handlePrev = () => setStep(step - 1);

    const handleSubmit = () => {
        const countryLabel = language === 'pt' ? 'Pais' : 'Country';
        const academicLabel = language === 'pt' ? 'Status Academico' : 'Academic Status';
        const financialLabel = language === 'pt' ? 'Prontidao Financeira' : 'Financial Readiness';
        const englishLabel = language === 'pt' ? 'Nivel de Ingles' : 'English Level';

        const text = `Ola Zyph! Fiz o simulador de elegibilidade no site.%0A%0A*Dados:*%0A- Nome: ${formData.nome}%0A- WhatsApp: ${formData.whatsapp}%0A- ${countryLabel}: ${formData.pais}%0A- Categoria: ${formData.categoria}%0A- Curso: ${formData.curso}%0A- ${academicLabel}: ${formData.statusEscolar}%0A- ${financialLabel}: ${formData.financeiroPronto}%0A- ${englishLabel}: ${formData.nivelIngles}%0A- Objetivo: ${formData.objetivo}%0A%0AGostaria de saber o meu nivel de bolsa para a Chandigarh University.`;

        window.open(`https://wa.me/258841234567?text=${text}`, '_blank');
        onClose();
    };

    const selectedCategoryData = CATEGORIZED_COURSES.find(c => c.category === formData.categoria);

    const stepsCount = 4;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-xl relative z-10 overflow-hidden animate-slide-up border border-slate-100 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="bg-red-600 p-8 text-white relative flex-shrink-0">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-all"
                    >
                        <X size={20} />
                    </button>
                    <div className="flex items-center gap-3 mb-2">
                        <CheckCircle2 size={24} className="text-white/80" />
                        <span className="text-xs font-bold uppercase tracking-widest opacity-80">
                            {language === 'pt' ? 'Simulador Zyph' : 'Zyph Simulator'}
                        </span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold">
                        {language === 'pt' ? 'Verificar Elegibilidade' : 'Check Eligibility'}
                    </h3>
                    <p className="text-white/70 text-sm mt-2">
                        {language === 'pt'
                            ? 'Descubra em 1 minuto o seu potencial de bolsa na Chandigarh University.'
                            : 'Discover your scholarship potential at Chandigarh University in just 1 minute.'}
                    </p>
                </div>

                {/* Progress Bar */}
                <div className="bg-slate-100 h-1.5 w-full flex-shrink-0">
                    <div
                        className="bg-amber-500 h-full transition-all duration-500"
                        style={{ width: `${(step / stepsCount) * 100}%` }}
                    ></div>
                </div>

                {/* Form Content */}
                <div className="p-8 overflow-y-auto flex-grow">
                    {step === 1 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">
                                    {language === 'pt' ? 'O Teu Nome Completo' : 'Your Full Name'}
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ex: Joao Silva"
                                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 outline-none transition-all"
                                    value={formData.nome}
                                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">
                                    {language === 'pt' ? 'Teu WhatsApp' : 'Your WhatsApp'}
                                </label>
                                <input
                                    type="text"
                                    placeholder="+258..."
                                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 outline-none transition-all"
                                    value={formData.whatsapp}
                                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">
                                    {language === 'pt' ? 'País de Origem' : 'Country of Origin'}
                                </label>
                                <select
                                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 outline-none transition-all appearance-none bg-slate-50"
                                    value={formData.pais}
                                    onChange={(e) => setFormData({ ...formData, pais: e.target.value })}
                                >
                                    <option value="Moçambique">Moçambique</option>
                                    <option value="Angola">Angola</option>
                                    <option value="Outro">Outro</option>
                                </select>
                            </div>
                            <button
                                onClick={handleNext}
                                disabled={!formData.nome || !formData.whatsapp}
                                className="w-full py-4 bg-red-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 disabled:opacity-50 transition-all font-inter shadow-lg shadow-red-600/20"
                            >
                                {language === 'pt' ? 'Próximo Passo' : 'Next Step'} <ArrowRight size={20} />
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-700">
                                    {language === 'pt' ? 'Objectivo Académico' : 'Academic Goal'}
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['Licenciatura', 'Mestrado'].map((obj) => (
                                        <button
                                            key={obj}
                                            onClick={() => setFormData({ ...formData, objetivo: obj })}
                                            className={`py-4 rounded-xl border text-sm font-bold transition-all ${formData.objetivo === obj
                                                ? 'bg-red-600 border-red-600 text-white shadow-lg'
                                                : 'bg-white border-slate-200 text-slate-600 hover:border-red-200'
                                                }`}
                                        >
                                            {obj === 'Licenciatura' && language === 'en' ? 'Bachelor' : obj}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {formData.objetivo === 'Licenciatura' && (
                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-slate-700">
                                        {language === 'pt' ? 'Estado Escolar Atual' : 'Current School Status'}
                                    </label>
                                    <div className="grid grid-cols-1 gap-3">
                                        {[
                                            { pt: 'Concluí a 12ª classe', en: 'Finished 12th Grade' },
                                            { pt: 'Estou na 12ª classe', en: 'Currently in 12th Grade' },
                                            { pt: 'Estou na 11ª classe', en: 'Currently in 11th Grade' }
                                        ].map((status) => (
                                            <button
                                                key={status.pt}
                                                onClick={() => setFormData({ ...formData, statusEscolar: status.pt })}
                                                className={`py-4 px-6 rounded-xl border text-sm font-bold text-left transition-all ${formData.statusEscolar === status.pt
                                                    ? 'bg-red-600 border-red-600 text-white shadow-lg'
                                                    : 'bg-white border-slate-200 text-slate-600 hover:border-red-200'
                                                    }`}
                                            >
                                                {language === 'pt' ? status.pt : status.en}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-4 pt-4">
                                <button onClick={handlePrev} className="px-6 py-4 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                                    {language === 'pt' ? 'Voltar' : 'Back'}
                                </button>
                                <button
                                    onClick={handleNext}
                                    disabled={formData.objetivo === 'Licenciatura' && !formData.statusEscolar}
                                    className="flex-grow py-4 bg-red-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 disabled:opacity-50 transition-all font-inter shadow-lg shadow-red-600/20"
                                >
                                    {language === 'pt' ? 'Próximo Passo' : 'Next Step'} <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">
                                        {language === 'pt' ? 'Área de Interesse' : 'Field of Interest'}
                                    </label>
                                    <select
                                        className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 outline-none transition-all appearance-none bg-slate-50"
                                        value={formData.categoria}
                                        onChange={(e) => setFormData({ ...formData, categoria: e.target.value, curso: '' })}
                                    >
                                        <option value="">{language === 'pt' ? 'Seleccione a Área' : 'Select Field'}</option>
                                        {CATEGORIZED_COURSES.map(c => (
                                            <option key={c.category} value={c.category}>{c.category}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">
                                        {language === 'pt' ? 'Curso Especial' : 'Specific Course'}
                                    </label>
                                    <select
                                        className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 outline-none transition-all appearance-none bg-slate-50 disabled:opacity-50"
                                        value={formData.curso}
                                        disabled={!formData.categoria}
                                        onChange={(e) => setFormData({ ...formData, curso: e.target.value })}
                                    >
                                        <option value="">{language === 'pt' ? 'Seleccione o Curso' : 'Select Course'}</option>
                                        {selectedCategoryData?.courses.map(course => (
                                            <option key={course} value={course}>{course}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="p-6 bg-red-50 border border-red-100 rounded-2xl space-y-4">
                                <label className="text-sm font-bold text-slate-700 block">
                                    {language === 'pt'
                                        ? 'Nível de Inglês'
                                        : 'English Level'}
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { pt: 'Básico', en: 'Basic' },
                                        { pt: 'Médio', en: 'Medium' },
                                        { pt: 'Avançado', en: 'High' }
                                    ].map((opt) => (
                                        <button
                                            key={opt.pt}
                                            onClick={() => setFormData({ ...formData, nivelIngles: opt.pt })}
                                            className={`py-3 rounded-xl border text-[10px] font-bold transition-all ${formData.nivelIngles === opt.pt
                                                ? 'bg-red-600 border-red-600 text-white'
                                                : 'bg-white border-slate-200 text-slate-600 hover:border-red-200'
                                                }`}
                                        >
                                            {language === 'pt' ? opt.pt : opt.en}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
                                <label className="text-sm font-bold text-slate-700 block">
                                    {language === 'pt'
                                        ? 'Podes cobrir os custos de passagem e alojamento (1500 - 2000 USD)?'
                                        : 'Can you cover flight and hostel costs (1500 - 2000 USD)?'}
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { pt: 'Sim, estou pronto', en: 'Yes, I am ready' },
                                        { pt: 'Ainda estou a organizar', en: 'Still organizing' }
                                    ].map((opt) => (
                                        <button
                                            key={opt.pt}
                                            onClick={() => setFormData({ ...formData, financeiroPronto: opt.pt })}
                                            className={`py-3 rounded-xl border text-sm font-bold transition-all ${formData.financeiroPronto === opt.pt
                                                ? 'bg-red-600 border-red-600 text-white'
                                                : 'bg-white border-slate-200 text-slate-600 hover:border-red-200'
                                                }`}
                                        >
                                            {language === 'pt' ? opt.pt : opt.en}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button onClick={handlePrev} className="px-6 py-4 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                                    {language === 'pt' ? 'Voltar' : 'Back'}
                                </button>
                                <button
                                    onClick={handleNext}
                                    disabled={!formData.curso || !formData.financeiroPronto || !formData.nivelIngles}
                                    className="flex-grow py-4 bg-red-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 disabled:opacity-50 transition-all font-inter shadow-lg shadow-red-600/20"
                                >
                                    {language === 'pt' ? 'Ver Resultado' : 'See Result'} <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-8 animate-fade-in text-center py-4">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                                <CheckCircle2 size={40} />
                            </div>
                            <h4 className="text-3xl font-serif font-bold text-slate-900 leading-tight">
                                {language === 'pt' ? 'Perfil Compatível!' : 'Compatible Profile!'}
                            </h4>
                            <p className="text-slate-600 font-light leading-relaxed">
                                {language === 'pt'
                                    ? `Excelente notícia, ${formData.nome.split(' ')[0]}! Com base nos teus dados, tens um perfil ideal para a Chandigarh University.`
                                    : `Great news, ${formData.nome.split(' ')[0]}! Based on your data, you have an ideal profile for Chandigarh University.`}
                            </p>

                            <div className="bg-slate-50 p-8 rounded-[2rem] space-y-4 text-left border border-slate-100 shadow-inner">
                                <div className="flex items-center gap-4 text-slate-700">
                                    <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <GraduationCap size={18} />
                                    </div>
                                    <span className="text-sm font-medium">
                                        {language === 'pt' ? 'Bolsa elegível para:' : 'Scholarship eligible for:'} <span className="text-red-600 font-bold">{formData.curso}</span>
                                    </span>
                                </div>
                                {formData.nivelIngles === 'Básico' && (
                                    <div className="flex items-start gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-200">
                                        <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                            <BookOpen size={18} />
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-amber-700 block uppercase tracking-wider mb-1">
                                                {language === 'pt' ? 'Recomendação Académica' : 'Academic Recommendation'}
                                            </span>
                                            <span className="text-sm text-slate-700 leading-tight">
                                                {language === 'pt'
                                                    ? 'Devido ao teu nível de inglês, recomendamos o curso preparatório de 3/6 meses antes de iniciar a licenciatura.'
                                                    : 'Given your English level, we recommend a 3/6-month preparatory course before starting your bachelor degree.'}
                                            </span>
                                        </div>
                                    </div>
                                )}
                                <div className="flex items-center gap-4 text-slate-700">
                                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Globe size={18} />
                                    </div>
                                    <span className="text-sm font-medium">{t.hero.stats.ranking}</span>
                                </div>
                                <div className="flex items-center gap-4 text-slate-700">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <MessageCircle size={18} />
                                    </div>
                                    <span className="text-sm font-medium">
                                        {language === 'pt' ? 'Suporte prioritário via WhatsApp' : 'Priority support via WhatsApp'}
                                    </span>
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    onClick={handleSubmit}
                                    className="w-full py-5 bg-green-500 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-green-600 transition-all shadow-xl shadow-green-500/30 font-inter"
                                >
                                    {language === 'pt' ? 'Falar com Especialista Agora' : 'Talk to Expert Now'} <ArrowRight size={22} />
                                </button>
                                <p className="text-[10px] text-slate-400 mt-4 px-4">
                                    {language === 'pt'
                                        ? 'Ao clicares, os teus dados serão enviados para análise oficial.'
                                        : 'By clicking, your data will be sent for official analysis.'}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EligibilityModal;

import React from 'react';
import { X, CheckCircle2, ChevronRight, BookOpen, FileText, Building, Award, Star, ShieldCheck } from 'lucide-react';
import { CATEGORIZED_COURSES } from '../constants';

interface UniversityDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const UniversityDetailsModal: React.FC<UniversityDetailsModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-slate-950/90 backdrop-blur-md animate-fade-in"
                onClick={onClose}
            ></div>

            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl relative z-10 overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="bg-slate-900 p-8 md:p-12 text-white relative flex-shrink-0">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-3 hover:bg-white/10 rounded-full transition-all"
                    >
                        <X size={24} />
                    </button>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-500 text-xs font-bold uppercase tracking-widest mb-6">
                        <Award size={14} className="animate-pulse" /> Parceiro de Elite
                    </div>
                    <h3 className="text-4xl md:text-5xl font-serif font-bold mb-4">Chandigarh <span className="text-red-600">University</span></h3>
                    <p className="text-slate-400 text-lg font-light max-w-2xl">
                        A universidade n# 1 da India (QS 2026) e no Top 2% Mundial. Um campus vibrante com mais de 30.000 estudantes.
                    </p>
                </div>

                {/* Content Area */}
                <div className="p-8 md:p-12 overflow-y-auto flex-grow custom-scrollbar">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Left Column: Academics & Courses */}
                        <div className="lg:col-span-2 space-y-12">
                            <section>
                                <h4 className="text-2xl font-serif font-bold text-slate-900 mb-6 flex items-center gap-3">
                                    <BookOpen className="text-red-600" /> Oferta Academica
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {CATEGORIZED_COURSES.map((cat, i) => (
                                        <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-200 transition-all group">
                                            <h5 className="font-bold text-slate-900 mb-3 flex items-center justify-between">
                                                {cat.category}
                                                <ChevronRight size={16} className="text-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </h5>
                                            <ul className="space-y-2">
                                                {cat.courses.slice(0, 4).map((course, j) => (
                                                    <li key={j} className="text-xs text-slate-500 flex items-center gap-2">
                                                        <span className="w-1 h-1 rounded-full bg-red-600"></span>
                                                        {course}
                                                    </li>
                                                ))}
                                                {cat.courses.length > 4 && (
                                                    <li className="text-[10px] text-red-600 font-bold uppercase tracking-wider pt-2">
                                                        + {cat.courses.length - 4} Outros Cursos
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className="bg-red-50 p-8 rounded-[2rem] border border-red-100">
                                <h4 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-3">
                                    <Star className="text-red-600 fill-red-600" /> Por que a CU?
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex items-start gap-3">
                                        <ShieldCheck className="text-red-600 flex-shrink-0" size={20} />
                                        <div>
                                            <h6 className="font-bold text-red-900 text-sm">Acreditacao NAAC A+</h6>
                                            <p className="text-red-700/70 text-xs">O mais alto nivel de excelencia academica na India.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Award className="text-red-600 flex-shrink-0" size={20} />
                                        <div>
                                            <h6 className="font-bold text-red-900 text-sm">Colocacao Profissional</h6>
                                            <p className="text-red-700/70 text-xs">Parcerias com Google, Microsoft, IBM e Amazon.</p>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Right Column: Admission & Visa */}
                        <div className="space-y-8">
                            <div className="p-8 rounded-3xl bg-slate-900 text-white border border-white/10 shadow-xl">
                                <h4 className="text-xl font-bold mb-6 flex items-center gap-3">
                                    <FileText className="text-red-500" /> Documentacao
                                </h4>
                                <ul className="space-y-4">
                                    {[
                                        "Copia do Passaporte (Valid)",
                                        "Certificado da 10a e 12a classe",
                                        "Lista de Notas (Transcripts)",
                                        "Fotos Tipo Passe (Fundo Branco)",
                                        "Exame Medico (HIV/Geral)"
                                    ].map((doc, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-slate-400">
                                            <div className="w-5 h-5 rounded-full bg-red-600/20 text-red-500 flex items-center justify-center flex-shrink-0">
                                                <CheckCircle2 size={12} />
                                            </div>
                                            {doc}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-lg">
                                <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                    <Building className="text-red-600" /> Vida no Campus
                                </h4>
                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl bg-slate-50">
                                        <h6 className="font-bold text-slate-900 text-sm mb-1">Alojamento</h6>
                                        <p className="text-slate-500 text-xs leading-relaxed">Hostels modernos com opcoes AC e nao-AC, segurança 24h e refeicoes inclusas.</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-50">
                                        <h6 className="font-bold text-slate-900 text-sm mb-1">Culinaria Global</h6>
                                        <p className="text-slate-500 text-xs leading-relaxed">Refeitorios com comida Indiana, Continental e opcoes vegetarianas.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <div className="p-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center bg-slate-50/50 flex-shrink-0 gap-4">
                    <div className="text-slate-500 text-sm text-center md:text-left">
                        Inicie a sua jornada com a <strong>Zyph Academic Consulting</strong> e garanta suporte completo.
                    </div>
                    <a
                        href={`https://wa.me/258841234567?text=Gostaria%20de%20iniciar%20minha%20admissao%20na%20CU`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-10 py-5 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-xl shadow-red-600/30 w-full md:w-auto text-center"
                    >
                        Iniciar Admissao Agora
                    </a>
                </div>
            </div>
        </div>
    );
};

export default UniversityDetailsModal;

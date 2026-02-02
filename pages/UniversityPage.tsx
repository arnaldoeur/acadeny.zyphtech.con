import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, ChevronRight, BookOpen, FileText, Building, Award, Star, ShieldCheck, ArrowLeft, MessageCircle, Globe, MapPin, Clock, FlaskConical, Zap, Users, GraduationCap, HandHeart, Globe2, Shield } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { WHATSAPP_LINK } from '../constants';
import cuGate from '../assets/cu-gate.jpg';
import cuBuilding from '../assets/cu-building.png';
import studentCulture from '../assets/student-culture.jpg';
import cuLogo from '../assets/logo-main.png';
import heroBg2 from '../assets/hero-bg-2.jpg';

interface UniversityPageProps {
    onBack: () => void;
}

const UniversityPage: React.FC<UniversityPageProps> = ({ onBack }) => {
    const { language, t } = useLanguage();
    const [activeView, setActiveView] = useState(0);
    const [selectedCourse, setSelectedCourse] = useState<any>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleCourseClick = (course: any) => {
        const details = language === 'pt' ? {
            duration: "3-4 Anos",
            honors: "Opção de 4º Ano (Honors) para maior especialização.",
            nonHonors: "Conclusão em 3 anos para entrada rápida no mercado.",
            feeNote: "Propinas de semestre e alojamento (hostel) são pagos separadamente.",
            cta: "Inscriver-se neste Curso"
        } : {
            duration: "3-4 Years",
            honors: "4th Year (Honors) option for deeper specialization.",
            nonHonors: "Complete in 3 years for faster market entry.",
            feeNote: "Semester fees and hostel accommodation are paid separately.",
            cta: "Enroll in this Course"
        };
        setSelectedCourse({ ...course, ...details });
    };

    const handleCloseModal = () => {
        setSelectedCourse(null);
    };

    return (
        <div className="min-h-screen bg-slate-50 animate-fade-in">
            {/* Navigation Bar (Mini) */}
            <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-slate-900 font-bold hover:text-red-600 transition-colors group"
                    >
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        {language === 'pt' ? 'Voltar para o Início' : 'Back to Home'}
                    </button>
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Chandigarh University</span>
                        <a
                            href={WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-red-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
                        >
                            {language === 'pt' ? 'Candidata-te' : 'Apply Now'}
                        </a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0">
                    <img
                        src={cuBuilding}
                        alt="Chandigarh University Campus"
                        className="w-full h-full object-cover scale-110 animate-pulse-slow"
                    />
                    <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10"></div>
                </div>

                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 shadow-xl text-white text-xs font-bold uppercase tracking-widest mb-8 animate-slide-up">
                        <Star size={14} fill="currentColor" /> {t.university.tag}
                    </div>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
                        Chandigarh <span className="text-red-500">University</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-100 font-light max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '200ms' }}>
                        {t.university.description}
                    </p>
                </div>
            </section>

            {/* Quick Stats */}
            <section className="relative z-30 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { icon: Award, label: "NIRF Ranking", value: "Ranked #1 (Private)" },
                        { icon: Globe, label: "QS World Ranking", value: "Top 2% Worldwide" },
                        { icon: Users, label: "Student Body", value: "30,000+ Students" },
                        { icon: Zap, label: "Placements", value: "900+ Recruiters" }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:-translate-y-2 transition-all duration-500">
                            <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-4">
                                <stat.icon size={24} />
                            </div>
                            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                            <div className="text-xl font-bold text-slate-900">{stat.value}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Legacy & Scale Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-white rounded-[4rem] my-12 border border-slate-100 shadow-sm">
                <div className="text-center mb-16">
                    <span className="text-red-500 font-bold tracking-widest uppercase text-sm mb-4 block">
                        {language === 'pt' ? 'Um Legado de Excelência' : 'An Illustrious Legacy'}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
                        {language === 'pt' ? 'Escala e Impacto Global' : 'Scale and Global Impact'}
                    </h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {t.university.legacy.map((stat: any, i: number) => {
                        const IconComponent = {
                            BookOpen,
                            Users,
                            GraduationCap,
                            Globe2,
                            HandHeart
                        }[stat.icon as keyof typeof IconComponent] || Star;

                        return (
                            <div key={i} className="text-center group p-6 rounded-3xl hover:bg-slate-50 transition-all duration-500">
                                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-6 mx-auto group-hover:bg-red-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                    <IconComponent size={24} />
                                </div>
                                <div className="text-4xl md:text-5xl font-serif font-bold text-red-600 mb-2 group-hover:scale-110 transition-transform duration-500">
                                    {stat.value}
                                </div>
                                <div className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight">
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* 2-Column Grid: Rankings & Programs + Sidebar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Left: Rankings & Programs */}
                    <div className="lg:col-span-2 space-y-24">
                        {/* Elite Rankings */}
                        <section>
                            <div className="flex items-center gap-4 mb-12">
                                <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-white">
                                    <Star size={24} fill="currentColor" />
                                </div>
                                <div className="text-left">
                                    <h2 className="text-3xl font-serif font-bold text-slate-900">
                                        {language === 'pt' ? 'Rankings Globais de Elite' : 'Elite Global Rankings'}
                                    </h2>
                                    <p className="text-slate-500">{language === 'pt' ? 'Reconhecimento internacional nas maiores métricas' : 'International recognition across major benchmarks'}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {t.university.detailedRankings.map((rk: any, i: number) => (
                                    <div key={i} className="bg-red-600 p-8 rounded-[2rem] text-white flex flex-col justify-between border border-white/5 hover:border-white/30 transition-all group shadow-2xl shadow-red-600/20">
                                        <div>
                                            <div className="text-xs font-bold text-red-100 uppercase tracking-widest mb-2">{rk.title}</div>
                                            <div className="text-4xl font-serif font-bold text-white mb-4 group-hover:translate-x-2 transition-transform">{rk.rank}</div>
                                        </div>
                                        <p className="text-red-50 text-sm font-light">{rk.detail}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Popular Programs */}
                        <section>
                            <div className="flex items-center gap-4 mb-12">
                                <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
                                    <BookOpen size={24} />
                                </div>
                                <div className="text-left">
                                    <h2 className="text-3xl font-serif font-bold text-slate-900">{t.university.programsTitle}</h2>
                                    <p className="text-slate-500">{language === 'pt' ? 'Explore mais de 150 cursos de elite' : 'Explore over 150 elite courses'}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {t.university.popularPrograms.map((program: any, i: number) => (
                                    <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 hover:border-red-200 shadow-sm hover:shadow-2xl transition-all duration-500 group">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                                                <GraduationCap size={28} />
                                            </div>
                                            <span className="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-bold uppercase tracking-widest rounded-full border border-amber-100">
                                                {language === 'pt' ? 'Alta Empregabilidade' : 'High Employability'}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-4">{program.title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed mb-6 font-light">
                                            {program.description}
                                        </p>
                                        <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                                {language === 'pt' ? '3-4 Anos' : '3-4 Years'}
                                            </span>
                                            <button
                                                onClick={() => handleCourseClick(program)}
                                                className="text-red-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                                            >
                                                {language === 'pt' ? 'Ver Mais' : 'Learn More'} <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right: Sidebar Checklist & Life */}
                    <div className="space-y-12">
                        {/* Documentation Checklist */}
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
                            <div className="flex items-center gap-3 mb-8">
                                <FileText className="text-red-600" />
                                <h3 className="text-xl font-bold text-slate-900">
                                    {language === 'pt' ? 'Documentos' : 'Documents'}
                                </h3>
                            </div>
                            <ul className="space-y-4">
                                {t.documentation.list.map((doc: string, i: number) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                                        <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <CheckCircle2 size={12} />
                                        </div>
                                        <span className="leading-tight">{doc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Red CTA Card */}
                        <div className="bg-gradient-to-br from-red-600 to-red-800 p-10 rounded-[2.5rem] text-white shadow-2xl shadow-red-600/30">
                            <h3 className="text-2xl font-serif font-bold mb-4">
                                {language === 'pt' ? 'Pronto para Começar?' : 'Ready to Start?'}
                            </h3>
                            <button className="w-full bg-white text-red-600 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-colors shadow-lg">
                                {language === 'pt' ? 'Candidata-te Agora' : 'Apply Now'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>


            {/* Full Width Sections */}
            <div className="mt-32 space-y-32">
                {/* Research Section - Centered Full Width */}
                <section className="bg-red-600 p-12 md:p-20 rounded-[4rem] text-white relative overflow-hidden shadow-2xl shadow-red-600/20">
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="relative z-10 text-center max-w-5xl mx-auto">
                        <span className="text-red-200 font-bold tracking-widest uppercase text-sm mb-4 block">
                            {language === 'pt' ? 'Inovação Sem Limites' : 'Boundless Innovation'}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16 flex items-center justify-center gap-4">
                            <Zap className="text-white fill-white" /> {language === 'pt' ? 'Investigação Pioneira' : 'Pioneering Research'}
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                            {t.university.research.map((res: any, i: number) => {
                                const IconComponent = {
                                    FileText,
                                    ShieldCheck,
                                    FlaskConical,
                                    Award
                                }[res.icon as keyof typeof IconComponent] || Zap;

                                return (
                                    <div key={i} className="p-8 rounded-[2.5rem] bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2 duration-300 group">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-white group-hover:text-red-600 transition-all">
                                            <IconComponent size={24} />
                                        </div>
                                        <div className="text-4xl font-bold text-white mb-2">{res.value}</div>
                                        <div className="text-[10px] font-bold text-red-100 uppercase tracking-widest leading-tight">
                                            {res.label}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="p-8 bg-white/10 backdrop-blur-md rounded-[3rem] border border-white/20 flex flex-col md:flex-row items-center gap-8 text-left max-w-4xl mx-auto">
                            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-red-600 shrink-0 shadow-xl">
                                <Award size={40} />
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-bold text-white text-xl uppercase tracking-wider">Acreditação ABET (USA)</h4>
                                <p className="text-red-50 font-light leading-relaxed">
                                    {language === 'pt'
                                        ? 'Reconhecimento global de elite para programas de Engenharia e Informática, garantindo padrões internacionais de qualidade e validade em todo o mundo.'
                                        : 'Elite global recognition for Engineering and Computer Science programs, ensuring international quality standards and worldwide validity.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why CU Section */}
                <section className="bg-slate-900 rounded-[3rem] p-12 md:p-16 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 opacity-10 blur-[100px] -mr-48 -mt-48"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-serif font-bold mb-12 flex items-center gap-4">
                            <ShieldCheck className="text-red-500" /> {language === 'pt' ? 'Excelência Reconhecida' : 'Recognized Excellence'}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-4">
                                <div className="text-red-500 font-bold text-5xl mb-2">NAAC A+</div>
                                <h4 className="text-xl font-bold">Acreditação de Nível Superior</h4>
                                <p className="text-slate-400 font-light leading-relaxed">
                                    {language === 'pt'
                                        ? 'O mais alto grau de excelência acadêmica na Índia, garantindo que o seu diploma seja reconhecido globalmente.'
                                        : 'The highest level of academic excellence in India, ensuring your degree is recognized globally.'}
                                </p>
                            </div>
                            <div className="space-y-4">
                                <div className="text-amber-500 font-bold text-5xl mb-2">90%</div>
                                <h4 className="text-xl font-bold">Taxa de Colocação</h4>
                                <p className="text-slate-400 font-light leading-relaxed">
                                    {language === 'pt'
                                        ? 'Estudantes da CU são recrutados por gigantes como Google, Microsoft, Amazon e centenas de outras multinacionais.'
                                        : 'CU students are recruited by giants like Google, Microsoft, Amazon, and hundreds of other multinationals.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Virtual Tour Section - Centered */}
                <section className="space-y-12 col-span-1 lg:col-span-3 text-center max-w-7xl mx-auto w-full py-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">{t.campusTour.title}</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg">{t.campusTour.description}</p>
                    </div>

                    <div className="flex justify-center">
                        <div className="inline-flex gap-2 bg-slate-100 p-2 rounded-2xl overflow-x-auto no-scrollbar max-w-full shadow-inner">
                            {t.campusTour.views.map((view: any, idx: number) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveView(idx)}
                                    className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${activeView === idx
                                        ? 'bg-red-600 text-white shadow-lg'
                                        : 'text-slate-500 hover:text-slate-900'
                                        }`}
                                >
                                    {view.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="relative aspect-video md:h-[600px] w-full rounded-[3rem] overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border-[12px] border-white bg-slate-200 group group-hover:border-red-50 transition-colors duration-500">
                        <iframe
                            src={t.campusTour.views[activeView].url}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full h-full"
                        ></iframe>
                        <div className="absolute top-8 left-8 pointer-events-none">
                            <div className="bg-slate-900/90 backdrop-blur-md text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-3 border border-white/20">
                                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                                {language === 'pt' ? 'Vista em Tempo Real' : 'Real-Time View'}
                            </div>
                        </div>
                    </div>
                </section>

            </div>

            {/* Discovery Gallery */}
            <div className="lg:col-span-3 py-24 border-t border-slate-100">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
                        {language === 'pt' ? 'Descobre o Campus' : 'Discover the Campus'}
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto">
                        {language === 'pt'
                            ? 'Uma infraestrutura de classe mundial desenhada para o teu sucesso.'
                            : 'A world-class infrastructure designed for your success.'}
                    </p>
                </div>
                <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible pb-8 md:pb-0 px-4 md:px-0 snap-x snap-mandatory">
                    {[
                        { img: cuGate, title: language === 'pt' ? 'Entrada Monumental' : 'Monumental Entrance' },
                        { img: studentCulture, title: language === 'pt' ? 'Cultura Vibrante' : 'Vibrant Culture' },
                        { img: heroBg2, title: language === 'pt' ? 'Facilidades Modernas' : 'Modern Facilities' }
                    ].map((item, i) => (
                        <div key={i} className="min-w-[85vw] md:min-w-0 snap-center group relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl">
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                                <span className="text-white font-bold tracking-widest uppercase text-sm">{item.title}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Course Details Modal */}
            {selectedCourse && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white w-full max-w-5xl rounded-[3rem] overflow-hidden shadow-2xl relative animate-scale-in flex flex-col max-h-[90vh]">
                        <button
                            onClick={handleCloseModal}
                            className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-slate-900 hover:bg-red-600 hover:text-white transition-all z-50 shadow-lg"
                        >
                            <X size={24} />
                        </button>

                        <div className="h-48 bg-red-600 relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20">
                                <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
                                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
                            </div>
                            <div className="relative z-10 h-full flex flex-col justify-end p-10">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-widest mb-4 w-fit">
                                    <GraduationCap size={12} /> {selectedCourse.duration}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
                                    {selectedCourse.title}
                                </h3>
                            </div>
                        </div>

                        <div className="p-10 space-y-8 overflow-y-auto">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                                        <Award className="text-red-600" size={20} /> {language === 'pt' ? 'Estrutura Académica' : 'Academic Structure'}
                                    </h4>
                                    <div className="space-y-3">
                                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Honors Degree</div>
                                            <p className="text-slate-600 text-sm font-light leading-relaxed">{selectedCourse.honors}</p>
                                        </div>
                                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Fast Track</div>
                                            <p className="text-slate-600 text-sm font-light leading-relaxed">{selectedCourse.nonHonors}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                                        <Building className="text-red-600" size={20} /> {language === 'pt' ? 'Notas Financeiras' : 'Financial Notes'}
                                    </h4>
                                    <div className="p-6 bg-amber-50 rounded-[2rem] border border-amber-100">
                                        <p className="text-amber-800 text-sm leading-relaxed font-medium mb-4">
                                            {selectedCourse.feeNote}
                                        </p>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-xs text-amber-600 font-bold uppercase tracking-wider">
                                                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div> Hostel ≠ Tuition
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-amber-600 font-bold uppercase tracking-wider">
                                                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div> Semester Billing
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-slate-100 flex flex-col gap-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <a
                                        href={`${WHATSAPP_LINK}&text=${language === 'pt' ? `Ola Zyph! Gostaria de consultar os preços para o curso de ${selectedCourse.title}.` : `Hello Zyph! I would like to check prices for ${selectedCourse.title}.`}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="py-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm hover:shadow-md"
                                    >
                                        {language === 'pt' ? 'Consultar Preços' : 'Check Prices'}
                                    </a>
                                    <a
                                        href={`${WHATSAPP_LINK}&text=${language === 'pt' ? `Ola Zyph! Quero solicitar uma Carta de Oferta para ${selectedCourse.title}.` : `Hello Zyph! I want to request an Offer Letter for ${selectedCourse.title}.`}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="py-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm hover:shadow-md"
                                    >
                                        {language === 'pt' ? 'Solicitar C. Oferta' : 'Request Offer Letter'}
                                    </a>
                                </div>
                                <a
                                    href={WHATSAPP_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-red-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-red-700 transition-all shadow-xl shadow-red-600/20"
                                >
                                    <MessageCircle size={20} /> {selectedCourse.cta}
                                </a>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] text-center">
                                    {language === 'pt' ? 'Consultoria Oficial Zyph™' : 'Official Zyph™ Consulting'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UniversityPage;

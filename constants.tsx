import {
  GraduationCap,
  Globe2,
  Users,
  HandHeart,
  FileCheck,
  Plane,
  Building2,
  BookOpen,
  FileText,
  Star,
  Award,
  Globe,
  MapPin,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { NavItem, Feature, Service, Step, Testimonial } from './types';

import student1 from './assets/student-1.jpg';
import student2 from './assets/student-2.jpg';
import student3 from './assets/student-3.jpg';
import studentCulture from './assets/student-culture.jpg';

export const COMPANY_NAME = "Zyph Academic Consulting";
export const WHATSAPP_NUMBER = "258841234567";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Ola%20Zyph!%20Gostaria%20de%20saber%20mais%20sobre%20as%20bolsas%20parara%202026/2027.`;

export const CATEGORIZED_COURSES = [
  {
    category: "Engenharia (4 Anos)",
    enCategory: "Engineering (4 Years)",
    courses: [
      "Computer Science & Engineering (CSE)",
      "Aerospace Engineering",
      "Civil Engineering",
      "Electrical Engineering",
      "Electronics & Communication (ECE)",
      "Mechanical Engineering",
      "Mechatronics Engineering",
      "Biotechnology Engineering",
      "Food Technology Engineering"
    ]
  },
  {
    category: "Gestão e Comércio",
    enCategory: "Management & Commerce",
    courses: [
      "BBA (Marketing/HR/Finance)",
      "Business Analytics",
      "Digital Marketing",
      "B.Com (Hons)",
      "MBA (Várias Especializações)",
      "Master of Commerce (Hons)"
    ]
  },
  {
    category: "Computação e TI",
    enCategory: "Computing & IT",
    courses: [
      "BCA (Data Science/Cloud Computing)",
      "BCA (Cyber Security)",
      "B.Sc Computer Science",
      "MCA (AI & Machine Learning)"
    ]
  },
  {
    category: "Ciências da Saúde",
    enCategory: "Applied Health Sciences",
    courses: [
      "Bachelor of Physiotherapy",
      "B.Sc Medical Lab Technology (MLT)",
      "Bachelor of Optometry",
      "B.Sc Nutrition & Dietetics",
      "Pharmacy (B.Pharm)"
    ]
  },
  {
    category: "Língua Inglesa",
    enCategory: "English Language",
    courses: [
      "Programa de Inglês (3 Meses)",
      "Programa de Inglês (6 Meses)",
      "Academic English"
    ]
  }
];

export const CONTENT = {
  pt: {
    hero: {
      tag: "Janeiro e Junho 2026/2027",
      title: "O Teu Caminho Directo para a Índia",
      description: "Estuda na Chandigarh University, a universidade privada nº 1 da Índia e no Top 2% Mundial. Oferecemos suporte completo e bolsas exclusivas de até 50%.",
      cta: "Consultar Bolsas",
      secondaryCta: "Ver Campus",
      stats: {
        naac: "NAAC Grade",
        ranking: "Universidades Mundiais",
        scholarship: "Bolsas Exclusivas"
      },
      badge: {
        title: "Próximo Intake",
        date: "Junho 2026",
        text: "As candidaturas para 2026/2027 já estão abertas."
      }
    },
    about: {
      tag: "Sobre Nós",
      title: "A Tua Ponte de Confiança para a Educação Internacional",
      description: "A Zyph Academic Consulting dedica-se a capacitar estudantes africanos, especialmente moçambicanos, a acederem a uma educação de classe mundial na Índia.",
      statsBadge: "Estudantes Enviados",
      features: [
        { title: "Parceria Oficial", description: "Colaboração direta com a CU garante segurança." },
        { title: "Bolsas de até 50%", description: "Educação global acessível." },
        { title: "Equipa na Índia e MZ", description: "Suporte total de moçambicanos." },
        { title: "Suporte End-to-End", description: "Do visto ao aeroporto na Índia." }
      ]
    },
    university: {
      tag: "Parceiro Oficial Exclusivo",
      title: "Chandigarh University",
      description: "Vive uma experiência educativa de classe mundial na universidade privada nº 1 da Índia. Um centro de inovação e excelência académica reconhecido globalmente.",
      learnMore: "Saber Mais Sobre a CU",
      highlights: [
        "Acreditada com nota A+ pelo NAAC (Índia)",
        "Nº 1 entre as Universidades Privadas na Índia (QS 2026)",
        "Top 110 na Ásia (QS Asia Rankings 2026)",
        "Acreditação ABET para Engenharia e CSE",
        "Estudantes de mais de 50 Países"
      ],
      legacy: [
        { label: "Programas", value: "154", icon: "BookOpen" },
        { label: "Mentores da Indústria", value: "980", icon: "Users" },
        { label: "Corpo Docente Doutorado", value: "1350", icon: "GraduationCap" },
        { label: "Docentes Internacionais", value: "300", icon: "Globe2" },
        { label: "Alumni Globais", value: "100.000+", icon: "HandHeart" }
      ],
      detailedRankings: [
        { title: "QS World 2026", rank: "#575", detail: "Top 2% no Mundo" },
        { title: "QS Asia 2026", rank: "#109", detail: "Nº 1 Privada na Índia" },
        { title: "NIRF 2025", rank: "19º", detail: "Melhores Universidades" },
        { title: "NIRF Eng 2025", rank: "31º", detail: "Excelência em Engenharia" }
      ],
      research: [
        { label: "Publicações", value: "21.000+", icon: "FileText" },
        { label: "Patentes", value: "5.300+", icon: "ShieldCheck" },
        { label: "Grupos de Pesquisa", value: "200+", icon: "FlaskConical" },
        { label: "Centros de Excelência", value: "15+", icon: "Award" }
      ],
      globalOpportunities: [
        { title: "Intercâmbio de Entrada", label: "Inbound Exchange" },
        { title: "Parceiros Globais", label: "Global Partners" },
        { title: "Semestre de Intercâmbio", label: "Semester Exchange" },
        { title: "Histórias de Sucesso", label: "Success Stories" },
        { title: "Estudar na Índia", label: "Study in India" },
        { title: "Transferência Internacional", label: "Transfer Programs" },
        { title: "Semestre no Exterior", label: "Semester Abroad" },
        { title: "Cursos de Elite", label: "Flagship Programs" }
      ],
      programsTitle: "Cursos Mais Populares:",
      popularPrograms: [
        { title: "Engenharia Informática (CSE)", description: "Lidera a revolução digital com inteligência artificial, cloud computing e cibersegurança." },
        { title: "Gestão de Empresas (BBA/MBA)", description: "Desenvolve competências de liderança global e gestão estratégica para o mercado moderno." },
        { title: "Ciências da Saúde", description: "Inova na área da saúde com tecnologia de ponta em fisioterapia e nutrição." },
        { title: "Biotecnologia", description: "Explora as fronteiras da ciência da vida e inovação farmacêutica no mercado indiano." }
      ],
      programs: [
        "Engenharia Informática (CSE)",
        "Gestão de Empresas (BBA/MBA)",
        "Ciências da Saúde Aplicadas",
        "Engenharia Civil e Mecânica",
        "Biotecnologia e Farmácia"
      ],
      rankingsBadgeTitle: "QS World Rankings 2026",
      rankingsBadgeText: "Classificada como a universidade privada nº 1 na Índia pelo terceiro ano consecutivo.",
      techTitle: "Tecnologia e Inovação",
      techDescription: "A Chandigarh University possui mais de 30 centros de excelência em colaboração com gigantes da indústria como Google, Microsoft e IBM, garantindo que você aprenda com as tecnologias mais atuais.",
      patents: "Patentes Registadas",
      agreements: "Acordos Internacionais"
    },
    services: {
      title: "Nossos Serviços",
      list: [
        { title: "Orientação Académica", description: "Escolha o curso certo para o seu futuro." },
        { title: "Admissão Universitária", description: "Processo simplificado e bolsa garantida." },
        { title: "Assistência de Visto", description: "Suporte especializado para alta taxa de sucesso." },
        { title: "Viagem e Chegada", description: "Pick-up no aeroporto e integração." },
        { title: "Suporte Contínuo", description: "Estamos consigo durante toda a jornada." },
        { title: "Alojamento", description: "Reserva de hostel e integração cultural." }
      ]
    },
    process: {
      title: "Processo de Admissão",
      description: "Um caminho simplificado e seguro para a tua carreira internacional.",
      steps: [
        { title: "Avaliação", description: "Analisamos o seu percurso académico." },
        { title: "Seleção", description: "Escolha entre mais de 200 cursos." },
        { title: "Bolsa", description: "Garantimos a sua carta e bolsa de 50%." },
        { title: "Visto", description: "Orientação total no pedido de visto." },
        { title: "Embarque", description: "Voe para a Índia com suporte local." }
      ]
    },
    testimonials: {
      title: "Sucesso dos Nossos Estudantes",
      description: "Mais de 100 estudantes moçambicanos já realizam os seus sonhos.",
      list: [
        {
          name: "Edson",
          role: "Estudante de Engenharia",
          content: "A Zyph tornou o meu sonho de estudar no estrangeiro uma realidade. A equipa na Índia ajudou-me imenso.",
          image: student1
        },
        {
          name: "Jessica T.",
          role: "Estudante de BBA",
          content: "A transparência da Zyph deu tranquilidade aos meus pais. Recomendo vivamente!",
          image: student2
        },
        {
          name: "Paulo S.",
          role: "Estudante de Engenharia",
          content: "A bolsa de 50% foi crucial para a minha família. Estou agora no meu segundo ano na CU.",
          image: student3
        },
        {
          name: "Maria A.",
          role: "Estudante de TI",
          content: "O apoio na chegada à Índia foi impecável. Senti-me segura e bem-vinda desde o primeiro dia.",
          image: studentCulture
        }
      ]
    },
    cta: {
      title: "Pronto para Iniciar a tua Jornada Académica?",
      description: "Junta-te aos centenas de estudantes que já transformaram o seu futuro na Índia."
    },
    documentation: {
      title: "Documentos Necessários",
      list: [
        "Cópia do Passaporte (Válido)",
        "Certificado da 10ª e 12ª classe",
        "Lista de Notas (Transcripts)",
        "Fotos Tipo Passe (Fundo Branco)",
        "Certificado de Febre Amarela"
      ]
    },
    campusTour: {
      title: "Tour Virtual 360°",
      description: "Explora o nosso campus de classe mundial em 3D antes mesmo de viajares.",
      views: [
        { title: "Vista 1", url: "https://www.google.com/maps/embed?pb=!4v1770033190570!6m8!1m7!1s94H0bzrRFU63hTwtSJ6vfQ!2m2!1d30.77216670963935!2d76.57988115015232!3f228.82437!4f0!5f0.7820865974627469" },
        { title: "Vista 2", url: "https://www.google.com/maps/embed?pb=!4v1770033246570!6m8!1m7!1sCAoSLEFGMVFpcE41V3NfRFdROXZfZDlIbXpMTjNCSHNoLXY0OGw0T3pqd1FucFZO!2m2!1d30.76912336243042!2d76.57537337047188!3f171.1334067197802!4f17.270112601104614!5f0.7820865974627469" },
        { title: "Vista 3", url: "https://www.google.com/maps/embed?pb=!4v1770033263660!6m8!1m7!1sCAoSLEFGMVFpcE5PVEpqSGhWY3FCWW1zVV9QdDNTa0tvT0xmYVlCMzJsR0JRTHJU!2m2!1d30.76912718360271!2d76.57537077910536!3f7.204077650011289!4f6.487647288259396!5f0.7820865974627469" },
        { title: "Vista 4", url: "https://www.google.com/maps/embed?pb=!4v1770033314706!6m8!1m7!1sCAoSLEFGMVFpcFBkMzdBZ2gxQXlMQnBRMHJNdGtjbzV1X0MxVmwyMVNFQ0FNdVRq!2m2!1d30.76920344766796!2d76.57539756833239!3f180.32403333828182!4f3.4261504315544897!5f0.7820865974627469" },
        { title: "Vista 5", url: "https://www.google.com/maps/embed?pb=!4v1770033366291!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRE12NGIzcndF!2m2!1d30.76893809688798!2d76.5753707897045!3f213.4942017197722!4f13.373749360750395!5f1.7714109178313246" }
      ]
    }
  },
  en: {
    hero: {
      tag: "January & June 2026/2027",
      title: "Your Direct Path to India",
      description: "Study at Chandigarh University, India's #1 Private University and Top 2% Worldwide. Exclusive support and up to 50% scholarships.",
      cta: "Check Scholarships",
      secondaryCta: "See Campus",
      stats: {
        naac: "NAAC Grade",
        ranking: "World Ranking",
        scholarship: "Exclusive Scholarships"
      },
      badge: {
        title: "Next Intake",
        date: "June 2026",
        text: "Applications for 2026/2027 are now open."
      }
    },
    about: {
      tag: "About Us",
      title: "Your Trusted Bridge to International Education",
      description: "Zyph Academic Consulting empowers African students, focusing on Mozambicans, to access world-class education in India.",
      statsBadge: "Students Sent",
      features: [
        { title: "Official Partnership", description: "Direct collaboration with CU for safety." },
        { title: "Up to 50% Scholarships", description: "Access affordable global education." },
        { title: "Team in India & MZ", description: "Total support from Mozambicans." },
        { title: "End-to-End Support", description: "From Visa to pickup in India." }
      ]
    },
    university: {
      tag: "Official Exclusive Partner",
      title: "Chandigarh University",
      description: "Experience world-class education at India's #1 Private University. A global hub for innovation and excellence recognized worldwide.",
      learnMore: "Learn More About CU",
      highlights: [
        "Accredited with A+ Grade by NAAC (India)",
        "Ranked #1 among Private Universities in India (QS 2026)",
        "Top 110 in Asia (QS Asia Rankings 2026)",
        "ABET Accreditation for Engineering & CSE",
        "Students from over 50 Countries"
      ],
      legacy: [
        { label: "Programs", value: "154", icon: "BookOpen" },
        { label: "Industry Stalwarts", value: "980", icon: "Users" },
        { label: "Doctoral Faculty", value: "1350", icon: "GraduationCap" },
        { label: "International Faculty", value: "300", icon: "Globe2" },
        { label: "Global Alumni", value: "100,000+", icon: "HandHeart" }
      ],
      detailedRankings: [
        { title: "QS World 2026", rank: "#575", detail: "Top 2% Worldwide" },
        { title: "QS Asia 2026", rank: "#109", detail: "India's #1 Private Uni" },
        { title: "NIRF 2025", rank: "19th", detail: "Best Universities in India" },
        { title: "NIRF Eng 2025", rank: "31st", detail: "Engineering Excellence" }
      ],
      research: [
        { label: "Publications", value: "21,000+", icon: "FileText" },
        { label: "Patents", value: "5,300+", icon: "ShieldCheck" },
        { label: "Research Groups", value: "200+", icon: "FlaskConical" },
        { label: "Centers of Excellence", value: "15+", icon: "Award" }
      ],
      globalOpportunities: [
        { title: "Inbound Exchange", label: "Global Exposure" },
        { title: "Global Partners", label: "Global Partners" },
        { title: "Semester Exchange", label: "Expand Horizons" },
        { title: "Success Stories", label: "Student Stories" },
        { title: "Study in India", label: "International Admissions" },
        { title: "Transfer Programs", label: "International Transfer" },
        { title: "Semester Abroad", label: "Study Globally" },
        { title: "Flagship Programs", label: "Elite Coursework" }
      ],
      programsTitle: "Most Popular Courses:",
      popularPrograms: [
        { title: "Computer Science Engineering (CSE)", description: "Lead the digital revolution with AI, cloud computing, and advanced cybersecurity." },
        { title: "Business Management (BBA/MBA)", description: "Develop global leadership skills and strategic management for the modern market." },
        { title: "Applied Health Sciences", description: "Innovate health care with state-of-the-art technology in physiotherapy and nutrition." },
        { title: "Biotechnology", description: "Explore the frontiers of life science and pharmaceutical innovation in the Indian market." }
      ],
      programs: [
        "Computer Science Engineering (CSE)",
        "Business Management (BBA/MBA)",
        "Applied Health Sciences",
        "Civil & Mechanical Engineering",
        "Biotechnology & Pharmacy"
      ],
      rankingsBadgeTitle: "QS World Rankings 2026",
      rankingsBadgeText: "Ranked as India's #1 private university for the third consecutive year.",
      techTitle: "Technology & Innovation",
      techDescription: "Chandigarh University hosts over 30 excellence centers in collaboration with industry giants like Google, Microsoft, and IBM.",
      patents: "Registered Patents",
      agreements: "Global Agreements"
    },
    services: {
      title: "Our Services",
      list: [
        { title: "Academic Guidance", description: "Choose the right course for your future." },
        { title: "University Admission", description: "Simplified process with guaranteed scholarship." },
        { title: "Visa Assistance", description: "Expert support for high success rates." },
        { title: "Travel & Arrival", description: "Airport pickup and integration support." },
        { title: "Ongoing Support", description: "We stay with you throughout your journey." },
        { title: "Accommodation", description: "Hostel booking and cultural integration." }
      ]
    },
    process: {
      title: "Admission Process",
      description: "A simplified and secure path to your international career.",
      steps: [
        { title: "Assessment", description: "We analyze your academic background." },
        { title: "Selection", description: "Choose from 200+ available courses." },
        { title: "Scholarship", description: "We secure your admission and 50% scholarship." },
        { title: "Visa", description: "Total guidance through the student visa process." },
        { title: "Departure", description: "Fly to India with local team support." }
      ]
    },
    testimonials: {
      title: "Student Success Stories",
      description: "Over 100 Mozambican students are already living their dreams.",
      list: [
        {
          name: "Edson",
          role: "Engineering Student",
          content: "Zyph made my dream of studying abroad a reality. The team in India helped me immensely.",
          image: student1
        },
        {
          name: "Jessica T.",
          role: "BBA Student",
          content: "The transparency of Zyph gave my parents peace of mind. Highly recommend!",
          image: student2
        },
        {
          name: "Paulo S.",
          role: "Engineering Student",
          content: "The 50% scholarship was crucial for my family. Now in my second year at CU.",
          image: student3
        },
        {
          name: "Maria A.",
          role: "IT Student",
          content: "Arrival support in India was flawless. I felt safe and welcome from day one.",
          image: studentCulture
        }
      ]
    },
    cta: {
      title: "Ready to Start Your Academic Journey?",
      description: "Join hundreds of students who have already transformed their futures in India."
    },
    documentation: {
      title: "Required Documents",
      list: [
        "Copy of Passport (Valid)",
        "10th & 12th Certificates",
        "Grade Transcripts",
        "Passport Photos (White Background)",
        "Yellow Fever Certificate"
      ]
    },
    campusTour: {
      title: "360° Virtual Tour",
      description: "Explore our world-class campus in 3D before you even travel.",
      views: [
        { title: "View 1", url: "https://www.google.com/maps/embed?pb=!4v1770033190570!6m8!1m7!1s94H0bzrRFU63hTwtSJ6vfQ!2m2!1d30.77216670963935!2d76.57988115015232!3f228.82437!4f0!5f0.7820865974627469" },
        { title: "View 2", url: "https://www.google.com/maps/embed?pb=!4v1770033246570!6m8!1m7!1sCAoSLEFGMVFpcE41V3NfRFdROXZfZDlIbXpMTjNCSHHeLXY0OGw0T3pqd1FucFZO!2m2!1d30.76912336243042!2d76.57537337047188!3f171.1334067197802!4f17.270112601104614!5f0.7820865974627469" },
        { title: "View 3", url: "https://www.google.com/maps/embed?pb=!4v1770033263660!6m8!1m7!1sCAoSLEFGMVFpcE5PVEpqSGhWY3FCWW1zVV9QdDNTa0tvT0xmYVlCMzJsR0JRTHJU!2m2!1d30.76912718360271!2d76.57537077910536!3f7.204077650011289!4f6.487647288259396!5f0.7820865974627469" },
        { title: "View 4", url: "https://www.google.com/maps/embed?pb=!4v1770033314706!6m8!1m7!1sCAoSLEFGMVFpcFBkMzdBZ2gxQXlMQnBRMHJNdGtjbzV1X0MxVmwyMVNFQ0FNdVRq!2m2!1d30.76920344766796!2d76.57539756833239!3f180.32403333828182!4f3.4261504315544897!5f0.7820865974627469" },
        { title: "View 5", url: "https://www.google.com/maps/embed?pb=!4v1770033366291!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRE12NGIzcndF!2m2!1d30.76893809688798!2d76.5753707897045!3f213.4942017197722!4f13.373749360750395!5f1.7714109178313246" }
      ]
    }
  }
};



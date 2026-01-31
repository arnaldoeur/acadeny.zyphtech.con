import { 
  GraduationCap, 
  Globe2, 
  Users, 
  HandHeart, 
  CheckCircle2, 
  FileCheck, 
  Plane, 
  Building2, 
  BookOpen,
  FileText
} from 'lucide-react';
import { NavItem, Feature, Service, Step, Testimonial } from './types';

export const COMPANY_NAME = "Zyph Academic Consulting";
export const WHATSAPP_NUMBER = "258841234567"; // Placeholder Mozambique number
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=I%20am%20interested%20in%20studying%20in%20India`;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Partner', href: '#university' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
];

export const FEATURES: Feature[] = [
  {
    title: "Official Partnership",
    description: "Direct collaboration with Chandigarh University ensures a secure and legitimate admission process.",
    icon: Building2
  },
  {
    title: "Up to 50% Scholarships",
    description: "Exclusive access to partial scholarships to make your global education affordable.",
    icon: GraduationCap
  },
  {
    title: "African Team in India",
    description: "Guided by people who have walked your path. We are based in India and understand your needs.",
    icon: Users
  },
  {
    title: "End-to-End Support",
    description: "From the first consultation to picking you up at the airport in India, we are with you.",
    icon: HandHeart
  },
  {
    title: "Transparent Process",
    description: "No hidden fees, no false promises. Integrity is at the core of our operations.",
    icon: CheckCircle2
  }
];

export const SERVICES: Service[] = [
  {
    title: "Academic Orientation",
    description: "Personalized guidance to choose the right course and career path for your future.",
    icon: BookOpen
  },
  {
    title: "University Admission",
    description: "Streamlined application process to secure your seat and scholarship at Chandigarh University.",
    icon: FileCheck
  },
  {
    title: "Visa Assistance",
    description: "Expert support with visa documentation to ensure a high success rate.",
    icon: FileText
  },
  {
    title: "Travel & Arrival",
    description: "Pre-departure briefings and airport pickup coordination upon your arrival in India.",
    icon: Plane
  },
  {
    title: "Continuous Support",
    description: "We don't just send you there; we support you throughout your academic journey.",
    icon: Globe2
  }
];

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Profile Evaluation",
    description: "We analyze your academic background to find the best programs for you."
  },
  {
    number: "02",
    title: "Course Selection",
    description: "Choose from Engineering, Business, IT, or Health Sciences programs."
  },
  {
    number: "03",
    title: "Admission & Scholarship",
    description: "We handle the paperwork to secure your admission letter and scholarship."
  },
  {
    number: "04",
    title: "Visa Process",
    description: "Guidance through the student visa application process."
  },
  {
    number: "05",
    title: "Travel to India",
    description: "Fly to India where our team welcomes you to your new university."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Edson M.",
    role: "Computer Science Student",
    content: "Zyph made my dream of studying abroad a reality. The team in India helped me settle in immediately.",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Jessica T.",
    role: "BBA Student",
    content: "My parents were worried about the process, but Zyph's transparency gave them peace of mind. Highly recommend!",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "Paulo S.",
    role: "Engineering Student",
    content: "The 50% scholarship was a game changer for my family. I am now in my second year at Chandigarh University.",
    image: "https://picsum.photos/100/100?random=3"
  }
];
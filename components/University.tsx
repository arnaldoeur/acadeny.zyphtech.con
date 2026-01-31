import React from 'react';
import { Check } from 'lucide-react';

const University: React.FC = () => {
  const highlights = [
    "NAAC A+ Accredited University",
    "Ranked #1 among Private Universities in India",
    "State-of-the-art Research Labs",
    "Students from 40+ Countries"
  ];

  const programs = [
    "Computer Science & Engineering",
    "Business Administration (BBA/MBA)",
    "Applied Health Sciences",
    "Civil & Mechanical Engineering",
    "Biotechnology"
  ];

  return (
    <section id="university" className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-red-900/20 transform skew-x-12 translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">Our Official Partner</h2>
          <div className="w-24 h-1 bg-red-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8">
            <h3 className="text-4xl lg:text-5xl font-bold font-serif text-white">
              Chandigarh University
            </h3>
            <p className="text-xl text-slate-300 font-light">
              Experience world-class education with India's youngest university to be ranked by QS World Rankings. A hub of innovation, culture, and academic excellence.
            </p>

            <div className="space-y-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <Check size={14} className="text-white" />
                  </div>
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
               <h4 className="text-lg font-bold text-red-400 mb-4">Popular Programs for International Students:</h4>
               <div className="flex flex-wrap gap-2">
                 {programs.map((prog, idx) => (
                   <span key={idx} className="px-4 py-2 bg-slate-800 rounded-full text-sm border border-slate-700 text-slate-300">
                     {prog}
                   </span>
                 ))}
               </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-red-600 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform"></div>
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1786&q=80" 
              alt="Chandigarh University Campus" 
              className="relative rounded-2xl shadow-2xl w-full h-96 object-cover transform transition-transform group-hover:-translate-y-2"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
               <p className="text-sm font-medium">Located in Punjab, India – The City Beautiful</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default University;
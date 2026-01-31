import React from 'react';
import { FEATURES } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-6">
              Your Trusted Bridge to <span className="text-red-600">Global Education</span>
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Zyph Academic Consulting was born from a simple mission: to provide African students with honest, accessible, and high-quality education pathways in India.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We are not just agents; we are mentors. Led by African students who have already navigated the journey, we understand the challenges and opportunities firsthand. Our official partnership with Chandigarh University guarantees you legitimate access to world-class facilities and significant financial aid.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((feature, index) => (
                <div key={index} className="flex flex-col gap-2 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center text-red-600 mb-2">
                    <feature.icon size={20} />
                  </div>
                  <h3 className="font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-sm text-slate-500">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80" 
                alt="Students discussing" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover transform translate-y-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80" 
                alt="Modern University Campus" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-red-50 rounded-full blur-3xl opacity-50"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import University from './components/University';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import EligibilityModal from './components/EligibilityModal';
import UniversityDetailsModal from './components/UniversityDetailsModal';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

import UniversityPage from './pages/UniversityPage';

function App() {
  const [view, setView] = useState<'home' | 'university' | 'privacy' | 'terms'>('home');
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (view === 'university') {
    return (
      <UniversityPage onBack={() => setView('home')} />
    );
  }

  if (view === 'privacy') {
    return <PrivacyPolicy onBack={() => setView('home')} />;
  }

  if (view === 'terms') {
    return <TermsOfService onBack={() => setView('home')} />;
  }

  return (
    <main className="min-h-screen relative bg-white">
      <Navbar onNavigateUniversity={() => setView('university')} />
      <Hero
        onOpenModal={() => setIsModalOpen(true)}
        onOpenTour={() => setView('university')}
      />
      <About />
      <University
        onOpenPage={() => setView('university')}
        onOpenTour={() => setView('university')}
      />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
      <Footer
        onNavigatePrivacy={() => setView('privacy')}
        onNavigateTerms={() => setView('terms')}
      />
      <FloatingCTA onOpenModal={() => setIsModalOpen(true)} />

      <EligibilityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </main>
  );
}

export default App;
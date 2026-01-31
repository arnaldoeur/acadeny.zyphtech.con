import React from 'react';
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

function App() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <About />
      <University />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
      <FloatingCTA />
    </main>
  );
}

export default App;
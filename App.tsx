import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Map from './components/Map';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY;
    setIsScrolled(scrollPosition > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return (
    <div className="bg-white text-text-charcoal">
      <Header isScrolled={isScrolled} />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Reviews />
        <ContactForm />
        <Map />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
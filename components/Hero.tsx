import React from 'react';
import { ArrowDownIcon } from './icons';

const Hero: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/919911165696?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.";

  return (
    <section id="home" className="h-screen flex items-center justify-center text-text-charcoal relative bg-light-gray">
      <div className="text-center px-4">
        <p 
          className="text-base md:text-lg font-medium mb-6 animate-fade-in"
        >
           Welcome to VISA PHOTO STUDIO & VISA CONSULTANCY — Your trusted partner for visa and travel solutions.
        </p>
        <h1 
          className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in-down"
        >
          Your Journey Starts Here
        </h1>
        <p 
          className="text-lg md:text-xl max-w-3xl mx-auto mb-6 animate-fade-in-up"
        >
          Fast, simple, and stress-free visa solutions. Let us handle the details, so you can focus on your travel.
        </p>
        <p 
          className="text-sm md:text-base font-light text-gray-600 mb-8 animate-fade-in-up"
        >
           Trusted by hundreds of clients — Fast, Reliable & Hassle-Free Visa Services.
        </p>
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-blue text-white font-bold py-4 px-10 rounded-full text-lg shadow-xl hover:shadow-2xl hover:shadow-accent-gold/40 transition-all duration-300 transform hover:scale-105 inline-block"
        >
          Get Instant Assistance
        </a>
      </div>
      <a href="#about" className="absolute bottom-10 animate-bounce">
        <ArrowDownIcon className="w-8 h-8 text-text-charcoal/80" />
      </a>
    </section>
  );
};

export default Hero;
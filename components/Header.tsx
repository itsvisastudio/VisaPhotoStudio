import React from 'react';
import { PlaneIcon } from './icons';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const WHATSAPP_LINK = "https://wa.me/919911165696?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 shadow-lg backdrop-blur-sm text-text-charcoal' : 'bg-transparent text-text-charcoal'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center space-x-2">
          <PlaneIcon className="h-8 w-8 text-primary-blue" />
          <span className="text-xl font-bold tracking-tight">Visa Studio</span>
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#about" className="hover:text-accent-gold transition-colors">About Us</a>
          <a href="#services" className="hover:text-accent-gold transition-colors">Services</a>
          <a href="#contact" className="hover:text-accent-gold transition-colors">Contact</a>
        </nav>
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-blue hover:opacity-90 text-white font-bold py-2 px-5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          Book Appointment
        </a>
      </div>
    </header>
  );
};

export default Header;
import React from 'react';
import { PhoneIcon, MailIcon, LocationIcon, GoogleIcon, FacebookIcon, InstagramIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-text-charcoal text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          <div>
            <h3 className="text-xl font-bold mb-4">VISA PHOTO STUDIO & VISA CONSULTANCY</h3>
            <p className="text-gray-300">Your trusted partner in making global travel dreams a reality. Owned by Mr. Sonu.</p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-gray-200">
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <LocationIcon className="w-5 h-5" />
                <span>Near VFS Global, Delhi, India</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <PhoneIcon className="w-5 h-5" />
                <a href="tel:+919911165696" className="hover:text-accent-gold transition-colors">+91 99111 65696</a>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <MailIcon className="w-5 h-5" />
                <a href="mailto:itsvisastudio@gmail.com" className="hover:text-accent-gold transition-colors">itsvisastudio@gmail.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
            <p className="text-gray-300 mb-4">Follow us on our social channels and check our Google Business Profile.</p>
            <div className="flex justify-center md:justify-start space-x-5">
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><GoogleIcon className="w-7 h-7" /></a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><FacebookIcon className="w-7 h-7" /></a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><InstagramIcon className="w-7 h-7" /></a>
            </div>
          </div>

        </div>
      </div>
      <div className="bg-black/20 py-4">
        <div className="container mx-auto px-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} VISA PHOTO STUDIO & VISA CONSULTANCY. All Rights Reserved.</p>
          <p className="mt-1">Powered by Google AI Studio</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
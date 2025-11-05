import React from 'react';
import { CardIcon, FileIcon, InsuranceIcon, CameraIcon, CalendarIcon, WorldIcon } from './icons';

const services = [
  {
    icon: <WorldIcon className="w-10 h-10 text-primary-blue" />,
    title: 'Europe/Schengen Visas',
    description: 'Complete application support for all Schengen countries.',
  },
  {
    icon: <CardIcon className="w-10 h-10 text-primary-blue" />,
    title: 'USA & Canada Visas',
    description: 'Expert guidance for fresh applications and renewals.',
  },
  {
    icon: <FileIcon className="w-10 h-10 text-primary-blue" />,
    title: 'Form Filling Assistance',
    description: 'Precise and accurate completion of all required visa forms.',
  },
  {
    icon: <InsuranceIcon className="w-10 h-10 text-primary-blue" />,
    title: 'Travel Insurance',
    description: 'Get the right travel insurance coverage for your trip.',
  },
  {
    icon: <CameraIcon className="w-10 h-10 text-primary-blue" />,
    title: 'Visa & Passport Photos',
    description: 'Professional photos that meet strict visa specifications.',
  },
  {
    icon: <CalendarIcon className="w-10 h-10 text-primary-blue" />,
    title: 'Urgent Slot Booking',
    description: 'Assistance in securing early and urgent visa appointment slots.',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-light-gray">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-charcoal mb-4">Our Services</h2>
          <p className="text-lg text-text-charcoal/80 max-w-2xl mx-auto">We offer a comprehensive range of services to ensure your visa application is seamless and successful.</p>
          <div className="w-24 h-1 bg-primary-blue mx-auto mt-6 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-blue/10 mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-text-charcoal mb-3">{service.title}</h3>
              <p className="text-text-charcoal/80">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-6 text-center">
        <p className="text-xl text-text-charcoal/90 mb-8 max-w-4xl mx-auto leading-relaxed">
          Welcome to <strong>VISA PHOTO STUDIO & VISA CONSULTANCY</strong> — Your trusted partner for all visa and travel solutions.
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-text-charcoal mb-6">
          Expert Visa & Travel Assistance
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-text-charcoal/80 leading-relaxed mb-4">
            VISA PHOTO STUDIO & VISA CONSULTANCY, owned by Mr. Sonu, is a premier Delhi-based company dedicated to providing complete visa and travel solutions. Located conveniently near VFS Global, we specialize in making the complex visa process fast, simple, and stress-free for every client.
          </p>
          <p className="text-lg text-text-charcoal/80 leading-relaxed">
            Our expertise covers visa applications for Europe/Schengen, the USA, and Canada, alongside comprehensive consultancy, form filling, travel insurance, and professional visa and passport photo services. We are committed to your travel success.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
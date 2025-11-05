import React from 'react';

const Map: React.FC = () => {
  return (
    <section id="location" className="bg-white">
      <div className="container mx-auto px-6 py-20 lg:py-28">
         <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-charcoal mb-4">Find Us</h2>
          <p className="text-lg text-text-charcoal/80 max-w-2xl mx-auto">We are conveniently located near VFS Global, Shivaji Stadium Metro Station, Connaught Place, New Delhi.</p>
        </div>
        <div className="aspect-w-16 aspect-h-9 rounded-2xl shadow-2xl overflow-hidden">
           <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.956037010196!2d77.21376827533814!3d28.63108997566532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd3000000001%3A0x435f1891ed18f3a2!2sVFS%20Global%20Visa%20Application%20Centre!5e0!3m2!1sen!2sin!4v1700000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Map;
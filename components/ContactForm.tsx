import React, { useState } from 'react';

type VisaType = 'europe' | 'usa' | 'canada';

const ContactForm: React.FC = () => {
  const [activeTab, setActiveTab] = useState<VisaType>('europe');
  const [formData, setFormData] = useState({
    country: '',
    arrivalDate: '',
    departureDate: '',
    age: '',
    travelers: '',
    purpose: '',
    applicationType: 'fresh',
    email: '',
    phone: '',
  });
  const [status, setStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('');

    if (!formData.email || !formData.phone) {
      setStatus('Email and Phone are required.');
      return;
    }

    const recipient = 'itsvisastudio@gmail.com';
    let subject = '';
    let body = `A new visa inquiry has been received.\n\n`;

    switch (activeTab) {
      case 'europe':
        subject = 'Europe/Schengen Visa Inquiry';
        body += `Visa Type: Europe / Schengen\n`;
        body += `Destination Country: ${formData.country || 'N/A'}\n`;
        body += `Travel Dates: ${formData.arrivalDate || 'N/A'} to ${formData.departureDate || 'N/A'}\n`;
        break;
      case 'usa':
        subject = 'USA Visa Inquiry';
        body += `Visa Type: USA\n`;
        body += `Application Type: ${formData.applicationType}\n`;
        body += `Destination Country: ${formData.country || 'USA'}\n`;
        body += `Travel Dates: ${formData.arrivalDate || 'N/A'} to ${formData.departureDate || 'N/A'}\n`;
        break;
      case 'canada':
        subject = 'Canada Visa Inquiry';
        body += `Visa Type: Canada\n`;
        body += `Application Type: ${formData.applicationType}\n`;
        body += `Destination Country: ${formData.country || 'Canada'}\n`;
        body += `Travel Dates: ${formData.arrivalDate || 'N/A'} to ${formData.departureDate || 'N/A'}\n`;
        break;
    }

    body += `Age: ${formData.age || 'N/A'}\n`;
    body += `Number/Type of Travelers: ${formData.travelers || 'N/A'}\n`;
    body += `Purpose of Visit: ${formData.purpose || 'N/A'}\n\n`;
    body += `--- Contact Details ---\n`;
    body += `Email: ${formData.email}\n`;
    body += `Phone: ${formData.phone}\n`;

    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    setStatus('Your details have been prepared. Please send the email from your mail client.');
  };

  const renderFormFields = () => {
    switch (activeTab) {
      case 'europe':
        return (
          <>
            <InputField label="Which country do you plan to visit?" name="country" value={formData.country} onChange={handleInputChange} required />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Arrival Date" name="arrivalDate" type="date" value={formData.arrivalDate} onChange={handleInputChange} />
              <InputField label="Departure Date" name="departureDate" type="date" value={formData.departureDate} onChange={handleInputChange} />
            </div>
          </>
        );
      case 'usa':
      case 'canada':
        return (
          <>
            <SelectField label="Is this a fresh application or renewal?" name="applicationType" value={formData.applicationType} onChange={handleInputChange} options={['fresh', 'renewal']} required />
            <InputField label="Which country do you plan to visit?" name="country" value={formData.country} onChange={handleInputChange} required />
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField label="Approx. Arrival Date" name="arrivalDate" type="date" value={formData.arrivalDate} onChange={handleInputChange} />
                <InputField label="Approx. Departure Date" name="departureDate" type="date" value={formData.departureDate} onChange={handleInputChange} />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-light-gray">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-charcoal mb-4">Get a Quote</h2>
          <p className="text-lg text-text-charcoal/80 max-w-2xl mx-auto">Fill out the form below for a personalized consultation.</p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-2xl">
          <div className="flex justify-center border-b border-gray-200 mb-8">
            <TabButton title="Europe / Schengen" isActive={activeTab === 'europe'} onClick={() => { setActiveTab('europe'); setStatus('');}} />
            <TabButton title="USA" isActive={activeTab === 'usa'} onClick={() => { setActiveTab('usa'); setStatus('');}} />
            <TabButton title="Canada" isActive={activeTab === 'canada'} onClick={() => { setActiveTab('canada'); setStatus('');}} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {renderFormFields()}
            <InputField label="What is your age?" name="age" type="number" value={formData.age} onChange={handleInputChange} />
            <InputField label="How many people are traveling?" name="travelers" placeholder="e.g., Solo, Family of 4, 2 Friends" value={formData.travelers} onChange={handleInputChange} />
            <InputField label="What is the purpose of your visit?" name="purpose" placeholder="e.g., Tourism, Business, Family Visit" value={formData.purpose} onChange={handleInputChange} />
            
            <hr className="my-8" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField label="Email ID" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                <InputField label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} required />
            </div>

            <button type="submit" className="w-full bg-primary-blue hover:opacity-90 text-white font-bold py-4 px-4 rounded-lg transition duration-300 text-lg shadow-lg hover:shadow-xl">
              Submit Inquiry
            </button>
            {status && <p className="text-center mt-4 text-green-600">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};


interface TabButtonProps {
    title: string;
    isActive: boolean;
    onClick: () => void;
}
const TabButton: React.FC<TabButtonProps> = ({ title, isActive, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        className={`py-4 px-6 text-sm md:text-base font-medium transition-colors duration-300 ${isActive ? 'border-b-2 border-primary-blue text-primary-blue' : 'text-gray-500 hover:text-gray-700'}`}
    >
        {title}
    </button>
);

interface InputFieldProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    placeholder?: string;
    required?: boolean;
}
const InputField: React.FC<InputFieldProps> = ({ label, name, value, onChange, type = 'text', placeholder = '', required = false }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-text-charcoal mb-2">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition"
        />
    </div>
);


interface SelectFieldProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: string[];
    required?: boolean;
}
const SelectField: React.FC<SelectFieldProps> = ({ label, name, value, onChange, options, required = false }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-text-charcoal mb-2">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition bg-white"
        >
            {options.map(opt => <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>)}
        </select>
    </div>
);


export default ContactForm;
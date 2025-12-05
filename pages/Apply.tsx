import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, FileText, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES_DATA, WHATSAPP_NUMBER } from '../constants';

const Apply: React.FC = () => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceId: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedService = SERVICES_DATA.find(s => s.id === formData.serviceId);
    const serviceName = selectedService ? selectedService.title['EN'] : 'General Inquiry';
    
    const whatsappMessage = `*New Application Request*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Service:* ${serviceName}\n*Message:* ${formData.message}\n\nSent from website application form.`;
    
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">{t('apply.title')}</h1>
            <p className="text-slate-600">{t('apply.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 bg-white rounded-2xl shadow-xl overflow-hidden">
            
            {/* Left Side - Info */}
            <div className="lg:col-span-2 bg-primary-900 p-8 text-white flex flex-col justify-between relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary-800 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
               <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-600 rounded-full translate-y-1/2 -translate-x-1/2 opacity-30"></div>
               
               <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-6">Simple Steps</h3>
                 <ul className="space-y-6">
                   <li className="flex gap-4">
                     <div className="w-8 h-8 rounded-full bg-primary-700 flex items-center justify-center font-bold text-sm shrink-0">1</div>
                     <div>
                       <h4 className="font-semibold mb-1">Fill the Form</h4>
                       <p className="text-primary-200 text-sm">Provide your basic details and select service.</p>
                     </div>
                   </li>
                   <li className="flex gap-4">
                     <div className="w-8 h-8 rounded-full bg-primary-700 flex items-center justify-center font-bold text-sm shrink-0">2</div>
                     <div>
                       <h4 className="font-semibold mb-1">WhatsApp Redirect</h4>
                       <p className="text-primary-200 text-sm">You'll be taken to WhatsApp to chat with us.</p>
                     </div>
                   </li>
                   <li className="flex gap-4">
                     <div className="w-8 h-8 rounded-full bg-primary-700 flex items-center justify-center font-bold text-sm shrink-0">3</div>
                     <div>
                       <h4 className="font-semibold mb-1">Send Documents</h4>
                       <p className="text-primary-200 text-sm">Send photos of required docs and relax!</p>
                     </div>
                   </li>
                 </ul>
               </div>

               <div className="relative z-10 mt-12">
                 <p className="text-sm text-primary-300">Need immediate help?</p>
                 <p className="font-bold text-lg">+91 98765 43210</p>
               </div>
            </div>

            {/* Right Side - Form */}
            <div className="lg:col-span-3 p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700 block">{t('form.name')}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-700 block">{t('form.phone')}</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">+91</span>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="serviceId" className="text-sm font-semibold text-slate-700 block">{t('form.service')}</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <select
                      id="serviceId"
                      name="serviceId"
                      required
                      value={formData.serviceId}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                    >
                      <option value="" disabled>Select a service</option>
                      {SERVICES_DATA.map(service => (
                        <option key={service.id} value={service.id}>
                          {service.title[language] || service.title['EN']}
                        </option>
                      ))}
                      <option value="other">Other / Not Listed</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-slate-700 block">{t('form.message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us more about what you need..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-green-600/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  {t('form.submit')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Apply;
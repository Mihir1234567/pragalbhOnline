import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_NUMBER } from '../constants';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  const handleWhatsapp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:+${WHATSAPP_NUMBER}`;
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-heading font-bold text-slate-900 mb-4">{t('section.contact')}</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Have questions? We are here to help you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          <div className="space-y-8">
             <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
               <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Information</h3>
               
               <div className="space-y-6">
                 <div className="flex items-start gap-4">
                   <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 shrink-0">
                     <MapPin size={20} />
                   </div>
                   <div>
                     <p className="font-semibold text-slate-900">Office Address</p>
                     <p className="text-slate-600 text-sm mt-1">
                       123, Silver Business Hub, <br/>
                       Near Government Circle, <br/>
                       Ahmedabad, Gujarat - 380001
                     </p>
                   </div>
                 </div>

                 <div className="flex items-start gap-4">
                   <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 shrink-0">
                     <Phone size={20} />
                   </div>
                   <div>
                     <p className="font-semibold text-slate-900">Phone</p>
                     <p className="text-slate-600 text-sm mt-1">+91 98765 43210</p>
                   </div>
                 </div>

                 <div className="flex items-start gap-4">
                   <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 shrink-0">
                     <Mail size={20} />
                   </div>
                   <div>
                     <p className="font-semibold text-slate-900">Email</p>
                     <p className="text-slate-600 text-sm mt-1">contact@pragalbh.online</p>
                   </div>
                 </div>

                 <div className="flex items-start gap-4">
                   <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 shrink-0">
                     <Clock size={20} />
                   </div>
                   <div>
                     <p className="font-semibold text-slate-900">Working Hours</p>
                     <p className="text-slate-600 text-sm mt-1">Mon - Sat: 10:00 AM - 7:00 PM</p>
                     <p className="text-slate-600 text-sm">Sunday: Closed</p>
                   </div>
                 </div>
               </div>
             </div>

             <div className="flex gap-4">
               <button 
                 onClick={handleCall}
                 className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
               >
                 <Phone size={18} /> Call Now
               </button>
               <button 
                 onClick={handleWhatsapp}
                 className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
               >
                 <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.599 2.669-.699c1.009.55 2.119.835 3.237.835 3.182 0 5.768-2.587 5.769-5.767s-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.501-4.475 9.976-9.976 9.976-1.742 0-3.37-.447-4.808-1.22l-5.337 1.401 1.424-5.201c-.882-1.542-1.396-3.32-1.396-5.228 0-5.501 4.475-9.976 9.976-9.976 5.501 0 9.976 4.475 9.976 9.976z"/></svg>
                 WhatsApp
               </button>
             </div>
          </div>

          <div className="h-full min-h-[400px] bg-slate-200 rounded-xl overflow-hidden border border-slate-300 relative">
            {/* Embed Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
               <div className="text-center text-slate-400">
                  <MapPin size={48} className="mx-auto mb-2" />
                  <p>Google Map Embed Area</p>
                  <p className="text-sm">(Map functionality requires API Key)</p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
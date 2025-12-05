import React from 'react';
import { ArrowRight, FileText, UserCheck, ShieldCheck, Award, MapPin, ShoppingBag, CreditCard, Briefcase, Utensils } from 'lucide-react';
import { Service } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_NUMBER } from '../constants';

interface ServiceCardProps {
  service: Service;
}

const iconMap: { [key: string]: React.ElementType } = {
  FileText, UserCheck, ShieldCheck, Award, MapPin, ShoppingBag, CreditCard, Briefcase, Utensils
};

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const { language, t } = useLanguage();
  const Icon = iconMap[service.iconName] || FileText;

  const handleApply = () => {
    const text = `Hello, I want to apply for ${service.title['EN']}. Please guide me.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-heading font-bold text-slate-900 mb-2">
        {service.title[language] || service.title['EN']}
      </h3>
      <p className="text-slate-600 text-sm mb-6 leading-relaxed line-clamp-3">
        {service.description[language] || service.description['EN']}
      </p>
      <button 
        onClick={handleApply}
        className="w-full flex items-center justify-center gap-2 text-primary-600 font-semibold text-sm py-2.5 rounded-lg border border-primary-100 hover:bg-primary-600 hover:text-white hover:border-transparent transition-all"
      >
        <span>{t('nav.apply')}</span>
        <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default ServiceCard;
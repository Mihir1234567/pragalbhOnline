import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center text-primary-900 font-bold text-lg">
                P
              </div>
              <span className="text-xl font-heading font-bold">Pragalbh</span>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed">
              {t('footer.desc')}
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-primary-300 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-primary-300 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-primary-300 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">{t('footer.quick_links')}</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-primary-200 hover:text-white transition-colors text-sm">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-primary-200 hover:text-white transition-colors text-sm">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/apply" className="text-primary-200 hover:text-white transition-colors text-sm">
                  {t('nav.apply')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-200 hover:text-white transition-colors text-sm">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">{t('footer.contact_info')}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-primary-200">
                <MapPin className="shrink-0 mt-0.5" size={18} />
                <span>123 Government Office Road, City Center, Gujarat, India - 380001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-200">
                <Phone className="shrink-0" size={18} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-200">
                <Mail className="shrink-0" size={18} />
                <span>contact@pragalbh.online</span>
              </li>
            </ul>
          </div>

          {/* Map Snippet */}
          <div className="rounded-lg overflow-hidden h-48 bg-primary-800 border border-primary-700 flex items-center justify-center">
             {/* Placeholder for map */}
             <div className="text-center p-4">
                <MapPin className="mx-auto mb-2 text-primary-400" size={32} />
                <p className="text-xs text-primary-300">View on Google Maps</p>
             </div>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-12 pt-8 text-center text-sm text-primary-400">
          <p>&copy; {new Date().getFullYear()} Pragalbh Services. {t('footer.rights')}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
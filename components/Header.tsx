import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/services', label: t('nav.services') },
    { path: '/apply', label: t('nav.apply') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-900 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              P
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-heading font-bold text-primary-900 leading-none">Pragalbh</span>
              <span className="text-xs text-primary-500 font-medium tracking-wider">SERVICES</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-primary-600 font-bold'
                    : 'text-slate-600 hover:text-primary-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <div className="relative group">
              <button className="flex items-center gap-1.5 text-slate-700 hover:text-primary-600 transition-colors px-3 py-1.5 rounded-full border border-slate-200 hover:border-primary-200 bg-slate-50">
                <Globe size={16} />
                <span className="text-sm font-medium">{language}</span>
              </button>
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl py-2 hidden group-hover:block border border-slate-100 animate-in fade-in slide-in-from-top-2 duration-200">
                {(['EN', 'GU', 'HI'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${
                      language === lang ? 'text-primary-600 font-bold' : 'text-slate-700'
                    }`}
                  >
                    {lang === 'EN' ? 'English' : lang === 'GU' ? 'ગુજરાતી' : 'हिंदी'}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md text-slate-700 hover:text-primary-600 hover:bg-slate-100"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-primary-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/apply"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center mt-4 bg-primary-600 text-white px-4 py-3 rounded-lg font-medium shadow-md active:scale-95 transition-transform"
            >
              {t('nav.apply')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
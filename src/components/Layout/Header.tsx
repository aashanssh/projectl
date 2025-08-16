import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.stations', href: '#stations' },
    { key: 'nav.services', href: '#services' },
    { key: 'nav.franchise', href: '#franchise' },
    { key: 'nav.projects', href: '#projects' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.media', href: '#media' },
    { key: 'nav.support', href: '#support' },
    { key: 'nav.careers', href: '#careers' },
    { key: 'nav.contact', href: '#contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      {/* Top Bar */}
      <div className="bg-black text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Phone className="w-4 h-4" />
              <span>920000000</span>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <MapPin className="w-4 h-4" />
              <span>{language.code === 'en' ? 'Find Stations' : 'اعثر على المحطات'}</span>
            </div>
          </div>
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-2 rtl:space-x-reverse hover:text-yellow-400 transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>{language.code === 'en' ? 'العربية' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <div className={`ml-3 rtl:ml-0 rtl:mr-3 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              <div className="text-xl font-bold text-gray-900">
                {language.code === 'en' ? 'RAMZ' : 'رمز'}
              </div>
              <div className="text-sm text-gray-600">
                {language.code === 'en' ? 'Petrol Stations' : 'للوقود'}
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={`text-gray-700 hover:text-yellow-500 transition-colors font-medium ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}
              >
                {t(item.key)}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className={`text-gray-700 hover:text-yellow-500 transition-colors font-medium ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
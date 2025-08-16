import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  const quickLinks = [
    { key: 'nav.stations', href: '#stations' },
    { key: 'nav.services', href: '#services' },
    { key: 'nav.franchise', href: '#franchise' },
    { key: 'nav.careers', href: '#careers' },
    { key: 'nav.support', href: '#support' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <div className={`ml-3 rtl:ml-0 rtl:mr-3 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                <div className="text-xl font-bold">
                  {language.code === 'en' ? 'RAMZ' : 'رمز'}
                </div>
                <div className="text-sm text-gray-400">
                  {language.code === 'en' ? 'Petrol Stations' : 'للوقود'}
                </div>
              </div>
            </div>
            <p className={`text-gray-400 mb-4 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              {t('footer.about.text')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              {t('footer.quick-links')}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className={`text-gray-400 hover:text-yellow-400 transition-colors ${
                      language.code === 'ar' ? 'font-arabic' : ''
                    }`}
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              {t('footer.contact')}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-400">920000000</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Mail className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-400">info@ramzpetrol.com</span>
              </div>
              <div className="flex items-start space-x-3 rtl:space-x-reverse">
                <MapPin className="w-5 h-5 text-yellow-400 mt-1" />
                <span className={`text-gray-400 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                  {language.code === 'en' 
                    ? 'Riyadh, Saudi Arabia' 
                    : 'الرياض، المملكة العربية السعودية'
                  }
                </span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              {t('footer.follow')}
            </h3>
            <div className="flex space-x-4 rtl:space-x-reverse">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className={`text-gray-400 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
            {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
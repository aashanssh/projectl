import React, { useEffect, useRef } from 'react';
import { MapPin, Users } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const logoRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const logo = logoRef.current;
    if (!logo) return;

    // Animate the logo path drawing
    const path = logo.querySelector('path');
    if (path) {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      
      setTimeout(() => {
        path.style.transition = 'stroke-dashoffset 1.2s ease-in-out';
        path.style.strokeDashoffset = '0';
      }, 500);
    }
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-white to-orange-50"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-orange-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-yellow-300 rounded-full opacity-10 animate-bounce delay-500"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-center">
        {/* Animated Logo */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <svg
              ref={logoRef}
              width="120"
              height="120"
              viewBox="0 0 120 120"
              className="drop-shadow-lg"
            >
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fdba12" />
                  <stop offset="100%" stopColor="#faa41a" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="55" fill="url(#logoGradient)" />
              <path
                d="M30 45 Q60 20 90 45 Q75 60 60 75 Q45 60 30 45 Z"
                fill="white"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="60"
                y="70"
                textAnchor="middle"
                className="fill-white font-bold text-2xl"
              >
                R
              </text>
            </svg>
            <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-20 animate-ping"></div>
          </div>
        </div>

        {/* Hero Content */}
        <h1 className={`text-5xl md:text-7xl font-bold text-gray-900 mb-6 ${
          language.code === 'ar' ? 'font-arabic' : ''
        }`}>
          <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
            {language.code === 'en' ? 'RAMZ' : 'رمز'}
          </span>
        </h1>
        
        <h2 className={`text-2xl md:text-4xl font-semibold text-gray-800 mb-4 ${
          language.code === 'ar' ? 'font-arabic' : ''
        }`}>
          {t('hero.title')}
        </h2>
        
        <p className={`text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed ${
          language.code === 'ar' ? 'font-arabic' : ''
        }`}>
          {t('hero.subtitle')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button className={`group bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 rtl:space-x-reverse ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            <MapPin className="w-5 h-5" />
            <span>{t('hero.cta.stations')}</span>
          </button>
          
          <button className={`group border-2 border-yellow-400 text-yellow-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-400 hover:text-white transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 rtl:space-x-reverse ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            <Users className="w-5 h-5" />
            <span>{t('hero.cta.franchise')}</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-yellow-500 mb-2">50+</div>
            <div className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              {language.code === 'en' ? 'Stations' : 'محطة'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-yellow-500 mb-2">15+</div>
            <div className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              {language.code === 'en' ? 'Cities' : 'مدينة'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-yellow-500 mb-2">24/7</div>
            <div className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              {language.code === 'en' ? 'Service' : 'خدمة'}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
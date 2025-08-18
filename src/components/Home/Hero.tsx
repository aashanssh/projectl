import React from 'react';
import { MapPin, Users, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const { language, t } = useLanguage();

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
        <div className="mb-8 flex justify-center mt-20">
          <div className="relative">
            <img
              src="/logo.png"
              alt="RAMZ Logo"
              className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 drop-shadow-lg"
            />
            <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-20 animate-ping" style={{ animationDuration: '3s' }}></div>
          </div>
        </div>

        {/* Hero Content */}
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
          <Link to="/stations" className={`group bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 rtl:space-x-reverse ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            <MapPin className="w-5 h-5" />
            <span>{t('hero.cta.stations')}</span>
          </Link>
        </div>

        {/* Learn More Button */}
        <div className="text-center">
          <Link to="/about" className={`inline-flex items-center text-lg text-gray-700 hover:text-yellow-600 transition-colors ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            <span className="mr-2 rtl:ml-2 rtl:mr-0">
              {language.code === 'en' ? 'Learn More' : 'اعرف المزيد'}
            </span>
            <ArrowRight className="w-5 h-5" />
          </Link>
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
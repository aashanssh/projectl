import React from 'react';
import { Fuel, Car, Wrench, ShoppingCart, CreditCard, Coffee } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Services: React.FC = () => {
  const { language, t } = useLanguage();

  const services = [
    {
      icon: Fuel,
      key: 'fuel',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Car,
      key: 'wash',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Wrench,
      key: 'oil',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Wrench,
      key: 'maintenance',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: ShoppingCart,
      key: 'shop',
      color: 'from-red-400 to-red-600'
    },
    {
      icon: CreditCard,
      key: 'atm',
      color: 'from-indigo-400 to-indigo-600'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold text-gray-900 mb-4 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('services.title')}
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.key}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className={`text-2xl font-bold text-gray-900 mb-3 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {t(`services.${service.key}`)}
              </h3>
              
              <p className={`text-gray-600 leading-relaxed ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {t(`services.${service.key}.desc`)}
              </p>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-yellow-400 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className={`bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('common.more')}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
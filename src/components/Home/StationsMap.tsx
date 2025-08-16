import React, { useState } from 'react';
import { MapPin, Filter, Search, Clock, Phone } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Station } from '../../types';

const StationsMap: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for stations
  const stations: Station[] = [
    {
      id: '1',
      name: 'RAMZ Riyadh Central',
      nameAr: 'رمز الرياض المركزي',
      address: 'King Fahd Road, Riyadh',
      addressAr: 'طريق الملك فهد، الرياض',
      city: 'Riyadh',
      cityAr: 'الرياض',
      lat: 24.7136,
      lng: 46.6753,
      status: 'open',
      services: ['fuel', 'wash', 'oil', 'shop'],
      workingHours: '24/7',
      phone: '920000001'
    },
    {
      id: '2',
      name: 'RAMZ Jeddah North',
      nameAr: 'رمز جدة الشمالي',
      address: 'Prince Sultan Road, Jeddah',
      addressAr: 'طريق الأمير سلطان، جدة',
      city: 'Jeddah',
      cityAr: 'جدة',
      lat: 21.5433,
      lng: 39.1728,
      status: 'open',
      services: ['fuel', 'wash', 'maintenance', 'atm'],
      workingHours: '24/7',
      phone: '920000002'
    },
    {
      id: '3',
      name: 'RAMZ Dammam East',
      nameAr: 'رمز الدمام الشرقي',
      address: 'King Abdulaziz Road, Dammam',
      addressAr: 'طريق الملك عبدالعزيز، الدمام',
      city: 'Dammam',
      cityAr: 'الدمام',
      lat: 26.4207,
      lng: 50.0888,
      status: 'prayer',
      services: ['fuel', 'oil', 'shop', 'atm'],
      workingHours: '24/7',
      phone: '920000003'
    }
  ];

  const cities = [...new Set(stations.map(s => s.city))];
  const services = ['fuel', 'wash', 'oil', 'maintenance', 'shop', 'atm'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-green-500';
      case 'closed': return 'text-red-500';
      case 'prayer': return 'text-orange-500';
      case 'fueling': return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    return <div className={`w-3 h-3 rounded-full ${
      status === 'open' ? 'bg-green-500' : 
      status === 'closed' ? 'bg-red-500' : 
      status === 'prayer' ? 'bg-orange-500' : 'bg-blue-500'
    } animate-pulse`}></div>;
  };

  return (
    <section id="stations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold text-gray-900 mb-4 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('stations.title')}
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('stations.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-gray-50 rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('common.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 rtl:pl-4 rtl:pr-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}
              />
            </div>

            {/* City Filter */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}
            >
              <option value="">{t('stations.filter.city')}</option>
              {cities.map(city => (
                <option key={city} value={city}>
                  {language.code === 'ar' ? 
                    stations.find(s => s.city === city)?.cityAr : city
                  }
                </option>
              ))}
            </select>

            {/* Service Filter */}
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}
            >
              <option value="">{t('stations.filter.service')}</option>
              {services.map(service => (
                <option key={service} value={service}>
                  {t(`services.${service}`)}
                </option>
              ))}
            </select>

            {/* Reset Button */}
            <button
              onClick={() => {
                setSelectedCity('');
                setSelectedService('');
                setSearchTerm('');
              }}
              className={`bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition-colors font-medium ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}
            >
              {t('common.reset')}
            </button>
          </div>
        </div>

        {/* Map Placeholder and Stations List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 to-orange-100 opacity-50"></div>
            <div className="relative z-10 text-center">
              <MapPin className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <p className={`text-gray-600 text-lg ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                {language.code === 'en' ? 'Interactive Map Coming Soon' : 'الخريطة التفاعلية قريباً'}
              </p>
            </div>
            
            {/* Mock Map Pins */}
            <div className="absolute top-20 left-20 w-4 h-4 bg-yellow-500 rounded-full animate-pulse"></div>
            <div className="absolute top-32 right-24 w-4 h-4 bg-yellow-500 rounded-full animate-pulse delay-300"></div>
            <div className="absolute bottom-24 left-32 w-4 h-4 bg-yellow-500 rounded-full animate-pulse delay-700"></div>
          </div>

          {/* Stations List */}
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {stations.map((station) => (
              <div
                key={station.id}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className={`text-xl font-bold text-gray-900 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'ar' ? station.nameAr : station.name}
                  </h3>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    {getStatusIcon(station.status)}
                    <span className={`text-sm font-medium ${getStatusColor(station.status)} ${
                      language.code === 'ar' ? 'font-arabic' : ''
                    }`}>
                      {t(`stations.status.${station.status}`)}
                    </span>
                  </div>
                </div>

                <p className={`text-gray-600 mb-3 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                  {language.code === 'ar' ? station.addressAr : station.address}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{station.workingHours}</span>
                    </div>
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{station.phone}</span>
                    </div>
                  </div>
                  
                  <button className="text-yellow-500 hover:text-yellow-600 font-medium text-sm">
                    {language.code === 'en' ? 'View Details' : 'عرض التفاصيل'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StationsMap;
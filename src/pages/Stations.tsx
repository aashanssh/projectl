import React, { useState, useEffect } from 'react';
import { MapPin, Filter, Search, Clock, Phone, Navigation, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Station } from '../types';

const Stations: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Updated stations data with only 3 stations
  const stations: Station[] = [
    {
      id: '1',
      name: 'RAMZ Riyadh',
      nameAr: 'رمز الرياض',
      address: 'King Fahd Road, Riyadh',
      addressAr: 'طريق الملك فهد، الرياض',
      city: 'Riyadh',
      cityAr: 'الرياض',
      lat: 24.7136,
      lng: 46.6753,
      status: 'open',
      services: ['fuel', 'wash', 'oil', 'shop'],
      workingHours: '24/7',
      phone: '+966173143345'
    },
    {
      id: '2',
      name: 'RAMZ Jeddah',
      nameAr: 'رمز جدة',
      address: 'Prince Sultan Road, Jeddah',
      addressAr: 'طريق الأمير سلطان، جدة',
      city: 'Jeddah',
      cityAr: 'جدة',
      lat: 21.5433,
      lng: 39.1728,
      status: 'open',
      services: ['fuel', 'wash', 'maintenance', 'atm'],
      workingHours: '24/7',
      phone: '+966173143345'
    },
    {
      id: '3',
      name: 'RAMZ Jazan',
      nameAr: 'رمز جازان',
      address: 'King Fahd Road, Jazan',
      addressAr: 'طريق الملك فهد، جازان',
      city: 'Jazan',
      cityAr: 'جازان',
      lat: 16.8894,
      lng: 42.5606,
      status: 'open',
      services: ['fuel', 'oil', 'shop', 'atm'],
      workingHours: '24/7',
      phone: '+966173143345'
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

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return language.code === 'en' ? 'Open' : 'مفتوح';
      case 'closed': return language.code === 'en' ? 'Closed' : 'مغلق';
      case 'prayer': return language.code === 'en' ? 'Prayer Break' : 'وقت الصلاة';
      case 'fueling': return language.code === 'en' ? 'Fueling' : 'تعبئة';
      default: return status;
    }
  };

  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'fuel': return '⛽';
      case 'wash': return '🚿';
      case 'oil': return '🛢️';
      case 'maintenance': return '🔧';
      case 'shop': return '🛒';
      case 'atm': return '🏧';
      default: return '•';
    }
  };

  const openGoogleMaps = (lat: number, lng: number, name: string) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
    window.open(url, '_blank');
  };

  const filteredStations = stations.filter(station => {
    const matchesCity = !selectedCity || station.city === selectedCity;
    const matchesService = !selectedService || station.services.includes(selectedService);
    const matchesSearch = !searchTerm || 
      station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      station.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCity && matchesService && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 pt-32">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className={`text-5xl md:text-6xl font-bold text-gray-900 mb-6 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('stations.title')}
          </h1>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('stations.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* City Filter */}
            <div>
              <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {t('stations.filter.city')}
              </label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              >
                <option value="">{language.code === 'en' ? 'All Cities' : 'جميع المدن'}</option>
                {cities.map(city => (
                  <option key={city} value={city}>
                    {language.code === 'en' ? city : stations.find(s => s.city === city)?.cityAr}
                  </option>
                ))}
              </select>
            </div>

            {/* Service Filter */}
            <div>
              <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {t('stations.filter.service')}
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              >
                <option value="">{language.code === 'en' ? 'All Services' : 'جميع الخدمات'}</option>
                {services.map(service => (
                  <option key={service} value={service}>
                    {language.code === 'en' ? service.charAt(0).toUpperCase() + service.slice(1) : service}
                  </option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div>
              <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {language.code === 'en' ? 'Search' : 'بحث'}
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={language.code === 'en' ? 'Search stations...' : 'البحث عن المحطات...'}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Map and Stations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Interactive Map */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className={`text-xl font-bold text-gray-900 mb-4 ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' ? 'Interactive Map' : 'الخريطة التفاعلية'}
            </h3>
            <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Google Maps iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14476.5!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2ssa!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="RAMZ Stations Map"
              ></iframe>
            </div>
            <p className={`text-sm text-gray-600 mt-2 text-center ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' ? 'Click on station markers for directions' : 'انقر على علامات المحطات للحصول على الاتجاهات'}
            </p>
          </div>

          {/* Stations List */}
          <div className="space-y-4">
            {filteredStations.map((station) => (
              <div key={station.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                {/* Station Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold text-gray-900 mb-2 ${
                      language.code === 'ar' ? 'font-arabic' : ''
                    }`}>
                      {language.code === 'en' ? station.name : station.nameAr}
                    </h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                      <span className={`text-sm ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                        {language.code === 'en' ? station.address : station.addressAr}
                      </span>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-2 rtl:space-x-reverse ${getStatusColor(station.status)}`}>
                    <div className={`w-3 h-3 rounded-full ${
                      station.status === 'open' ? 'bg-green-500' : 
                      station.status === 'closed' ? 'bg-red-500' : 
                      station.status === 'prayer' ? 'bg-orange-500' : 'bg-blue-500'
                    } animate-pulse`}></div>
                    <span className={`text-sm font-medium ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                      {getStatusText(station.status)}
                    </span>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <h4 className={`text-sm font-medium text-gray-700 mb-2 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'en' ? 'Services' : 'الخدمات'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {station.services.map((service) => (
                      <span
                        key={service}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800"
                      >
                        <span className="mr-1 rtl:ml-1 rtl:mr-0">{getServiceIcon(service)}</span>
                        {language.code === 'en' ? service : service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                      {station.workingHours}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    <span>{station.phone}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2 rtl:space-x-reverse">
                  <button 
                    onClick={() => openGoogleMaps(station.lat, station.lng, station.name)}
                    className="flex-1 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors flex items-center justify-center"
                  >
                    <Navigation className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                      {language.code === 'en' ? 'Directions' : 'الاتجاهات'}
                    </span>
                  </button>
                  <button className="flex-1 border border-yellow-500 text-yellow-600 px-4 py-2 rounded-lg hover:bg-yellow-50 transition-colors">
                    <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                      {language.code === 'en' ? 'Call' : 'اتصال'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredStations.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className={`text-xl font-medium text-gray-600 mb-2 ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' ? 'No stations found' : 'لم يتم العثور على محطات'}
            </h3>
            <p className={`text-gray-500 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
              {language.code === 'en' ? 'Try adjusting your filters or search terms' : 'حاول تعديل المرشحات أو مصطلحات البحث'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stations; 
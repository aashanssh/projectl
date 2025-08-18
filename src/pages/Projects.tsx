import React from 'react';
import { Calendar, MapPin, Users, TrendingUp, Award, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Projects: React.FC = () => {
  const { language } = useLanguage();

  const projects = [
    {
      id: '1',
      title: 'Riyadh Mega Station',
      titleAr: 'محطة الرياض الضخمة',
      description: 'A state-of-the-art fuel station with premium services and modern facilities',
      descriptionAr: 'محطة وقود متطورة مع خدمات متميزة ومرافق حديثة',
      location: 'Riyadh, King Fahd Road',
      locationAr: 'الرياض، طريق الملك فهد',
      status: 'Completed',
      statusAr: 'مكتمل',
      completionDate: '2023',
      capacity: '500+ vehicles/day',
      capacityAr: '+500 مركبة/يوم',
      features: ['Premium Fuel', 'Car Wash', 'Restaurant', 'Shopping Center'],
      featuresAr: ['وقود متميز', 'غسيل السيارات', 'مطعم', 'مركز تسوق']
    },
    {
      id: '2',
      title: 'Jeddah Coastal Station',
      titleAr: 'محطة جدة الساحلية',
      description: 'Coastal fuel station with marine services and tourist amenities',
      descriptionAr: 'محطة وقود ساحلية مع خدمات بحرية ومرافق سياحية',
      location: 'Jeddah, Corniche',
      locationAr: 'جدة، الكورنيش',
      status: 'In Progress',
      statusAr: 'قيد التنفيذ',
      completionDate: '2024',
      capacity: '300+ vehicles/day',
      capacityAr: '+300 مركبة/يوم',
      features: ['Marine Fuel', 'Boat Services', 'Tourist Info', 'Café'],
      featuresAr: ['وقود بحري', 'خدمات القوارب', 'معلومات سياحية', 'مقهى']
    },
    {
      id: '3',
      title: 'Dammam Industrial Hub',
      titleAr: 'محور الدمام الصناعي',
      description: 'Industrial fuel station serving the Eastern Province industrial zone',
      descriptionAr: 'محطة وقود صناعية تخدم المنطقة الصناعية في المنطقة الشرقية',
      location: 'Dammam, Industrial City',
      locationAr: 'الدمام، المدينة الصناعية',
      status: 'Planning',
      statusAr: 'قيد التخطيط',
      completionDate: '2025',
      capacity: '800+ vehicles/day',
      capacityAr: '+800 مركبة/يوم',
      features: ['Industrial Fuel', 'Truck Services', '24/7 Operations', 'Fleet Management'],
      featuresAr: ['وقود صناعي', 'خدمات الشاحنات', 'عمليات 24/7', 'إدارة الأسطول']
    }
  ];

  const achievements = [
    {
      number: '50+',
      label: 'Stations Built',
      labelAr: 'محطة تم بناؤها',
      icon: Award
    },
    {
      number: '15',
      label: 'Cities Covered',
      labelAr: 'مدينة تم تغطيتها',
      icon: MapPin
    },
    {
      number: '1000+',
      label: 'Jobs Created',
      labelAr: 'وظيفة تم إنشاؤها',
      icon: Users
    },
    {
      number: '24/7',
      label: 'Service Available',
      labelAr: 'خدمة متاحة',
      icon: CheckCircle
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 pt-32">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className={`text-5xl md:text-6xl font-bold text-gray-900 mb-6 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Our Projects' : 'مشاريعنا'}
          </h1>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'Discover our innovative fuel station projects across Saudi Arabia' 
              : 'اكتشف مشاريع محطات الوقود المبتكرة في جميع أنحاء المملكة العربية السعودية'
            }
          </p>
        </div>

        {/* Achievements */}
        <div className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-lg">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {achievement.number}
                </div>
                <div className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                  {language.code === 'en' ? achievement.label : achievement.labelAr}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Featured Projects' : 'المشاريع المميزة'}
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                {/* Project Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className={`text-2xl font-bold text-gray-900 mb-2 ${
                      language.code === 'ar' ? 'font-arabic' : ''
                    }`}>
                      {language.code === 'en' ? project.title : project.titleAr}
                    </h3>
                    <p className={`text-gray-600 mb-4 ${
                      language.code === 'ar' ? 'font-arabic' : ''
                    }`}>
                      {language.code === 'en' ? project.description : project.descriptionAr}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {language.code === 'en' ? project.status : project.statusAr}
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-3 rtl:ml-3 rtl:mr-0" />
                    <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                      {language.code === 'en' ? project.location : project.locationAr}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-3 rtl:ml-3 rtl:mr-0" />
                    <span>{project.completionDate}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="w-4 h-4 mr-3 rtl:ml-3 rtl:mr-0" />
                    <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                      {language.code === 'en' ? project.capacity : project.capacityAr}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className={`text-sm font-medium text-gray-700 mb-3 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'en' ? 'Key Features' : 'الميزات الرئيسية'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(language.code === 'en' ? project.features : project.featuresAr).map((feature, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800"
                      >
                        <CheckCircle className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Details Button */}
                <button className="w-full bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition-colors font-medium">
                  <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? 'View Project Details' : 'عرض تفاصيل المشروع'}
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Future Vision */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-12 text-center text-white">
          <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Our Future Vision' : 'رؤيتنا المستقبلية'}
          </h2>
          <p className={`text-xl mb-8 opacity-90 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'Continuing to expand our network with innovative, sustainable, and customer-focused fuel stations' 
              : 'نواصل توسيع شبكتنا بمحطات وقود مبتكرة ومستدامة وتركز على العملاء'
            }
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">100+</div>
              <div className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                {language.code === 'en' ? 'Stations by 2025' : 'محطة بحلول 2025'}
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">25</div>
              <div className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                {language.code === 'en' ? 'Cities Covered' : 'مدينة مغطاة'}
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">2000+</div>
              <div className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                {language.code === 'en' ? 'Jobs Created' : 'وظيفة تم إنشاؤها'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects; 
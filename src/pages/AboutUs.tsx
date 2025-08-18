import React from 'react';
import { Users, Award, Target, Heart, Globe, Shield, TrendingUp, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AboutUs: React.FC = () => {
  const { language } = useLanguage();

  const values = [
    {
      icon: Shield,
      title: 'Excellence',
      titleAr: 'التميز',
      description: 'We strive for excellence in every aspect of our operations',
      descriptionAr: 'نسعى للتميز في كل جانب من جوانب عملياتنا',
      color: 'bg-blue-500'
    },
    {
      icon: Heart,
      title: 'Customer First',
      titleAr: 'العميل أولاً',
      description: 'Our customers are at the heart of everything we do',
      descriptionAr: 'عملاؤنا هم محور كل ما نقوم به',
      color: 'bg-red-500'
    },
    {
      icon: Globe,
      title: 'Innovation',
      titleAr: 'الابتكار',
      description: 'Continuously innovating to provide better services',
      descriptionAr: 'نبتكر باستمرار لتقديم خدمات أفضل',
      color: 'bg-green-500'
    },
    {
      icon: Target,
      title: 'Sustainability',
      titleAr: 'الاستدامة',
      description: 'Committed to environmental responsibility and sustainability',
      descriptionAr: 'ملتزمون بالمسؤولية البيئية والاستدامة',
      color: 'bg-purple-500'
    }
  ];

  const milestones = [
    {
      year: '2018',
      title: 'Company Founded',
      titleAr: 'تأسيس الشركة',
      description: 'RAMZ was established with a vision to revolutionize fuel services'
    },
    {
      year: '2020',
      title: 'First Station',
      titleAr: 'المحطة الأولى',
      description: 'Opened our first fuel station in Riyadh'
    },
    {
      year: '2022',
      title: 'Expansion',
      titleAr: 'التوسع',
      description: 'Reached 25 stations across 10 cities'
    },
    {
      year: '2024',
      title: 'Market Leader',
      titleAr: 'قائد السوق',
      description: 'Became one of the fastest-growing fuel station networks'
    }
  ];

  const team = [
    {
      name: 'Ahmed Al-Rashid',
      nameAr: 'أحمد الراشد',
      position: 'CEO & Founder',
      positionAr: 'الرئيس التنفيذي والمؤسس',
      image: '/team/ceo.jpg'
    },
    {
      name: 'Sarah Al-Zahra',
      nameAr: 'سارة الزهراء',
      position: 'Operations Director',
      positionAr: 'مدير العمليات',
      image: '/team/operations.jpg'
    },
    {
      name: 'Mohammed Al-Sabah',
      nameAr: 'محمد الصباح',
      position: 'Technical Director',
      positionAr: 'المدير التقني',
      image: '/team/technical.jpg'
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
            {language.code === 'en' ? 'About Us' : 'من نحن'}
          </h1>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'Leading the future of fuel services in Saudi Arabia with innovation, excellence, and customer satisfaction' 
              : 'نقود مستقبل خدمات الوقود في المملكة العربية السعودية بالابتكار والتميز ورضا العملاء'
            }
          </p>
        </div>

        {/* Company Overview */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className={`text-3xl md:text-4xl font-bold text-gray-900 mb-6 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {language.code === 'en' ? 'Our Story' : 'قصتنا'}
              </h2>
              <p className={`text-lg text-gray-600 mb-6 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {language.code === 'en' 
                  ? 'Founded in 2018, RAMZ has grown from a single fuel station to become one of Saudi Arabia\'s most trusted and innovative fuel service providers. Our journey is marked by continuous innovation, unwavering commitment to quality, and deep understanding of our customers\' needs.' 
                  : 'تأسست رمز في عام 2018، ونمت من محطة وقود واحدة لتصبح واحدة من أكثر مزودي خدمات الوقود ثقة وابتكاراً في المملكة العربية السعودية. رحلتنا مميزة بالابتكار المستمر والالتزام الثابت بالجودة والفهم العميق لاحتياجات عملائنا.'
                }
              </p>
              <p className={`text-lg text-gray-600 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {language.code === 'en' 
                  ? 'Today, we operate over 50 stations across 15 cities, serving thousands of customers daily with premium fuel, exceptional service, and modern facilities that set new industry standards.' 
                  : 'اليوم، نعمل في أكثر من 50 محطة في 15 مدينة، ونخدم آلاف العملاء يومياً بوقود متميز وخدمة استثنائية ومرافق حديثة تحدد معايير صناعية جديدة.'
                }
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">50+</div>
                  <div className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? 'Stations' : 'محطة'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">15</div>
                  <div className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? 'Cities' : 'مدينة'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">1000+</div>
                  <div className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? 'Employees' : 'موظف'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">24/7</div>
                  <div className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? 'Service' : 'خدمة'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Our Values' : 'قيمنا'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                <div className={`w-16 h-16 ${value.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold text-gray-900 mb-3 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? value.title : value.titleAr}
                </h3>
                <p className={`text-gray-600 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? value.description : value.descriptionAr}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Our Journey' : 'رحلتنا'}
          </h2>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-yellow-200"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="text-2xl font-bold text-yellow-500 mb-2">{milestone.year}</div>
                      <h3 className={`text-xl font-bold text-gray-900 mb-2 ${
                        language.code === 'ar' ? 'font-arabic' : ''
                      }`}>
                        {language.code === 'en' ? milestone.title : milestone.titleAr}
                      </h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Leadership Team' : 'فريق القيادة'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className={`text-xl font-bold text-gray-900 mb-2 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? member.name : member.nameAr}
                </h3>
                <p className={`text-yellow-600 font-medium ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? member.position : member.positionAr}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl p-8 text-white">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className={`text-2xl font-bold mb-4 ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' ? 'Our Vision' : 'رؤيتنا'}
            </h3>
            <p className={`opacity-90 ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' 
                ? 'To become the leading fuel service provider in Saudi Arabia, known for innovation, sustainability, and exceptional customer experience.' 
                : 'أن نصبح مزود خدمة الوقود الرائد في المملكة العربية السعودية، معروفين بالابتكار والاستدامة والتجربة الاستثنائية للعملاء.'
              }
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-8 text-white">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className={`text-2xl font-bold mb-4 ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' ? 'Our Mission' : 'مهمتنا'}
            </h3>
            <p className={`opacity-90 ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' 
                ? 'To provide innovative, sustainable, and customer-focused fuel services while contributing to Saudi Arabia\'s economic growth and environmental goals.' 
                : 'تقديم خدمات وقود مبتكرة ومستدامة وتركز على العملاء مع المساهمة في النمو الاقتصادي والأهداف البيئية للمملكة العربية السعودية.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs; 
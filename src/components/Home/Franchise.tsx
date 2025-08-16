import React from 'react';
import { TrendingUp, Users, Award, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Franchise: React.FC = () => {
  const { language, t } = useLanguage();

  const benefits = [
    {
      icon: Award,
      key: 'brand',
      description: language.code === 'en' 
        ? 'Established brand with strong market presence and customer loyalty'
        : 'علامة تجارية راسخة مع حضور قوي في السوق وولاء العملاء'
    },
    {
      icon: Users,
      key: 'support',
      description: language.code === 'en'
        ? 'Complete training, marketing support, and ongoing operational assistance'
        : 'تدريب شامل ودعم تسويقي ومساعدة تشغيلية مستمرة'
    },
    {
      icon: TrendingUp,
      key: 'returns',
      description: language.code === 'en'
        ? 'Proven business model with attractive return on investment'
        : 'نموذج أعمال مثبت مع عائد جذاب على الاستثمار'
    }
  ];

  const opportunities = [
    {
      location: 'Riyadh North',
      locationAr: 'الرياض الشمالي',
      status: 'Available',
      statusAr: 'متاح',
      progress: 0,
      area: '2,500 m²',
      investment: '2.5M SAR'
    },
    {
      location: 'Jeddah South',
      locationAr: 'جدة الجنوبي',
      status: 'Under Development',
      statusAr: 'قيد التطوير',
      progress: 65,
      area: '3,000 m²',
      investment: '3.2M SAR'
    },
    {
      location: 'Dammam West',
      locationAr: 'الدمام الغربي',
      status: 'Planning',
      statusAr: 'التخطيط',
      progress: 25,
      area: '2,800 m²',
      investment: '2.8M SAR'
    }
  ];

  return (
    <section id="franchise" className="py-20 bg-gradient-to-br from-gray-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold text-gray-900 mb-4 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('franchise.title')}
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('franchise.subtitle')}
          </p>
        </div>

        {/* Why Choose RAMZ */}
        <div className="mb-16">
          <h3 className={`text-3xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {t('franchise.why.title')}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.key}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                
                <h4 className={`text-2xl font-bold text-gray-900 mb-4 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {t(`franchise.why.${benefit.key}`)}
                </h4>
                
                <p className={`text-gray-600 leading-relaxed ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Current Opportunities */}
        <div className="mb-16">
          <h3 className={`text-3xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Current Opportunities' : 'الفرص الحالية'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {opportunities.map((opportunity, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className={`text-xl font-bold text-gray-900 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'ar' ? opportunity.locationAr : opportunity.location}
                  </h4>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    opportunity.progress === 0 ? 'bg-green-100 text-green-800' :
                    opportunity.progress < 50 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  } ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'ar' ? opportunity.statusAr : opportunity.status}
                  </span>
                </div>
                
                {opportunity.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{language.code === 'en' ? 'Progress' : 'التقدم'}</span>
                      <span>{opportunity.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${opportunity.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex justify-between">
                    <span>{language.code === 'en' ? 'Area:' : 'المساحة:'}</span>
                    <span>{opportunity.area}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{language.code === 'en' ? 'Investment:' : 'الاستثمار:'}</span>
                    <span className="font-semibold text-yellow-600">{opportunity.investment}</span>
                  </div>
                </div>
                
                <button className={`w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  <span>{language.code === 'en' ? 'Learn More' : 'اعرف المزيد'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl p-12 shadow-lg">
          <h3 className={`text-3xl font-bold text-gray-900 mb-4 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Ready to Join RAMZ?' : 'مستعد للانضمام إلى رمز؟'}
          </h3>
          
          <p className={`text-xl text-gray-600 mb-8 max-w-2xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'Start your journey with Saudi Arabia\'s fastest growing fuel station network'
              : 'ابدأ رحلتك مع أسرع شبكة محطات وقود نمواً في المملكة العربية السعودية'
            }
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className={`bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {t('franchise.apply')}
            </button>
            
            <button className={`border-2 border-yellow-400 text-yellow-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-400 hover:text-white transition-all ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' ? 'Download Brochure' : 'تحميل الكتيب'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Franchise;
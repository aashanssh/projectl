import React from 'react';
import { Calendar, Play, Image, FileText, Share2, Download, Eye } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const MediaCenter: React.FC = () => {
  const { language } = useLanguage();

  const news = [
    {
      id: '1',
      title: 'RAMZ Opens 50th Station in Saudi Arabia',
      titleAr: 'رمز تفتتح المحطة الخمسين في المملكة العربية السعودية',
      excerpt: 'RAMZ celebrates a major milestone with the opening of its 50th fuel station, marking significant growth in the Kingdom\'s fuel service sector.',
      excerptAr: 'تحتفل رمز بمعلم رئيسي مع افتتاح محطتها الخمسين للوقود، مما يمثل نمواً كبيراً في قطاع خدمات الوقود في المملكة.',
      date: '2024-01-15',
      image: '/media/news1.jpg',
      category: 'Company News',
      categoryAr: 'أخبار الشركة'
    },
    {
      id: '2',
      title: 'New Sustainable Fuel Technology Implementation',
      titleAr: 'تنفيذ تقنية وقود مستدامة جديدة',
      excerpt: 'RAMZ introduces cutting-edge sustainable fuel technology across its network, reducing environmental impact.',
      excerptAr: 'تقدم رمز تقنية وقود مستدامة متطورة عبر شبكتها، مما يقلل من التأثير البيئي.',
      date: '2024-01-10',
      image: '/media/news2.jpg',
      category: 'Innovation',
      categoryAr: 'الابتكار'
    },
    {
      id: '3',
      title: 'Partnership with Leading Automotive Brands',
      titleAr: 'شراكة مع علامات السيارات الرائدة',
      excerpt: 'RAMZ announces strategic partnerships with major automotive brands to enhance customer experience.',
      excerptAr: 'تعلن رمز عن شراكات استراتيجية مع علامات السيارات الكبرى لتعزيز تجربة العملاء.',
      date: '2024-01-05',
      image: '/media/news3.jpg',
      category: 'Partnerships',
      categoryAr: 'الشراكات'
    }
  ];

  const pressReleases = [
    {
      id: '1',
      title: 'Q4 2023 Financial Results',
      titleAr: 'النتائج المالية للربع الرابع 2023',
      date: '2024-01-20',
      summary: 'Strong performance with 25% revenue growth and network expansion to 15 cities.',
      summaryAr: 'أداء قوي مع نمو الإيرادات بنسبة 25% والتوسع في الشبكة إلى 15 مدينة.'
    },
    {
      id: '2',
      title: 'New Franchise Program Launch',
      titleAr: 'إطلاق برنامج الامتياز الجديد',
      date: '2024-01-18',
      summary: 'RAMZ launches comprehensive franchise program to accelerate network growth.',
      summaryAr: 'تطلق رمز برنامج امتياز شامل لتسريع نمو الشبكة.'
    }
  ];

  const mediaKit = [
    {
      name: 'Company Logo',
      nameAr: 'شعار الشركة',
      type: 'Logo',
      typeAr: 'شعار',
      format: 'PNG, SVG',
      size: '2.5 MB'
    },
    {
      name: 'Brand Guidelines',
      nameAr: 'إرشادات العلامة التجارية',
      type: 'PDF',
      typeAr: 'PDF',
      format: 'PDF',
      size: '15.2 MB'
    },
    {
      name: 'Station Photos',
      nameAr: 'صور المحطات',
      type: 'Images',
      typeAr: 'صور',
      format: 'JPG, PNG',
      size: '45.8 MB'
    },
    {
      name: 'Company Presentation',
      nameAr: 'عرض الشركة',
      type: 'Presentation',
      typeAr: 'عرض',
      format: 'PPTX, PDF',
      size: '28.1 MB'
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language.code === 'en' ? 'en-US' : 'ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 pt-32">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className={`text-5xl md:text-6xl font-bold text-gray-900 mb-6 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Media Center' : 'المركز الإعلامي'}
          </h1>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'Stay updated with the latest news, press releases, and media resources from RAMZ' 
              : 'ابق على اطلاع بآخر الأخبار والبيانات الصحفية والموارد الإعلامية من رمز'
            }
          </p>
        </div>

        {/* Latest News */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-gray-900 mb-8 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Latest News' : 'آخر الأخبار'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <Image className="w-16 h-16 text-gray-400" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      {language.code === 'en' ? item.category : item.categoryAr}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Calendar className="w-4 h-4 mr-1 rtl:ml-1 rtl:mr-0" />
                      {formatDate(item.date)}
                    </span>
                  </div>
                  <h3 className={`text-xl font-bold text-gray-900 mb-3 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'en' ? item.title : item.titleAr}
                  </h3>
                  <p className={`text-gray-600 mb-4 line-clamp-3 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'en' ? item.excerpt : item.excerptAr}
                  </p>
                  <div className="flex items-center justify-between">
                    <button className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center">
                      <Eye className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                      {language.code === 'en' ? 'Read More' : 'اقرأ المزيد'}
                    </button>
                    <button className="text-gray-500 hover:text-gray-700">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Press Releases */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-gray-900 mb-8 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Press Releases' : 'البيانات الصحفية'}
          </h2>
          
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="space-y-6">
              {pressReleases.map((release) => (
                <div key={release.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold text-gray-900 mb-2 ${
                        language.code === 'ar' ? 'font-arabic' : ''
                      }`}>
                        {language.code === 'en' ? release.title : release.titleAr}
                      </h3>
                      <p className={`text-gray-600 mb-3 ${
                        language.code === 'ar' ? 'font-arabic' : ''
                      }`}>
                        {language.code === 'en' ? release.summary : release.summaryAr}
                      </p>
                      <div className="flex items-center space-x-4 rtl:space-x-reverse">
                        <button className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center">
                          <FileText className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                          {language.code === 'en' ? 'Read Full Release' : 'اقرأ البيان الكامل'}
                        </button>
                        <button className="text-gray-500 hover:text-gray-700">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <Calendar className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                      {formatDate(release.date)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Media Kit */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-gray-900 mb-8 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Media Kit' : 'الحقيبة الإعلامية'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaKit.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className={`text-lg font-bold text-gray-900 mb-2 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? item.name : item.nameAr}
                </h3>
                <p className={`text-sm text-gray-600 mb-3 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? item.type : item.typeAr}
                </p>
                <div className="text-xs text-gray-500 mb-4">
                  <div>{item.format}</div>
                  <div>{item.size}</div>
                </div>
                <button className="w-full bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors text-sm">
                  <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? 'Download' : 'تحميل'}
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Media Team */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-12 text-center text-white">
          <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Need Media Support?' : 'تحتاج دعم إعلامي؟'}
          </h2>
          <p className={`text-xl mb-8 opacity-90 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'Our media team is here to help with interviews, press inquiries, and media resources' 
              : 'فريقنا الإعلامي هنا لمساعدتك في المقابلات والاستفسارات الصحفية والموارد الإعلامية'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-yellow-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors">
              <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                {language.code === 'en' ? 'Contact Media Team' : 'اتصل بالفريق الإعلامي'}
              </span>
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-yellow-600 transition-colors">
              <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                {language.code === 'en' ? 'Subscribe to Updates' : 'اشترك في التحديثات'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaCenter; 
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Building, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      titleAr: 'الهاتف',
      contact: '+966173143345',
      description: '24/7 Customer Service',
      descriptionAr: 'خدمة العملاء على مدار الساعة',
      color: 'bg-yellow-500'
    },
    {
      icon: Mail,
      title: 'Email',
      titleAr: 'البريد الإلكتروني',
      contact: 'info@ramzpetrol.com',
      description: 'Response within 24 hours',
      descriptionAr: 'رد خلال 24 ساعة',
      color: 'bg-blue-500'
    },
    {
      icon: MapPin,
      title: 'Head Office',
      titleAr: 'المقر الرئيسي',
      contact: 'Riyadh, Saudi Arabia',
      contactAr: 'الرياض، المملكة العربية السعودية',
      description: 'King Fahd Road, Business District',
      descriptionAr: 'طريق الملك فهد، الحي التجاري',
      color: 'bg-green-500'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      titleAr: 'ساعات العمل',
      contact: 'Sunday - Thursday',
      contactAr: 'الأحد - الخميس',
      description: '8:00 AM - 6:00 PM',
      descriptionAr: '8:00 صباحاً - 6:00 مساءً',
      color: 'bg-purple-500'
    }
  ];

  const departments = [
    {
      name: 'Customer Service',
      nameAr: 'خدمة العملاء',
      email: 'customerservice@ramzpetrol.com',
      phone: '+966173143345',
      description: 'General inquiries and support',
      descriptionAr: 'الاستفسارات العامة والدعم'
    },
    {
      name: 'Business Development',
      nameAr: 'تطوير الأعمال',
      email: 'business@ramzpetrol.com',
      phone: '+966173143345',
      description: 'Partnerships and opportunities',
      descriptionAr: 'الشراكات والفرص'
    },
    {
      name: 'Technical Support',
      nameAr: 'الدعم التقني',
      email: 'tech@ramzpetrol.com',
      phone: '+966173143345',
      description: 'Technical issues and app support',
      descriptionAr: 'المشاكل التقنية ودعم التطبيق'
    },
    {
      name: 'Media Relations',
      nameAr: 'العلاقات الإعلامية',
      email: 'media@ramzpetrol.com',
      phone: '+966173143345',
      description: 'Press inquiries and media support',
      descriptionAr: 'الاستفسارات الصحفية والدعم الإعلامي'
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
            {language.code === 'en' ? 'Contact Us' : 'اتصل بنا'}
          </h1>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'Get in touch with our team. We\'re here to help and answer any questions you may have.' 
              : 'تواصل مع فريقنا. نحن هنا للمساعدة والإجابة على أي أسئلة قد تكون لديك.'
            }
          </p>
        </div>

        {/* Contact Information */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Get in Touch' : 'تواصل معنا'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                <div className={`w-16 h-16 ${info.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold text-gray-900 mb-3 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? info.title : info.titleAr}
                </h3>
                <div className="text-lg font-semibold text-gray-800 mb-2">
                  {language.code === 'en' ? info.contact : info.contactAr}
                </div>
                <p className={`text-gray-600 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? info.description : info.descriptionAr}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form and Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Form */}
          <div>
            <h2 className={`text-3xl font-bold text-gray-900 mb-8 ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' ? 'Send us a Message' : 'أرسل لنا رسالة'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'en' ? 'Full Name' : 'الاسم الكامل'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder={language.code === 'en' ? 'Enter your full name' : 'أدخل اسمك الكامل'}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'en' ? 'Email' : 'البريد الإلكتروني'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder={language.code === 'en' ? 'Enter your email' : 'أدخل بريدك الإلكتروني'}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'en' ? 'Phone' : 'الهاتف'}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder={language.code === 'en' ? 'Enter your phone number' : 'أدخل رقم هاتفك'}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                    language.code === 'ar' ? 'font-arabic' : ''
                  }`}>
                    {language.code === 'en' ? 'Subject' : 'الموضوع'}
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  >
                    <option value="">{language.code === 'en' ? 'Select a subject' : 'اختر موضوعاً'}</option>
                    <option value="general">{language.code === 'en' ? 'General Inquiry' : 'استفسار عام'}</option>
                    <option value="support">{language.code === 'en' ? 'Technical Support' : 'الدعم التقني'}</option>
                    <option value="business">{language.code === 'en' ? 'Business Partnership' : 'شراكة تجارية'}</option>
                    <option value="feedback">{language.code === 'en' ? 'Feedback' : 'تعليق'}</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? 'Message' : 'الرسالة'}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder={language.code === 'en' ? 'Enter your message here...' : 'أدخل رسالتك هنا...'}
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition-colors font-semibold flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
                <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                  {language.code === 'en' ? 'Send Message' : 'إرسال الرسالة'}
                </span>
              </button>
            </form>
          </div>

          {/* Map and Office Info */}
          <div>
            <h2 className={`text-3xl font-bold text-gray-900 mb-8 ${
              language.code === 'ar' ? 'font-arabic' : ''
            }`}>
              {language.code === 'en' ? 'Visit Our Office' : 'زر مكتبنا'}
            </h2>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-16 h-16 text-gray-400" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <Building className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0" />
                  <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? 'RAMZ Headquarters' : 'المقر الرئيسي لرمز'}
                  </span>
                </div>
                <div className="flex items-center text-gray-700">
                  <MapPin className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0" />
                  <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' 
                      ? 'King Fahd Road, Business District, Riyadh, Saudi Arabia' 
                      : 'طريق الملك فهد، الحي التجاري، الرياض، المملكة العربية السعودية'
                    }
                  </span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Clock className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0" />
                  <span className={`${language.code === 'en' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' 
                      ? 'Sunday - Thursday: 8:00 AM - 6:00 PM' 
                      : 'الأحد - الخميس: 8:00 صباحاً - 6:00 مساءً'
                    }
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-6 text-white">
              <h3 className={`text-xl font-bold mb-4 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {language.code === 'en' ? 'Need Immediate Help?' : 'تحتاج مساعدة فورية؟'}
              </h3>
              <p className={`mb-4 opacity-90 ${
                language.code === 'ar' ? 'font-arabic' : ''
              }`}>
                {language.code === 'en' 
                  ? 'Call our 24/7 customer service hotline for immediate assistance.' 
                  : 'اتصل بخط المساعدة للعملاء على مدار الساعة للحصول على مساعدة فورية.'
                }
              </p>
              <button className="bg-white text-yellow-600 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-semibold w-full">
                <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                  {language.code === 'en' ? 'Call Now: +966173143345' : 'اتصل الآن:+966173143345'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Department Contacts */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Contact Specific Departments' : 'اتصل بأقسام محددة'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className={`text-lg font-bold text-gray-900 mb-3 text-center ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? dept.name : dept.nameAr}
                </h3>
                <p className={`text-sm text-gray-600 mb-4 text-center ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? dept.description : dept.descriptionAr}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Mail className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    <span className="truncate">{dept.email}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    <span>{dept.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-12 text-center text-white">
          <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Ready to Get Started?' : 'مستعد للبدء؟'}
          </h2>
          <p className={`text-xl mb-8 opacity-90 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'Contact us today and let\'s discuss how we can help you with your fuel service needs.' 
              : 'اتصل بنا اليوم ودعنا نناقش كيف يمكننا مساعدتك في احتياجات خدمات الوقود.'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-yellow-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors">
              <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                {language.code === 'en' ? 'Schedule a Meeting' : 'جدولة اجتماع'}
              </span>
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-yellow-600 transition-colors">
              <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                {language.code === 'en' ? 'Download Brochure' : 'تحميل الكتيب'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact; 
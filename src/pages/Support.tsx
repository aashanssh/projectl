import React, { useState } from 'react';
import { HelpCircle, MessageCircle, Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Support: React.FC = () => {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const supportCategories = [
    {
      id: 'technical',
      title: 'Technical Support',
      titleAr: 'الدعم التقني',
      description: 'Help with app, website, or technical issues',
      descriptionAr: 'مساعدة في التطبيق أو الموقع أو المشاكل التقنية',
      icon: HelpCircle,
      color: 'bg-blue-500'
    },
    {
      id: 'billing',
      title: 'Billing & Payments',
      titleAr: 'الفواتير والمدفوعات',
      description: 'Questions about charges, refunds, or payment methods',
      descriptionAr: 'أسئلة حول الرسوم أو الاسترداد أو طرق الدفع',
      icon: MessageCircle,
      color: 'bg-green-500'
    },
    {
      id: 'general',
      title: 'General Inquiries',
      titleAr: 'استفسارات عامة',
      description: 'General questions about our services',
      descriptionAr: 'أسئلة عامة حول خدماتنا',
      icon: MessageCircle,
      color: 'bg-yellow-500'
    }
  ];

  const faqs = [
    {
      question: 'How can I find the nearest RAMZ station?',
      questionAr: 'كيف يمكنني العثور على أقرب محطة رمز؟',
      answer: 'Use our interactive map on the Stations page or call our support line for assistance.',
      answerAr: 'استخدم خريطتنا التفاعلية في صفحة المحطات أو اتصل بخط الدعم للمساعدة.'
    },
    {
      question: 'What payment methods do you accept?',
      questionAr: 'ما هي طرق الدفع التي تقبلونها؟',
      answer: 'We accept cash, credit cards, and mobile payments through various platforms.',
      answerAr: 'نقبل النقد وبطاقات الائتمان والمدفوعات عبر الهاتف المحمول من خلال منصات مختلفة.'
    },
    {
      question: 'Are your stations open 24/7?',
      questionAr: 'هل محطاتكم مفتوحة على مدار الساعة؟',
      answer: 'Most of our stations operate 24/7, but some may have reduced hours during prayer times.',
      answerAr: 'معظم محطاتنا تعمل على مدار الساعة، لكن بعضها قد يكون له ساعات محدودة خلال أوقات الصلاة.'
    }
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      titleAr: 'الهاتف',
      value: '+966173143345',
      action: 'tel:+966173143345'
    },
    {
      icon: Mail,
      title: 'Email',
      titleAr: 'البريد الإلكتروني',
      value: 'info@ramz.network',
      action: 'mailto:info@ramz.network'
    },
    {
      icon: MapPin,
      title: 'Head Office',
      titleAr: 'المقر الرئيسي',
      value: 'Riyadh, Saudi Arabia',
      valueAr: 'الرياض، المملكة العربية السعودية',
      action: null
    },
    {
      icon: Clock,
      title: 'Support Hours',
      titleAr: 'ساعات الدعم',
      value: '24/7',
      action: null
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && selectedCategory) {
      const subject = `Support Request - ${selectedCategory}`;
      const body = `Category: ${selectedCategory}%0A%0AMessage:%0A${encodeURIComponent(message)}`;

      // Open user's email client with prefilled info
      window.location.href = `mailto:info@ramz.network?subject=${encodeURIComponent(subject)}&body=${body}`;

      setIsSubmitted(true);
      setMessage('');
      setSelectedCategory('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 pt-32">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className={`text-5xl md:text-6xl font-bold text-gray-900 mb-6 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Support & Contact' : 'الدعم والاتصال'}
          </h1>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' 
              ? 'We\'re here to help! Get in touch with our support team for any questions or assistance you need.' 
              : 'نحن هنا للمساعدة! تواصل مع فريق الدعم لدينا لأي أسئلة أو مساعدة تحتاجها.'
            }
          </p>
        </div>

        {/* Support Categories */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'How Can We Help?' : 'كيف يمكننا المساعدة؟'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportCategories.map((category) => (
              <div key={category.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow text-center">
                <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? category.title : category.titleAr}
                </h3>
                <p className={`text-gray-600 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? category.description : category.descriptionAr}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Contact Information' : 'معلومات الاتصال'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? info.title : info.titleAr}
                </h3>
                {info.action ? (
                  <a 
                    href={info.action}
                    className={`text-yellow-600 hover:text-yellow-700 transition-colors ${
                      language.code === 'ar' ? 'font-arabic' : ''
                    }`}
                  >
                    {language.code === 'en' ? info.value : (info.valueAr || info.value)}
                  </a>
                ) : (
                  <p className={`text-gray-600 ${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? info.value : (info.valueAr || info.value)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Send Us a Message' : 'أرسل لنا رسالة'}
          </h2>
          
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg">
              {/* Category Selection */}
              <div className="mb-6">
                <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? 'Category' : 'الفئة'}
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="">{language.code === 'en' ? 'Select a category' : 'اختر فئة'}</option>
                  {supportCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {language.code === 'en' ? category.title : category.titleAr}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className={`block text-sm font-medium text-gray-700 mb-2 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? 'Message' : 'الرسالة'}
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder={language.code === 'en' ? 'Tell us how we can help you...' : 'أخبرنا كيف يمكننا مساعدتك...'}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition-colors flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
                <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                  {language.code === 'en' ? 'Send Message' : 'إرسال الرسالة'}
                </span>
              </button>

              {/* Success Message */}
              {isSubmitted && (
                <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
                  <span className={`${language.code === 'ar' ? 'font-arabic' : ''}`}>
                    {language.code === 'en' ? 'Message window opened in your mail client!' : 'تم فتح الرسالة في بريدك الإلكتروني!'}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 ${
            language.code === 'ar' ? 'font-arabic' : ''
          }`}>
            {language.code === 'en' ? 'Frequently Asked Questions' : 'الأسئلة الشائعة'}
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className={`text-lg font-semibold text-gray-900 mb-3 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? faq.question : faq.questionAr}
                </h3>
                <p className={`text-gray-600 ${
                  language.code === 'ar' ? 'font-arabic' : ''
                }`}>
                  {language.code === 'en' ? faq.answer : faq.answerAr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;

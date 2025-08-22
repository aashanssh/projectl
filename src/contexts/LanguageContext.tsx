import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const languages: Record<string, Language> = {
  en: { code: 'en', name: 'English', dir: 'ltr' },
  ar: { code: 'ar', name: 'العربية', dir: 'rtl' }
};

const translations: Record<string, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.stations': 'Stations',
    'nav.services': 'Services',
    'nav.franchise': 'Franchise',
    'nav.projects': 'Projects',
    'nav.about': 'About Us',
    'nav.media': 'Media Center',
    'nav.support': 'Support',
    'nav.careers': 'Careers',
    'nav.fuel-prices': 'Fuel Prices',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Your Trusted Fuel Partner',
    'hero.subtitle': 'Premium fuel stations across Saudi Arabia with exceptional service and modern facilities',
    'hero.cta.stations': 'Find Nearest Station',
    'hero.cta.franchise': 'Join Our Network',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Complete automotive solutions at every RAMZ station',
    'services.fuel': 'Premium Fuel',
    'services.fuel.desc': 'High-quality gasoline and diesel',
    'services.wash': 'Car Wash',
    'services.wash.desc': 'Professional car cleaning services',
    'services.oil': 'Oil Change',
    'services.oil.desc': 'Quick and reliable oil change service',
    'services.maintenance': 'Maintenance',
    'services.maintenance.desc': 'Basic automotive maintenance',
    'services.shop': 'Convenience Store',
    'services.shop.desc': 'Snacks, drinks, and essentials',
    'services.atm': 'ATM Services',
    'services.atm.desc': 'Banking services available 24/7',
    
    // Stations
    'stations.title': 'Our Stations',
    'stations.subtitle': 'Find RAMZ stations near you',
    'stations.filter.city': 'Filter by City',
    'stations.filter.service': 'Filter by Service',
    'stations.status.open': 'Open',
    'stations.status.closed': 'Closed',
    'stations.status.prayer': 'Prayer Break',
    'stations.status.fueling': 'Fueling',
    
    // Franchise
    'franchise.title': 'Join RAMZ Network',
    'franchise.subtitle': 'Partner with Saudi Arabia\'s fastest growing fuel station brand',
    'franchise.why.title': 'Why Choose RAMZ?',
    'franchise.why.brand': 'Strong Brand Identity',
    'franchise.why.support': 'Comprehensive Support',
    'franchise.why.returns': 'Proven Returns',
    'franchise.apply': 'Apply for Franchise',
    
    // Footer
    'footer.about': 'About RAMZ',
    'footer.about.text': 'Leading fuel station network in Saudi Arabia, committed to excellence and customer satisfaction.',
    'footer.quick-links': 'Quick Links',
    'footer.contact': 'Contact Info',
    'footer.follow': 'Follow Us',
    'footer.rights': '© 2023 RAMZ Petrol Stations. All rights reserved.',
    
    // Common
    'common.loading': 'Loading...',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.reset': 'Reset',
    'common.apply': 'Apply',
    'common.cancel': 'Cancel',
    'common.submit': 'Submit',
    'common.close': 'Close',
    'common.more': 'Learn More',
    'common.contact': 'Contact Us',
    'common.phone': 'Phone',
    'common.email': 'Email',
    'common.address': 'Address',
    'common.hours': 'Working Hours'
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.stations': 'المحطات',
    'nav.services': 'الخدمات',
    'nav.franchise': 'الامتياز',
    'nav.projects': 'المشاريع',
    'nav.about': 'من نحن',
    'nav.media': 'المركز الإعلامي',
    'nav.support': 'الدعم',
    'nav.careers': 'الوظائف',
    'nav.fuel-prices': 'أسعار الوقود',
    'nav.contact': 'اتصل بنا',
    
    // Hero Section
    'hero.title': 'شريكك الموثوق للوقود',
    'hero.subtitle': 'محطات وقود متميزة في جميع أنحاء المملكة العربية السعودية مع خدمة استثنائية ومرافق حديثة',
    'hero.cta.stations': 'اعثر على أقرب محطة',
    'hero.cta.franchise': 'انضم إلى شبكتنا',
    
    // Services
    'services.title': 'خدماتنا',
    'services.subtitle': 'حلول السيارات الشاملة في كل محطة رمز',
    'services.fuel': 'وقود متميز',
    'services.fuel.desc': 'بنزين وديزل عالي الجودة',
    'services.wash': 'غسيل السيارات',
    'services.wash.desc': 'خدمات تنظيف السيارات المهنية',
    'services.oil': 'تغيير الزيت',
    'services.oil.desc': 'خدمة تغيير الزيت السريعة والموثوقة',
    'services.maintenance': 'الصيانة',
    'services.maintenance.desc': 'صيانة السيارات الأساسية',
    'services.shop': 'متجر صغير',
    'services.shop.desc': 'وجبات خفيفة ومشروبات وأساسيات',
    'services.atm': 'خدمات الصراف الآلي',
    'services.atm.desc': 'الخدمات المصرفية متاحة على مدار الساعة',
    
    // Stations
    'stations.title': 'محطاتنا',
    'stations.subtitle': 'اعثر على محطات رمز بالقرب منك',
    'stations.filter.city': 'تصفية حسب المدينة',
    'stations.filter.service': 'تصفية حسب الخدمة',
    'stations.status.open': 'مفتوح',
    'stations.status.closed': 'مغلق',
    'stations.status.prayer': 'استراحة صلاة',
    'stations.status.fueling': 'تزويد بالوقود',
    
    // Franchise
    'franchise.title': 'انضم إلى شبكة رمز',
    'franchise.subtitle': 'شارك مع أسرع علامة تجارية نمواً لمحطات الوقود في المملكة العربية السعودية',
    'franchise.why.title': 'لماذا تختار رمز؟',
    'franchise.why.brand': 'هوية تجارية قوية',
    'franchise.why.support': 'دعم شامل',
    'franchise.why.returns': 'عوائد مثبتة',
    'franchise.apply': 'تقدم للحصول على الامتياز',
    
    // Footer
    'footer.about': 'حول رمز',
    'footer.about.text': 'شبكة محطات الوقود الرائدة في المملكة العربية السعودية، ملتزمة بالتميز ورضا العملاء.',
    'footer.quick-links': 'روابط سريعة',
    'footer.contact': 'معلومات الاتصال',
    'footer.follow': 'تابعنا',
    'footer.rights': '© 2023 محطات رمز للوقود. جميع الحقوق محفوظة.',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.search': 'بحث',
    'common.filter': 'تصفية',
    'common.reset': 'إعادة تعيين',
    'common.apply': 'تطبيق',
    'common.cancel': 'إلغاء',
    'common.submit': 'إرسال',
    'common.close': 'إغلاق',
    'common.more': 'اعرف المزيد',
    'common.contact': 'اتصل بنا',
    'common.phone': 'الهاتف',
    'common.email': 'البريد الإلكتروني',
    'common.address': 'العنوان',
    'common.hours': 'ساعات العمل'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(languages.en);

  useEffect(() => {
    const savedLang = localStorage.getItem('ramz-language');
    if (savedLang && languages[savedLang]) {
      setLanguage(languages[savedLang]);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dir = language.dir;
    document.documentElement.lang = language.code;
    localStorage.setItem('ramz-language', language.code);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(current => current.code === 'en' ? languages.ar : languages.en);
  };

  const t = (key: string): string => {
    return translations[language.code][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
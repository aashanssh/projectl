import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Franchises: React.FC = () => {
  const { language } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const showcaseImages = [
    "/showcase/brochure_page-0001 - Copy - Copy.jpg",
    "/showcase/brochure_page-0003.jpg",
    "/showcase/brochure_page-0007.jpg",
    "/showcase/brochure_page-0012.jpg",
    "/showcase/brochure_page-0013.jpg",
    "/showcase/brochure_page-0016.jpg",
    "/showcase/brochure_page-0017.jpg",
    "/showcase/brochure_page-0026.jpg",
    "/showcase/brochure_page-0027.jpg",
    "/showcase/brochure_page-0031.jpg",
    "/showcase/brochure_page-0032.jpg",
    "/showcase/brochure_page-0033.jpg",
    "/showcase/brochure_page-0061.jpg",
    "/showcase/brochure_page-0063.jpg",
    "/showcase/brochure_page-0092.jpg",
    "/showcase/brochure_page-0095.jpg",
    "/showcase/brochure_page-0105.jpg",
    "/showcase/brochure_page-0106.jpg",
    "/showcase/brochure_page-0108.jpg"
  ];

  // Auto-change background image every 6.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % showcaseImages.length
      );
    }, 6500); // 6.5 seconds

    return () => clearInterval(interval);
  }, [showcaseImages.length]);

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Gallery */}
      <div className="fixed inset-0 w-full h-full z-0">
        <img
          src={showcaseImages[currentImageIndex]}
          alt={`RAMZ Brochure ${currentImageIndex + 1}`}
          className="w-full h-full object-cover"
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/25"></div>
      </div>

      {/* Left Side Slider */}
      <div className="fixed left-0 top-0 w-20 h-full z-20 bg-gradient-to-r from-black/50 to-transparent">
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          {showcaseImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-white scale-125 shadow-lg' 
                  : 'bg-white/50 hover:bg-white/75 hover:scale-110'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen pt-32">
        <div className="max-w-7xl mx-auto px-4 py-20">
          {/* Page Header */}
          <div className="text-center mb-20">
            <h1 className="font-bold text-5xl md:text-7xl text-white mb-6 drop-shadow-2xl">
              {language.code === 'en' ? 'Franchises' : 'الامتيازات'}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
              {language.code === 'en' 
                ? 'Discover our network of premium fuel stations and business opportunities across Saudi Arabia' 
                : 'اكتشف شبكتنا من محطات الوقود المتميزة وفرص الأعمال في جميع أنحاء المملكة العربية السعودية'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Franchises; 
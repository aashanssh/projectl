import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const loadingTexts = [
    "Initializing RAMZ...",
    "Loading stations...",
    "Preparing maps...",
    "Setting up services...",
    "Almost ready...",
    "Welcome to RAMZ!"
  ];

  useEffect(() => {
    const tl = gsap.timeline();

    // Initial logo animation
    tl.fromTo(logoRef.current, 
      { scale: 0, rotation: -180, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
    );

    // Logo floating animation
    tl.to(logoRef.current, {
      y: -20,
      duration: 0.5,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    }, "-=0.3");

    // Progress bar animation
    tl.to(progressRef.current, {
      width: "100%",
      duration: 1.5,
      ease: "power2.inOut",
      onUpdate: function() {
        const progress = Math.round(this.progress() * 100);
        setProgress(progress);
      }
    }, "-=0.3");

    // Text animation sequence - faster transitions
    loadingTexts.forEach((text, index) => {
      tl.to(textRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.1,
        ease: "power2.inOut"
      });
      tl.call(() => setCurrentText(text));
      tl.to(textRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.2,
        ease: "back.out(1.7)"
      });
      tl.to(textRef.current, {
        opacity: 1,
        duration: 0.2
      });
    });

    // Final completion
    tl.to(containerRef.current, {
      opacity: 0,
      scale: 1.1,
      duration: 0.3,
      ease: "power2.inOut",
      onComplete: () => {
        setTimeout(onComplete, 100);
      }
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 flex flex-col items-center justify-center"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main logo */}
      <div
        ref={logoRef}
        className="relative z-10 mb-8"
      >
        <img
          src="/logo.png"
          alt="RAMZ Logo"
          className="w-32 h-32 md:w-48 md:h-48 drop-shadow-2xl"
        />
        <div className="absolute inset-0 rounded-full bg-yellow-300 opacity-30 animate-ping"></div>
      </div>

      {/* Loading text */}
      <div
        ref={textRef}
        className="text-white text-xl md:text-2xl font-bold mb-8 text-center z-10"
      >
        {currentText}
      </div>

      {/* Progress bar */}
      <div className="w-64 md:w-96 bg-white/20 rounded-full h-3 overflow-hidden z-10">
        <div
          ref={progressRef}
          className="h-full bg-white rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress percentage */}
      <div className="text-white text-lg font-semibold mt-4 z-10">
        {progress}%
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-10 left-10 w-20 h-20 border-2 border-white/30 rounded-full animate-spin"></div>
      <div className="absolute top-10 right-10 w-16 h-16 border-2 border-white/20 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
      <div className="absolute top-1/4 left-1/4 w-12 h-12 border-2 border-white/25 rounded-full animate-ping"></div>
      <div className="absolute bottom-1/4 right-1/4 w-10 h-10 border-2 border-white/15 rounded-full animate-pulse"></div>
    </div>
  );
};

export default LoadingScreen; 
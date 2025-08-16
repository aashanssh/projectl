import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Hero from './components/Home/Hero';
import Services from './components/Home/Services';
import StationsMap from './components/Home/StationsMap';
import Franchise from './components/Home/Franchise';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <Services />
          <StationsMap />
          <Franchise />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;

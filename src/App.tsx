import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Hero from './components/Home/Hero';
import Services from './components/Home/Services';

// Import page components
import Stations from './pages/Stations';
import Franchises from './pages/Franchises';
import Projects from './pages/Projects';
import AboutUs from './pages/AboutUs';
import MediaCenter from './pages/MediaCenter';
import Support from './pages/Support';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Header />
          <Routes>
            <Route path="/" element={
              <main>
                <Hero />
                <Services />
              </main>
            } />
            <Route path="/stations" element={<Stations />} />
            <Route path="/franchises" element={<Franchises />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/media" element={<MediaCenter />} />
            <Route path="/support" element={<Support />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;

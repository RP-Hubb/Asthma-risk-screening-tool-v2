import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { Screening } from './pages/Screening/Screening';

import { Result } from './pages/Result/Result';
import { Comparison } from './pages/Comparison/Comparison';
import { Methodology } from './pages/Methodology/Methodology';

function App() {
  const [currentRoute, setCurrentRoute] = useState('dashboard');
  const [predictionResult, setPredictionResult] = useState(null);
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);

  // Auto-dismiss splash screen
  useEffect(() => {
    if (!showSplash) return;
    const fadeTimer = setTimeout(() => {
      setSplashFading(true);
    }, 2500); // Show for 2.5 seconds

    const removeTimer = setTimeout(() => {
      setShowSplash(false);
    }, 3300); // 2500 + 800ms fade transition

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [showSplash]);

  // Simple hash-based router
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'dashboard';
      setCurrentRoute(hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // initial check
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route) => {
    window.location.hash = route;
  };

  const handleSplashClick = () => {
    if (splashFading) return;
    setSplashFading(true);
    setTimeout(() => {
      setShowSplash(false);
    }, 800);
  };

  const renderPage = () => {
    switch(currentRoute) {
      case 'dashboard':
        return <Dashboard navigateTo={navigateTo} />;
      case 'screening':
        return (
          <Screening 
            onComplete={(res) => {
              setPredictionResult(res);
              navigateTo('result');
            }} 
          />
        );
      case 'result':
        return <Result result={predictionResult} navigateTo={navigateTo} />;
      case 'comparison':
        return <Comparison />;
      case 'methodology':
        return <Methodology />;
      default:
        return <Dashboard navigateTo={navigateTo} />;
    }
  };

  return (
    <>
      {showSplash && (
        <div className={`splash-screen ${splashFading ? 'fade-out' : ''}`} onClick={handleSplashClick}>
          <div className="splash-content">
            <div className="splash-logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
            </div>
            <h1 className="splash-title">
              <span className="splash-word">Asthma&nbsp;</span>
              <span className="splash-word">Risk&nbsp;</span>
              <span className="splash-word">Screening</span>
            </h1>
            <p className="splash-subtitle">Powered by XGBoost Machine Learning</p>
            
            <div className="splash-prompt" style={{ opacity: 0.8 }}>
              <span className="pulse-dot"></span> Initializing System...
            </div>
          </div>
          
          {/* Progress bar at bottom */}
          <div className="splash-progress">
            <div className="splash-progress-fill"></div>
          </div>
        </div>
      )}
      
      {(!showSplash || splashFading) && (
        <Layout currentRoute={currentRoute} navigateTo={navigateTo}>
          {renderPage()}
        </Layout>
      )}
    </>
  );
}

export default App;

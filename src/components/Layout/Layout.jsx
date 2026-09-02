import React, { useState } from 'react';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import './Layout.css';

export const Layout = ({ children, currentRoute = 'dashboard', navigateTo }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route) => {
    navigateTo(route);
    setMobileMenuOpen(false);
  };

  return (
    <div className="layout">
      <header className="header">

        <div className="container header-content">
          <div className="logo" onClick={() => navigateTo('dashboard')} style={{ cursor: 'pointer' }}>
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path stroke="var(--primary-color)" d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <div className="logo-text-group">
              <span className="logo-text">ASTHMA RISK SCREENING</span>
              <span className="logo-subtext mono">CLINICAL DECISION SUPPORT</span>
            </div>
          </div>
          <nav className="nav">
            <div className="nav-links">
              <a href="#dashboard" className={`nav-link ${currentRoute === 'dashboard' ? 'active' : ''}`}>[ DASHBOARD ]</a>
              <a href="#screening" className={`nav-link ${currentRoute === 'screening' ? 'active' : ''}`}>[ SCREENING ]</a>
              <a href="#comparison" className={`nav-link ${currentRoute === 'comparison' ? 'active' : ''}`}>[ MODEL METRICS ]</a>
              <a href="#methodology" className={`nav-link ${currentRoute === 'methodology' ? 'active' : ''}`}>[ METHODOLOGY ]</a>
            </div>

            {/* Hamburger button — mobile only */}
            <button 
              className="hamburger-btn" 
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>

            <div className="nav-actions">
              <ThemeToggle />
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div 
        className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`} 
        onClick={() => setMobileMenuOpen(false)} 
      />
      
      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <button className="mobile-nav-close" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <div className="mobile-nav-links">
          <a href="#dashboard" className={`nav-link ${currentRoute === 'dashboard' ? 'active' : ''}`} onClick={() => handleNavClick('dashboard')}>DASHBOARD</a>
          <a href="#screening" className={`nav-link ${currentRoute === 'screening' ? 'active' : ''}`} onClick={() => handleNavClick('screening')}>SCREENING</a>
          <a href="#comparison" className={`nav-link ${currentRoute === 'comparison' ? 'active' : ''}`} onClick={() => handleNavClick('comparison')}>MODEL METRICS</a>
          <a href="#methodology" className={`nav-link ${currentRoute === 'methodology' ? 'active' : ''}`} onClick={() => handleNavClick('methodology')}>METHODOLOGY</a>
        </div>
      </div>
      
      <main className="main-content container animate-fade-in">
        {children}
      </main>
      
      <footer className="footer">
        <div className="container footer-grid mono">
          <div className="footer-col">
            <strong>WARNING: FOR EDUCATIONAL & RESEARCH PURPOSES ONLY.</strong>
            <p>NOT A DIAGNOSTIC SYSTEM. NO MEDICAL ADVICE IS PROVIDED.</p>
          </div>
          <div className="footer-col align-right">
            <p>UIZZE / IMPECCABLE DESIGN SYSTEM</p>
            <p>BUILD: 2026.09.02-STABLE</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import SecondaryNav from './components/SecondaryNav.jsx';
import Hero from './components/Hero.jsx';
import ProblemsSolutions from './components/ProblemsSolutions.jsx';
import ManualGuide from './components/ManualGuide.jsx';
import FaqSection from './components/FaqSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import DownloadModal from './components/DownloadModal.jsx';
import Footer from './components/Footer.jsx';
import FeedbackPage from './components/FeedbackPage.jsx';
import PrivacyPolicyPage from './components/PrivacyPolicyPage.jsx';

const TAB_PATHS = {
  home: '/',
  manual: '/podrecznik',
  feedback: '/opinia',
  privacy: '/polityka-prywatnosci',
};

function getTabFromPath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '').toLowerCase() || '/';
  if (clean === '/polityka-prywatnosci' || clean === '/privacy' || clean === '/privacy-policy') {
    return 'privacy';
  }
  if (clean === '/podrecznik') {
    return 'manual';
  }
  if (clean === '/opinia') {
    return 'feedback';
  }
  return 'home';
}

export default function App() {
  const [activeTab, setActiveTabState] = useState(() => getTabFromPath(window.location.pathname)); // 'home' | 'manual' | 'feedback' | 'privacy'
  const [activeManualStep, setActiveManualStep] = useState(0);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [appInfo, setAppInfo] = useState(null);
  const [faqData, setFaqData] = useState([]);

  const setActiveTab = (tabName) => {
    setActiveTabState(tabName);
    const targetPath = TAB_PATHS[tabName] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setActiveTabState(getTabFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activeTab === 'privacy') {
      document.title = 'Polityka prywatności — Dinner App (Ewidencja Obiadów Szkolnych)';
    } else if (activeTab === 'manual') {
      document.title = 'Podręcznik — Dinner App (Ewidencja Obiadów Szkolnych)';
    } else {
      document.title = 'Ewidencja Obiadów Szkolnych — Darmowy program dla stołówek szkolnych';
    }
  }, [activeTab]);

  useEffect(() => {
    // Pobierz informacje z backendu FastAPI
    fetch('/api/info')
      .then(res => res.ok ? res.json() : null)
      .then(data => data && setAppInfo(data))
      .catch(() => console.log('Używam danych domyślnych aplikacji'));

    fetch('/api/faq')
      .then(res => res.ok ? res.json() : null)
      .then(data => data && setFaqData(data.faq || []))
      .catch(() => console.log('Używam danych domyślnych FAQ'));
  }, []);

  const handleOpenDownload = () => {
    setIsDownloadOpen(true);
  };

  const handleCloseDownload = () => {
    setIsDownloadOpen(false);
  };

  const handleOpenManual = (stepIndex = 0) => {
    setActiveManualStep(stepIndex);
    setActiveTab('manual');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFeedback = () => {
    setActiveTab('feedback');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPrivacy = () => {
    setActiveTab('privacy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = () => {
    setActiveTab('home');
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* 1. Główny pasek nawigacyjny: TYLKO wybór pomiędzy stronami ('Główna' / 'Podręcznik' / 'Zostaw opinię') */}
      <Navbar
        onDownloadClick={handleOpenDownload}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* 2. Pasek podrzędny (SecondaryNav w stylu Google One): pojawia się wyłącznie na Stronie Głównej po zjechaniu niżej */}
      {activeTab === 'home' && (
        <SecondaryNav activeTab={activeTab} />
      )}

      <main className="flex-grow">
        {/* Widok: Strona Główna */}
        {activeTab === 'home' && (
          <>
            <Hero 
              onDownloadClick={handleOpenDownload} 
              onOpenManual={() => handleOpenManual(0)} 
            />

            <ProblemsSolutions 
              onOpenManual={() => handleOpenManual(0)} 
            />

            <FaqSection 
              faqList={faqData}
              onContactClick={handleContactClick} 
            />

            <ContactSection />
          </>
        )}

        {/* Widok: Dedykowany Podręcznik (Układ książki z bocznym spisem treści i personalizowanym FAQ) */}
        {activeTab === 'manual' && (
          <div className="animate-fadeIn">
            <ManualGuide 
              onDownloadClick={handleOpenDownload}
            />

            <ContactSection />
          </div>
        )}

        {/* Widok: Zostaw opinię */}
        {activeTab === 'feedback' && (
          <div className="animate-fadeIn">
            <FeedbackPage 
              onDownloadClick={handleOpenDownload}
            />
          </div>
        )}

        {/* Widok: Polityka prywatności (/polityka-prywatnosci) */}
        {activeTab === 'privacy' && (
          <div className="animate-fadeIn">
            <PrivacyPolicyPage />
          </div>
        )}
      </main>

      <Footer 
        onOpenManual={() => handleOpenManual(0)} 
        onOpenFeedback={handleOpenFeedback}
        onOpenPrivacy={handleOpenPrivacy}
        onDownloadClick={handleOpenDownload} 
      />

      <DownloadModal
        isOpen={isDownloadOpen}
        onClose={handleCloseDownload}
        appInfo={appInfo}
      />
    </div>
  );
}

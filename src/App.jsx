import React, { useState, useEffect, useCallback } from 'react';
import { COMPANY_INFO } from './data.js';
import { Navbar, Footer, ProjectModal, BackToTop, Toast } from './components/shared.jsx';
import { HomePage, AboutPage, ServicesPage, SolutionsPage, ProjectsPage, ContactPage } from './pages/pages.jsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [preselectedService, setPreselectedService] = useState(null);
  const [highlightServiceId, setHighlightServiceId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2800);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(COMPANY_INFO.email);
    showToast('Email copied: players.technology77@gmail.com');
  }, [showToast]);

  const handleNavigate = useCallback((pageId, options = {}) => {
    setCurrentPage(pageId);
    setPreselectedService(options.preselectedService || null);
    setHighlightServiceId(options.highlightServiceId || null);
    if (!options.highlightServiceId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Update document title dynamically per page
  useEffect(() => {
    const pageTitles = {
      home: 'PLAYERS — Building the Future with Technology & AI',
      about: 'About — PLAYERS Technology',
      services: 'Services — PLAYERS Technology',
      solutions: 'Solutions — PLAYERS Technology',
      projects: 'Projects & Portfolio — PLAYERS Technology',
      contact: 'Contact — PLAYERS Technology',
    };
    document.title = pageTitles[currentPage] || pageTitles.home;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'services':
        return (
          <ServicesPage
            onNavigate={handleNavigate}
            highlightServiceId={highlightServiceId}
          />
        );
      case 'solutions':
        return <SolutionsPage onNavigate={handleNavigate} />;
      case 'projects':
        return <ProjectsPage onSelectProject={setSelectedProject} />;
      case 'contact':
        return (
          <ContactPage
            preselectedService={preselectedService}
            onCopyEmail={handleCopyEmail}
            onShowToast={showToast}
          />
        );
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={setSelectedProject}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={handleNavigate} onCopyEmail={handleCopyEmail} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigate}
      />

      <BackToTop />
      <Toast message={toastMessage} />
    </div>
  );
}

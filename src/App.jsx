import React, { lazy, Suspense, useState, useEffect, useCallback } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { COMPANY_INFO } from './data.js';
import { Navbar, Footer, ProjectModal, BackToTop, Toast } from './components/shared.jsx';

const HomePage = lazy(() => import('./pages/pages.jsx').then((module) => ({ default: module.HomePage })));
const AboutPage = lazy(() => import('./pages/pages.jsx').then((module) => ({ default: module.AboutPage })));
const ServicesPage = lazy(() => import('./pages/pages.jsx').then((module) => ({ default: module.ServicesPage })));
const SolutionsPage = lazy(() => import('./pages/pages.jsx').then((module) => ({ default: module.SolutionsPage })));
const ProjectsPage = lazy(() => import('./pages/pages.jsx').then((module) => ({ default: module.ProjectsPage })));
const ContactPage = lazy(() => import('./pages/pages.jsx').then((module) => ({ default: module.ContactPage })));
const AdminLoginPage = lazy(() => import('./pages/AdminPage.jsx').then((module) => ({ default: module.AdminLoginPage })));
const AdminDashboardPage = lazy(() => import('./pages/AdminPage.jsx').then((module) => ({ default: module.AdminDashboardPage })));

export default function App() {
  const location = useLocation();
  const routerNavigate = useNavigate();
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
    const routes = {
      home: '/',
      about: '/about',
      services: '/services',
      solutions: '/solutions',
      projects: '/projects',
      contact: '/contact',
      admin: '/admin',
      'admin-login': '/admin/login',
    };

    setPreselectedService(options.preselectedService || null);
    setHighlightServiceId(options.highlightServiceId || null);

    const target = routes[pageId] || '/';
    if (options.highlightServiceId) {
      routerNavigate(`${target}?highlight=${encodeURIComponent(options.highlightServiceId)}`);
    } else {
      routerNavigate(target);
    }
  }, [routerNavigate]);

  useEffect(() => {
    const pageTitles = {
      '/': 'PLAYERS — Building the Future with Technology & AI',
      '/about': 'About — PLAYERS Technology',
      '/services': 'Services — PLAYERS Technology',
      '/solutions': 'Solutions — PLAYERS Technology',
      '/projects': 'Projects & Portfolio — PLAYERS Technology',
      '/contact': 'Contact — PLAYERS Technology',
      '/admin': 'Enquiry Dashboard — PLAYERS',
      '/admin/login': 'Admin Login — PLAYERS',
    };
    document.title = pageTitles[location.pathname] || 'PLAYERS Technology';
    document.querySelector('meta[name="robots"]')?.setAttribute(
      'content',
      location.pathname.startsWith('/admin') ? 'noindex, nofollow' : 'index, follow'
    );

    const descriptions = {
      '/': 'PLAYERS builds AI applications, custom software, web platforms and intelligent business automation.',
      '/about': 'Learn about PLAYERS, our mission, philosophy and approach to building future-ready technology.',
      '/services': 'Explore PLAYERS services across full-stack development, AI applications, automation and API integration.',
      '/solutions': 'Discover technology solutions designed for startups, businesses and evolving digital organizations.',
      '/projects': 'Explore PLAYERS featured work and clearly labelled technology demonstration architectures.',
      '/contact': 'Discuss a project with PLAYERS through the official business enquiry form.',
    };
    const description = descriptions[location.pathname] || descriptions['/'];
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);

    const publicUrl = import.meta.env.VITE_PUBLIC_SITE_URL;
    if (publicUrl) {
      const baseUrl = publicUrl.replace(/\/$/, '');
      const canonicalUrl = `${baseUrl}${location.pathname === '/' ? '/' : location.pathname}`;
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
      document.querySelector('meta[name="twitter:url"]')?.setAttribute('content', canonicalUrl);
    }

    let jsonLd = document.querySelector('script[data-players-seo]');
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.type = 'application/ld+json';
      jsonLd.setAttribute('data-players-seo', 'organization');
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'PLAYERS Technology',
      email: COMPANY_INFO.email,
      url: publicUrl || undefined,
      description: COMPANY_INFO.description,
      sameAs: Object.values(COMPANY_INFO.socials),
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const currentPage = location.pathname === '/' ? 'home' : location.pathname.slice(1).split('/')[0];
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden flex flex-col">
      {!isAdminRoute && <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:left-4 focus:top-4 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-zinc-900"
      >
        Skip to main content
      </a>}
      {!isAdminRoute && <Navbar currentPage={currentPage} onNavigate={handleNavigate} />}

      {isAdminRoute ? (
        <Suspense fallback={<div role="status" aria-live="polite" className="min-h-screen flex items-center justify-center bg-[#050507] text-sm text-zinc-400">Loading...</div>}>
          <Routes>
            <Route path="/" element={<HomePage onNavigate={handleNavigate} onSelectProject={setSelectedProject} />} />
            <Route path="/about" element={<AboutPage onNavigate={handleNavigate} />} />
            <Route path="/services" element={<ServicesPage onNavigate={handleNavigate} highlightServiceId={highlightServiceId || new URLSearchParams(location.search).get('highlight')} />} />
            <Route path="/solutions" element={<SolutionsPage onNavigate={handleNavigate} />} />
            <Route path="/projects" element={<ProjectsPage onSelectProject={setSelectedProject} />} />
            <Route path="/contact" element={<ContactPage preselectedService={preselectedService} onCopyEmail={handleCopyEmail} onShowToast={showToast} />} />
            <Route path="/admin/login" element={<AdminLoginPage onNavigate={handleNavigate} />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      ) : (
        <main className="flex-1" id="main-content">
          <Suspense fallback={<div role="status" aria-live="polite" className="min-h-[60vh] flex items-center justify-center text-sm text-zinc-400">Loading...</div>}>
            <Routes>
              <Route path="/" element={<HomePage onNavigate={handleNavigate} onSelectProject={setSelectedProject} />} />
              <Route path="/about" element={<AboutPage onNavigate={handleNavigate} />} />
              <Route path="/services" element={<ServicesPage onNavigate={handleNavigate} highlightServiceId={highlightServiceId || new URLSearchParams(location.search).get('highlight')} />} />
              <Route path="/solutions" element={<SolutionsPage onNavigate={handleNavigate} />} />
              <Route path="/projects" element={<ProjectsPage onSelectProject={setSelectedProject} />} />
              <Route path="/contact" element={<ContactPage preselectedService={preselectedService} onCopyEmail={handleCopyEmail} onShowToast={showToast} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      )}

      {!isAdminRoute && <Footer onNavigate={handleNavigate} onCopyEmail={handleCopyEmail} />}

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

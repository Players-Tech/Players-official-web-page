import React, { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedinIn, FaXTwitter, FaYoutube, FaFacebookF } from 'react-icons/fa6';
import { SiUpwork } from 'react-icons/si';
import {
  ArrowRight, ArrowUp, Bot, Brain, Briefcase, Building2, Check, CheckCircle2,
  ChevronRight, Code2, Compass, Copy, Cpu, Database, ExternalLink,
  Globe, Layers, Layout, Lightbulb, Mail, Menu, MessageSquare,
  Network, Palette, Rocket, Search, Send, Server, Shield, Sparkles, Terminal,
  User, Users, Video, Workflow, X, Zap,
} from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS, SERVICES_DATA } from '../data.js';

export function SocialIcon({ platform, className = 'w-4 h-4' }) {
  const icons = {
    github: FaGithub,
    linkedin: FaLinkedinIn,
    twitter: FaXTwitter,
    youtube: FaYoutube,
    upwork: SiUpwork,
    facebook: FaFacebookF,
  };
  const Icon = icons[platform];
  return Icon ? <Icon className={className} aria-hidden="true" /> : null;
}

export function PlayersLogo({ showText = true, size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      <div className={`relative flex items-center justify-center ${iconSize}`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="playersGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="10"
            fill="#0D0D12"
            stroke="url(#playersGrad)"
            strokeWidth="1.5"
          />
          <path
            d="M14 28V12H22.5C25.5376 12 28 14.4624 28 17.5C28 20.5376 25.5376 23 22.5 23H17.5"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="17.5" r="2.2" fill="url(#playersGrad)" />
          <circle cx="27" cy="27" r="1.8" fill="#38BDF8" />
        </svg>
      </div>
      {showText && (
        <span className={`font-semibold tracking-[0.14em] text-white ${textSize}`}>
          PLAYERS
        </span>
      )}
    </div>
  );
}

/**
 * Interactive Subtle Neural Node Canvas for Hero Section
 * Respects prefers-reduced-motion and resizes cleanly with its container.
 */
export function NeuralCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let nodes = [];
    const mouse = { x: -1000, y: -1000 };

    const initNodes = (width, height) => {
      const count = Math.min(Math.floor((width * height) / 22000), 55);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.4 + 0.8,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes(width, height);
    };

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const opacity = (1 - dist / 140) * 0.16;
            ctx.strokeStyle = `rgba(129, 140, 248, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        // Subtle mouse proximity connection
        const mdx = node.x - mouse.x;
        const mdy = node.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 170) {
          const opacity = (1 - mDist / 170) * 0.28;
          ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Draw node
        ctx.fillStyle = 'rgba(199, 210, 254, 0.45)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto opacity-80"
      aria-hidden="true"
    />
  );
}

/**
 * Custom High-Craft Abstract UI/SVG Visual Previews for Projects
 * Guarantees zero broken external image URLs and sharp enterprise aesthetics.
 */
export function ProjectPreviewVisual({ type }) {
  if (type === 'mathgpt') {
    return (
      <div className="relative w-full h-full bg-[#09090D] p-5 flex flex-col justify-between overflow-hidden select-none">
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-indigo-500/20 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 border-b border-white/10 pb-2.5">
          <span className="flex items-center gap-1.5 text-indigo-300">
            <Sparkles className="w-3.5 h-3.5" /> MathGPT Reasoning Engine
          </span>
          <span className="px-1.5 py-0.5 rounded bg-white/5 text-zinc-300">LaTeX</span>
        </div>
        <div className="my-auto space-y-2.5 py-3">
          <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2 text-xs font-mono text-zinc-200">
            ∫ (3x² + 2x) dx = x³ + x² + C
          </div>
          <div className="space-y-1.5 pl-2 border-l border-indigo-500/50">
            <div className="text-[11px] text-zinc-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              Step 1: Apply power rule to each term
            </div>
            <div className="text-[11px] text-zinc-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              Step 2: Simplify coefficients & add constant C
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
          <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
            Verified Derivation
          </span>
          <span>Step-by-step mode</span>
        </div>
      </div>
    );
  }

  if (type === 'opsflow') {
    return (
      <div className="relative w-full h-full bg-[#09090D] p-5 flex flex-col justify-between overflow-hidden select-none">
        <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-sky-500/15 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 border-b border-white/10 pb-2.5">
          <span className="text-sky-300 flex items-center gap-1.5">
            <Workflow className="w-3.5 h-3.5" /> OpsFlow Pipeline
          </span>
          <span className="text-emerald-400">● Active</span>
        </div>
        <div className="my-auto flex items-center justify-between gap-2 py-4">
          {['Ingest', 'AI Parse', 'Route'].map((node, idx) => (
            <React.Fragment key={node}>
              <div className="flex-1 rounded-lg bg-white/[0.04] border border-white/10 p-2.5 text-center">
                <div className="text-[10px] font-mono text-zinc-400">0{idx + 1}</div>
                <div className="text-xs font-medium text-white mt-0.5">{node}</div>
              </div>
              {idx < 2 && <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-between text-[10px] font-mono text-zinc-500">
          <span>Webhook → Schema → CRM</span>
          <span className="text-zinc-400">Event-Driven</span>
        </div>
      </div>
    );
  }

  if (type === 'pulsecloud') {
    return (
      <div className="relative w-full h-full bg-[#09090D] p-5 flex flex-col justify-between overflow-hidden select-none">
        <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-violet-500/15 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 border-b border-white/10 pb-2.5">
          <span className="text-violet-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> PulseCloud Workspace
          </span>
          <span>Multi-Tenant</span>
        </div>
        <div className="my-auto flex items-end gap-2 h-20 pt-3 px-1">
          {[38, 52, 46, 68, 61, 82, 76, 94].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end h-full">
              <div
                className="w-full rounded-t bg-gradient-to-t from-indigo-500/40 to-sky-400/80 border-t border-sky-300/50"
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[10px] font-mono text-zinc-500 pt-2">
          <span>Telemetry & RBAC</span>
          <span className="text-violet-300">AI Insights Ready</span>
        </div>
      </div>
    );
  }

  if (type === 'nexus') {
    return (
      <div className="relative w-full h-full bg-[#09090D] p-5 flex flex-col justify-between overflow-hidden select-none">
        <div className="absolute -bottom-12 -right-12 w-36 h-36 rounded-full bg-indigo-500/15 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 border-b border-white/10 pb-2.5">
          <span className="text-indigo-300 flex items-center gap-1.5">
            <Network className="w-3.5 h-3.5" /> NexusAPI Gateway
          </span>
          <span>v1.0</span>
        </div>
        <div className="my-auto space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded bg-white/[0.03] border border-white/10 px-2.5 py-1.5">
            <span className="text-emerald-400">POST /v1/agents/run</span>
            <span className="text-zinc-500">200 OK</span>
          </div>
          <div className="flex items-center justify-between rounded bg-white/[0.03] border border-white/10 px-2.5 py-1.5">
            <span className="text-sky-400">GET /v1/models/route</span>
            <span className="text-zinc-500">Edge</span>
          </div>
        </div>
        <div className="flex justify-between text-[10px] font-mono text-zinc-500">
          <span>Auth • Rate Limit • Fallback</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#09090D] p-5 flex flex-col justify-between overflow-hidden select-none">
      <div className="absolute -top-10 right-0 w-36 h-36 rounded-full bg-cyan-500/15 blur-2xl" />
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 border-b border-white/10 pb-2.5">
        <span className="text-cyan-300 flex items-center gap-1.5">
          <Layout className="w-3.5 h-3.5" /> Aether Web Platform
        </span>
        <span>Responsive</span>
      </div>
      <div className="my-auto grid grid-cols-3 gap-2 py-3">
        <div className="col-span-2 h-14 rounded-lg bg-white/[0.04] border border-white/10 p-2">
          <div className="w-1/2 h-2 rounded bg-white/20 mb-2" />
          <div className="w-3/4 h-1.5 rounded bg-white/10" />
        </div>
        <div className="h-14 rounded-lg bg-indigo-500/10 border border-indigo-500/20" />
      </div>
      <div className="flex justify-between text-[10px] font-mono text-zinc-500">
        <span>Design System • SEO Ready</span>
      </div>
    </div>
  );
}

// ============================================================================
// 3. SHARED UI COMPONENTS (Navbar, Footer, Modal, BackToTop, Toast)
// ============================================================================

export function Navbar({ currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050507]/85 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg p-1 -ml-1"
            aria-label="PLAYERS Home"
          >
            <PlayersLogo />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-gradient-to-r from-indigo-400 to-sky-400" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleNav('contact')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-sky-500 border border-indigo-400/30 shadow-lg shadow-indigo-500/20 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div id="mobile-navigation" className="lg:hidden bg-[#09090D]/95 backdrop-blur-xl border-b border-white/10 px-4 pt-2 pb-6 space-y-1">
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  active
                    ? 'bg-indigo-500/15 text-white border border-indigo-500/30'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-3">
            <button
              onClick={() => handleNav('contact')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer({ onNavigate, onCopyEmail }) {
  const quickServices = SERVICES_DATA.slice(0, 6);

  return (
    <footer className="bg-[#050507] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <button onClick={() => onNavigate('home')} className="focus:outline-none">
              <PlayersLogo />
            </button>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.description}
            </p>
            <div className="pt-2">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Business Enquiries
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-xs sm:text-sm text-zinc-200 hover:text-white transition-colors truncate"
                >
                  {COMPANY_INFO.email}
                </a>
                <button
                  onClick={onCopyEmail}
                  className="p-1 rounded hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                  aria-label="Copy business email"
                  title="Copy email"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Company</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Capabilities</h3>
            <ul className="space-y-2.5">
              {quickServices.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onNavigate('services', { highlightServiceId: service.id })}
                    className="text-sm text-zinc-400 hover:text-white transition-colors text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Connect</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Have an ambitious product or AI initiative in mind? Let&apos;s discuss architecture and execution.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {[
                ['github', 'GitHub'],
                ['linkedin', 'LinkedIn'],
                ['twitter', 'X'],
                ['youtube', 'YouTube'],
                ['upwork', 'Upwork'],
                ['facebook', 'Facebook'],
              ].map(([platform, label]) => (
                <a
                  key={platform}
                  href={COMPANY_INFO.socials[platform]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
                  aria-label={`PLAYERS on ${label}`}
                  title={label}
                >
                  <SocialIcon platform={platform} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} PLAYERS Technology. All rights reserved.</p>
          <p className="font-mono text-zinc-500">{COMPANY_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

export function ProjectModal({ project, onClose, onNavigate }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement;
    const dialog = dialogRef.current;
    const closeButton = dialog?.querySelector('[aria-label="Close project details"]');
    closeButton?.focus();

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      const focusable = Array.from(dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111115] border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Visual Preview */}
        <div className="h-52 sm:h-60 border-b border-white/10 relative">
          <ProjectPreviewVisual type={project.visualType} />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-black/60 hover:bg-black/80 text-zinc-300 hover:text-white border border-white/15 transition-colors"
            aria-label="Close project details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                  project.status === 'Featured Project'
                    ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                    : 'bg-white/5 text-zinc-300 border-white/10'
                }`}
              >
                {project.status}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/5 text-zinc-400 border border-white/10">
                {project.category}
              </span>
            </div>
            <h3 id="project-modal-title" className="text-2xl font-semibold text-white">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">{project.fullDesc}</p>
          </div>

          {/* Architecture Highlights */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Architecture Highlights
            </h4>
            <ul className="space-y-2">
              {project.architecture.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Features */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Key Capabilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2 text-xs text-zinc-300"
                >
                  {feat}
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-zinc-300 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-200 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-200 bg-white/[0.05] hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                  GitHub Repository
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                </a>
              )}
            </div>
            <button
              onClick={() => {
                onClose();
                onNavigate('contact', { preselectedService: 'AI Application Development' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
            >
              Build Something Similar
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-[#16161B]/90 backdrop-blur-md border border-white/15 text-zinc-300 hover:text-white hover:border-indigo-400/50 shadow-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      aria-label="Back to top"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#16161B] border border-indigo-500/40 text-sm text-white shadow-2xl flex items-center gap-2">
      <Check className="w-4 h-4 text-emerald-400" />
      <span>{message}</span>
    </div>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import {
  ArrowRight, ArrowUp, Bot, Brain, Briefcase, Building2, Check, CheckCircle2,
  ChevronRight, Code2, Compass, Copy, Cpu, Database, ExternalLink,
  Globe, Layers, Layout, Lightbulb, Mail, Menu, MessageSquare,
  Network, Palette, Rocket, Search, Send, Server, Shield, Sparkles, Terminal,
  User, Users, Video, Workflow, X, Zap,
} from 'lucide-react';
import { SocialIcon } from '../components/shared.jsx';
import {
  COMPANY_INFO, CAPABILITIES, SERVICES_DATA, WHY_CHOOSE_DATA, PROCESS_STEPS,
  PROJECTS_DATA, SOLUTIONS_DATA, CORE_VALUES,
} from '../data.js';
import { PlayersLogo, NeuralCanvas, ProjectPreviewVisual } from '../components/shared.jsx';
import { apiUrl } from '../lib/api.js';

export function HomePage({ onNavigate, onSelectProject }) {
  const [featuredProjects, setFeaturedProjects] = useState(PROJECTS_DATA.filter((p) => p.isFeatured));

  useEffect(() => {
    let active = true;
    fetch(apiUrl('/api/projects'))
      .then((response) => response.ok ? response.json() : null)
      .then((result) => {
        if (active && result?.data?.length) {
          setFeaturedProjects(result.data.filter((project) => project.isFeatured));
        }
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center pt-24 pb-20 overflow-hidden">
        {/* Subtle Radial Glows */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full bg-indigo-600/15 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 right-1/4 w-[480px] h-[300px] rounded-full bg-sky-500/10 blur-[110px] pointer-events-none"
          aria-hidden="true"
        />
        {/* Interactive Neural Mesh Canvas */}
        <NeuralCanvas />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-xs font-mono text-indigo-300">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              AI-POWERED TECHNOLOGY & DIGITAL SOLUTIONS
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.08]">
              Building the Future with{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                Technology &amp; AI.
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              We transform ambitious ideas into powerful digital products through intelligent AI
              solutions, modern software engineering and innovative technology.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-sky-500 border border-indigo-400/30 shadow-xl shadow-indigo-600/20 transition-all duration-200"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 backdrop-blur-md transition-all duration-200"
              >
                Explore Our Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / CAPABILITIES STRIP */}
      <section className="border-y border-white/10 bg-[#09090D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                >
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">{cap.title}</h2>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{cap.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT PLAYERS SECTION */}
      <section className="py-24 bg-[#050507]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono uppercase tracking-widest text-indigo-400">
                About PLAYERS
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                Technology That Moves Ideas Forward.
              </h2>
              <p className="text-zinc-400 leading-relaxed">
                {COMPANY_INFO.description} We partner with startups, businesses, entrepreneurs, and
                individuals to build, automate, and scale operations using modern software
                engineering and practical artificial intelligence.
              </p>
              <blockquote className="border-l-2 border-indigo-500 pl-4 py-1 text-base sm:text-lg font-medium text-zinc-200 italic">
                &ldquo;{COMPANY_INFO.philosophy}&rdquo;
              </blockquote>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Learn more about our story &amp; approach
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-[#111115] border border-white/10 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-sky-400">
                  Our Mission
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">{COMPANY_INFO.mission}</p>
              </div>
              <div className="p-6 rounded-2xl bg-[#111115] border border-white/10 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-violet-400">
                  Our Approach
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Clean architecture, thoughtful UI/UX, and AI-first engineering—built with
                  maintainable codebases designed to scale from day one.
                </p>
              </div>
              <div className="sm:col-span-2 p-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-[#111115] to-sky-500/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-white">
                    Built for Modern Digital Ambitions
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    From full-stack SaaS platforms to autonomous AI agents and workflow automation.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('solutions')}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
                >
                  Explore Solutions
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-24 bg-[#09090D] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-widest text-indigo-400">
                Services
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                End-to-End Engineering &amp; AI Capabilities
              </h2>
              <p className="text-zinc-400">
                Comprehensive digital product development—from intelligent AI applications to
                scalable full-stack software and automation systems.
              </p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors shrink-0"
            >
              View all 10 services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {SERVICES_DATA.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  onClick={() => onNavigate('services', { highlightServiceId: service.id })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigate('services', { highlightServiceId: service.id });
                    }
                  }}
                  className="group p-5 rounded-2xl bg-[#111115] border border-white/10 hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 group-hover:bg-indigo-500/15 group-hover:border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-indigo-200 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center text-xs font-medium text-indigo-400 group-hover:text-sky-300 transition-colors">
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE PLAYERS */}
      <section className="py-24 bg-[#050507] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-sky-400">
              Why PLAYERS
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Engineered for Reliability, Speed &amp; Scale
            </h2>
            <p className="text-zinc-400">
              We combine modern software architecture with pragmatic AI engineering to deliver
              digital products you can trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_DATA.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#111115] border border-white/10 hover:border-white/20 transition-colors space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="py-24 bg-[#09090D] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-400">
              Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Our Development Process
            </h2>
            <p className="text-zinc-400">
              A disciplined, transparent 6-stage lifecycle designed to move your idea from concept
              to a resilient production product.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative p-5 rounded-2xl bg-[#111115] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md">
                      {item.step}
                    </span>
                    {idx < PROCESS_STEPS.length - 1 && (
                      <ChevronRight className="hidden lg:block w-4 h-4 text-zinc-600" />
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-24 bg-[#050507] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-widest text-indigo-400">
                Portfolio
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Featured &amp; Demonstration Projects
              </h2>
              <p className="text-zinc-400">
                Explore MathGPT alongside clearly labelled demonstration architectures that showcase
                our engineering standards.
              </p>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors shrink-0"
            >
              Explore full portfolio
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-2xl bg-[#111115] border border-white/10 hover:border-indigo-500/40 overflow-hidden transition-all duration-200 flex flex-col"
              >
                <div className="h-48 border-b border-white/10">
                  <ProjectPreviewVisual type={project.visualType} />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                          project.status === 'Featured Project'
                            ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                            : 'bg-white/5 text-zinc-400 border-white/10'
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="text-xs font-mono text-zinc-500">{project.category}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-indigo-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{project.shortDesc}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] text-zinc-300 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-indigo-300 transition-colors"
                    >
                      View Project
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-24 bg-[#09090D] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-indigo-600/20 via-[#111115] to-sky-500/15 border border-white/15 p-10 sm:p-16 text-center overflow-hidden">
            <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                Have an Idea? Let&apos;s Build It.
              </h2>
              <p className="text-base sm:text-lg text-zinc-300">
                Your next big idea deserves the right technology and execution.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/30 shadow-xl shadow-indigo-600/25 transition-all"
                >
                  Let&apos;s Talk
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * ABOUT PAGE
 */
export function AboutPage({ onNavigate }) {
  return (
    <div className="pt-28 pb-24">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-white/10">
        <div className="max-w-3xl space-y-5">
          <div className="text-xs font-mono uppercase tracking-widest text-indigo-400">
            About PLAYERS
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
            Engineering Intelligent Digital Products That Move Ideas Forward.
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            {COMPANY_INFO.description} We exist to bridge the gap between ambitious concepts and
            production-grade software powered by modern engineering and AI.
          </p>
        </div>
      </section>

      {/* Our Story & Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">Our Story</h2>
            <p className="text-zinc-400 leading-relaxed">
              PLAYERS was founded with a straightforward conviction: advanced software engineering
              and artificial intelligence should not be reserved solely for tech giants. Individuals,
              startups, and growing businesses deserve the same caliber of architecture, design
              precision, and intelligent automation.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              By combining full-stack craftsmanship with applied AI, we help builders turn complex
              challenges into clean, scalable digital products.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#111115] border border-white/10 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
                Mission
              </div>
              <h3 className="text-lg font-semibold text-white">Accessible Innovation</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{COMPANY_INFO.mission}</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#111115] border border-white/10 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-sky-400">Vision</div>
              <h3 className="text-lg font-semibold text-white">AI-Native Future</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                To become a trusted global technology partner recognized for building thoughtful,
                reliable, and transformative AI-powered digital products.
              </p>
            </div>
            <div className="sm:col-span-2 p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-sky-500/10 border border-white/10">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Technology-Driven Philosophy
              </div>
              <p className="text-lg font-medium text-white">
                &ldquo;{COMPANY_INFO.philosophy}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-b border-white/10">
        <div className="max-w-2xl mb-12 space-y-2">
          <div className="text-xs font-mono uppercase tracking-widest text-sky-400">Principles</div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_VALUES.map((val, idx) => (
            <div
              key={val.title}
              className="p-6 rounded-2xl bg-[#111115] border border-white/10 space-y-3"
            >
              <div className="text-xs font-mono text-indigo-400">0{idx + 1}</div>
              <h3 className="text-lg font-semibold text-white">{val.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Multidisciplinary Team & Engineering Culture (Honest, no invented bios) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-3xl bg-[#111115] border border-white/10 p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-violet-400">
                Team &amp; Culture
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Multidisciplinary Engineering &amp; Product Craft
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                PLAYERS operates as a focused, builder-first technology studio. Rather than bloated
                agency layers, every project is driven directly by engineering, AI, and product
                design disciplines working in tight collaboration.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
              >
                Work With Us
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'AI & Applied Intelligence',
                  desc: 'LLM workflows, RAG systems, autonomous agents, and structured evaluation.',
                  icon: Brain,
                },
                {
                  title: 'Full-Stack Architecture',
                  desc: 'Type-safe React, TypeScript, Node.js, Python, and cloud-native databases.',
                  icon: Code2,
                },
                {
                  title: 'Product & Interface Design',
                  desc: 'Minimal, accessible design systems crafted for speed and visual clarity.',
                  icon: Palette,
                },
                {
                  title: 'Automation & Integration',
                  desc: 'Event-driven pipelines, resilient APIs, and seamless backend connectivity.',
                  icon: Workflow,
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2"
                  >
                    <Icon className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * SERVICES PAGE
 */
export function ServicesPage({ onNavigate, highlightServiceId }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Engineering', 'AI & Automation', 'Product & Design', 'Strategy'];

  useEffect(() => {
    if (highlightServiceId) {
      setActiveCategory('All');
      setTimeout(() => {
        const el = document.getElementById(`service-${highlightServiceId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 120);
    }
  }, [highlightServiceId]);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return SERVICES_DATA;
    return SERVICES_DATA.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-indigo-400">
            Our Services
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Technology &amp; AI Services Built for Modern Execution
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Explore our 10 core capabilities spanning full-stack software engineering, applied AI,
            intelligent automation, and digital product design.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white border border-indigo-400/30'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Detailed Service Cards */}
        <div className="space-y-8">
          {filteredServices.map((service, index) => {
            const Icon = service.icon;
            const isHighlighted = highlightServiceId === service.id;
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className={`rounded-2xl bg-[#111115] border p-6 sm:p-8 transition-all ${
                  isHighlighted
                    ? 'border-indigo-500 ring-1 ring-indigo-500/40'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Overview */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                          {String(index + 1).padStart(2, '0')} • {service.category}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold text-white">
                          {service.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{service.detailedDesc}</p>
                    <div className="pt-2">
                      <button
                        onClick={() =>
                          onNavigate('contact', { preselectedService: service.title })
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                      >
                        Discuss This Service
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right: Benefits, Features & Stack */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400">
                        Business Benefits
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((b, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                            <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-violet-400">
                        Key Features
                      </h3>
                      <ul className="space-y-2">
                        {service.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                            <ChevronRight className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="sm:col-span-2 pt-4 border-t border-white/10">
                      <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
                        Relevant Technology Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {service.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-zinc-300 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * SOLUTIONS PAGE
 */
export function SolutionsPage({ onNavigate }) {
  const [selectedId, setSelectedId] = useState(SOLUTIONS_DATA[0].id);
  const activeSolution = SOLUTIONS_DATA.find((s) => s.id === selectedId) || SOLUTIONS_DATA[0];
  const ActiveIcon = activeSolution.icon;

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-sky-400">Solutions</div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Tailored Technology Solutions for Every Stage of Growth
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Whether you are validating an early startup concept, automating an established business,
            or building a personal AI tool, PLAYERS adapts engineering execution to your goals.
          </p>
        </div>

        {/* Interactive Segment Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {SOLUTIONS_DATA.map((sol) => {
            const Icon = sol.icon;
            const active = sol.id === selectedId;
            return (
              <button
                key={sol.id}
                onClick={() => setSelectedId(sol.id)}
                className={`p-4 rounded-xl border text-left transition-all flex flex-col gap-2.5 ${
                  active
                    ? 'bg-indigo-600/15 border-indigo-500 text-white'
                    : 'bg-[#111115] border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-indigo-400' : 'text-zinc-500'}`} />
                <span className="text-xs sm:text-sm font-medium leading-snug">{sol.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Solution Detail Panel */}
        <div className="rounded-3xl bg-[#111115] border border-white/10 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <ActiveIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                  Solutions for {activeSolution.title}
                </h2>
                <p className="text-indigo-300 text-sm font-medium mt-1">
                  {activeSolution.tagline}
                </p>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{activeSolution.howWeHelp}</p>
              <div className="pt-2">
                <button
                  onClick={() =>
                    onNavigate('contact', {
                      preselectedService: activeSolution.recommendedService,
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                >
                  Start a {activeSolution.title} Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400">
                  Technological Challenges We Solve
                </h3>
                <ul className="space-y-2.5">
                  {activeSolution.challenges.map((ch, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-violet-400">
                  Typical Deliverables &amp; Capabilities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeSolution.deliverables.map((del) => (
                    <div
                      key={del}
                      className="px-3.5 py-2.5 rounded-lg bg-[#16161B] border border-white/10 text-xs font-medium text-zinc-200"
                    >
                      {del}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * PROJECTS / PORTFOLIO PAGE
 */
export function ProjectsPage({ onSelectProject }) {
  const [projects, setProjects] = useState(PROJECTS_DATA);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetch(apiUrl('/api/projects'))
      .then((response) => response.ok ? response.json() : null)
      .then((result) => {
        if (active && result?.data?.length) setProjects(result.data);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const categories = [
    'All',
    'AI Applications',
    'Web Applications',
    'SaaS Products',
    'Automation Systems',
    'Custom Software',
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-indigo-400">
            Projects &amp; Portfolio
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Featured Work &amp; Demonstration Architectures
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Explore MathGPT and our clearly labelled demonstration projects illustrating how
            PLAYERS engineers AI applications, SaaS platforms, and automation systems.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white border border-indigo-400/30'
                    : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#111115] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-[#111115] border border-white/10">
            <p className="text-zinc-400 text-sm">No projects match your current filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-medium text-indigo-400 hover:text-indigo-300"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-2xl bg-[#111115] border border-white/10 hover:border-indigo-500/40 overflow-hidden transition-all flex flex-col"
              >
                <div className="h-44 border-b border-white/10">
                  <ProjectPreviewVisual type={project.visualType} />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                          project.status === 'Featured Project'
                            ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                            : 'bg-white/5 text-zinc-400 border-white/10'
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {project.category}
                      </span>
                    </div>
                    <h2 className="text-lg font-semibold text-white group-hover:text-indigo-200 transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm text-zinc-400 leading-relaxed">{project.shortDesc}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] text-zinc-300 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-white bg-white/[0.05] hover:bg-indigo-600 border border-white/10 hover:border-indigo-500 transition-colors"
                    >
                      Inspect Project Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * CONTACT PAGE — Honest Frontend Validation & Backend-Ready Architecture
 */
export function ContactPage({ preselectedService, onCopyEmail, onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: preselectedService || 'AI Application Development',
    budget: '$5,000 – $15,000',
    timeline: '1 – 3 Months',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileWidgetId, setTurnstileWidgetId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, projectType: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.description.trim() || formData.description.trim().length < 20) {
      nextErrors.description =
        'Please share at least 20 characters describing your project or goals.';
    }
    if (!turnstileToken) {
      nextErrors.turnstile = 'Please complete the security check.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(apiUrl('/api/enquiries'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, turnstileToken }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(result?.error?.message || 'Could not submit your enquiry. Please try again.');
      }

      setSubmittedPayload({
        ...formData,
        timestamp: result.data.submittedAt,
        enquiryId: result.data.id,
        emailNotification: result.data.emailNotification,
      });
    } catch (error) {
      setSubmissionError(error instanceof Error ? error.message : 'Could not submit your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
      setTurnstileToken('');
      if (turnstileWidgetId) window.turnstile?.reset(turnstileWidgetId);
    }
  };

  const buildBriefText = (data) => {
    return [
      'PLAYERS | PROJECT ENQUIRY',
      `Reference: ${data.enquiryId}`,
      `Submitted: ${new Date(data.timestamp).toLocaleString()}`,
      '',
      'CONTACT DETAILS',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || 'Not provided'}`,
      '',
      'PROJECT DETAILS',
      `Project type: ${data.projectType}`,
      `Budget: ${data.budget}`,
      `Timeline: ${data.timeline}`,
      '',
      'PROJECT BRIEF',
      data.description,
    ].join('\n');
  };

  const handleCopyBrief = () => {
    if (!submittedPayload) return;
    navigator.clipboard?.writeText(buildBriefText(submittedPayload));
    onShowToast('Enquiry brief copied to clipboard');
  };

  const gmailDraftParams = submittedPayload
    ? new URLSearchParams({
        to: COMPANY_INFO.email,
        subject: `PLAYERS project enquiry: ${submittedPayload.projectType} - ${submittedPayload.name}`,
        body: buildBriefText(submittedPayload),
      }).toString().replace(/\+/g, '%20')
    : '';
  const gmailComposeHref = submittedPayload
    ? `https://mail.google.com/mail/?view=cm&fs=1&${gmailDraftParams}`
    : '#';

  const handleOpenGmail = (event) => {
    const userAgent = navigator.userAgent;
    const isAndroid = /android/i.test(userAgent);
    const isIOS = /iphone|ipad|ipod/i.test(userAgent)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (isAndroid) {
      event.preventDefault();
      window.location.href = `intent://compose?${gmailDraftParams}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(gmailComposeHref)};end`;
    } else if (isIOS) {
      event.preventDefault();
      window.location.href = `googlegmail://co?${gmailDraftParams}`;
    }
  };
  const supportsGmailApp = /android|iphone|ipad|ipod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-indigo-400">Contact</div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Start a Conversation With PLAYERS
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Tell us about your idea, technical requirements, or automation goals. We&apos;ll help
            you map out the right architecture and execution plan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form Column */}
          <div className="lg:col-span-8">
            {submittedPayload ? (
              <div className="rounded-2xl bg-[#111115] border border-emerald-500/25 p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-xl font-semibold text-white">Enquiry Prepared</h2>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Ready to send
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                      Thanks, {submittedPayload.name}. Your enquiry is securely recorded. Open the
                      prefilled Gmail draft and tap Send to email a copy to PLAYERS.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-xl border border-indigo-400/20 bg-indigo-400/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Gmail will open with your enquiry ready. Review it, then tap <span className="font-medium text-white">Send</span>.
                  </p>
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleOpenGmail}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
                  >
                    <Mail className="h-4 w-4" />
                    {supportsGmailApp ? 'Open Gmail App to Send' : 'Open Gmail to Send'}
                  </a>
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-indigo-300 underline decoration-indigo-300/40 underline-offset-4 hover:text-indigo-200"
                  >
                    Use Gmail in browser
                  </a>
                </div>

                <div className="border-y border-white/10 py-5">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <section>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Contact</h3>
                      <dl className="mt-3 space-y-3 text-sm">
                        <div>
                          <dt className="text-xs text-zinc-500">Name</dt>
                          <dd className="mt-0.5 break-words text-zinc-200">{submittedPayload.name}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-zinc-500">Email</dt>
                          <dd className="mt-0.5 break-all text-zinc-200">{submittedPayload.email}</dd>
                        </div>
                        {submittedPayload.company && (
                          <div>
                            <dt className="text-xs text-zinc-500">Company</dt>
                            <dd className="mt-0.5 break-words text-zinc-200">{submittedPayload.company}</dd>
                          </div>
                        )}
                      </dl>
                    </section>
                    <section>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Project</h3>
                      <dl className="mt-3 space-y-3 text-sm">
                        <div>
                          <dt className="text-xs text-zinc-500">Type</dt>
                          <dd className="mt-0.5 break-words text-zinc-200">{submittedPayload.projectType}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-zinc-500">Budget</dt>
                          <dd className="mt-0.5 text-zinc-200">{submittedPayload.budget}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-zinc-500">Timeline</dt>
                          <dd className="mt-0.5 text-zinc-200">{submittedPayload.timeline}</dd>
                        </div>
                      </dl>
                    </section>
                  </div>
                  <section className="mt-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Project brief</h3>
                    <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-zinc-300">
                      {submittedPayload.description}
                    </p>
                  </section>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
                  <span>Reference <span className="font-mono text-zinc-300">{submittedPayload.enquiryId}</span></span>
                  <time dateTime={submittedPayload.timestamp}>{new Date(submittedPayload.timestamp).toLocaleString()}</time>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.05] hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    Copy Enquiry Brief
                  </button>
                  <button
                    onClick={() => setSubmittedPayload(null)}
                    className="text-sm text-zinc-400 hover:text-white px-3 py-2 transition-colors"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-[#111115] border border-white/10 p-6 sm:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Rivera"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="w-full px-4 py-3 rounded-xl bg-[#09090D] border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
                    />
                    {errors.name && <p id="contact-name-error" className="text-xs text-rose-400 mt-1.5">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="w-full px-4 py-3 rounded-xl bg-[#09090D] border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
                    />
                    {errors.email && <p id="contact-email-error" className="text-xs text-rose-400 mt-1.5">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Company / Organization (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Acme Labs"
                      className="w-full px-4 py-3 rounded-xl bg-[#09090D] border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#09090D] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                    >
                      {SERVICES_DATA.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Other / General Enquiry">Other / General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Estimated Budget Range
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#09090D] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Under $5,000">Under $5,000</option>
                      <option value="$5,000 – $15,000">$5,000 – $15,000</option>
                      <option value="$15,000 – $50,000">$15,000 – $50,000</option>
                      <option value="$50,000+">$50,000+</option>
                      <option value="Flexible / To Be Discussed">Flexible / To Be Discussed</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Expected Timeline
                    </label>
                    <select
                      id="contact-timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#09090D] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Less than 1 Month">Less than 1 Month</option>
                      <option value="1 – 3 Months">1 – 3 Months</option>
                      <option value="3 – 6 Months">3 – 6 Months</option>
                      <option value="Ongoing Partnership">Ongoing Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-desc"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="contact-desc"
                    rows={5}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Share your goals, key features, or the problem you want to solve..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'contact-description-error' : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-[#09090D] border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 resize-y"
                  />
                  {errors.description && (
                    <p id="contact-description-error" className="text-xs text-rose-400 mt-1.5">{errors.description}</p>
                  )}
                </div>

                <div className="space-y-3">
                  {import.meta.env.VITE_TURNSTILE_SITE_KEY && (
                    <Turnstile
                      siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
                      options={{ action: 'contact' }}
                      onWidgetLoad={setTurnstileWidgetId}
                      onSuccess={setTurnstileToken}
                      onExpire={() => setTurnstileToken('')}
                      onError={() => setTurnstileToken('')}
                      theme="dark"
                    />
                  )}
                  {errors.turnstile && <p className="text-xs text-rose-400">{errors.turnstile}</p>}
                  {submissionError && (
                    <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
                      {submissionError}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 transition-colors"
                  >
                    {isSubmitting ? 'Preparing...' : 'Next'}
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Contact Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#111115] border border-white/10 p-6 space-y-5">
              <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
                Direct Contact
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium text-white">Business Email</div>
                <div className="flex items-center justify-between gap-2 rounded-xl bg-[#09090D] border border-white/10 px-3.5 py-2.5">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-xs sm:text-sm text-zinc-200 hover:text-white truncate"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <button
                    onClick={onCopyEmail}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors shrink-0"
                    aria-label="Copy email address"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="text-sm font-medium text-white">What Happens Next?</div>
                <ul className="space-y-2 text-xs text-zinc-400 leading-relaxed">
                  <li>1. We review your project brief and technical goals.</li>
                  <li>2. We schedule a focused discovery conversation.</li>
                  <li>3. You receive a clear architecture &amp; execution roadmap.</li>
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Social Channels
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {[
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
                      className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-zinc-400 hover:text-white transition-colors"
                      aria-label={label}
                      title={label}
                    >
                      <SocialIcon platform={platform} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

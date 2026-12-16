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
  PROJECTS_DATA, SOLUTIONS_DATA,
} from '../data.js';
import { PlayersLogo, ProjectPreviewVisual } from '../components/shared.jsx';
import { apiUrl } from '../lib/api.js';

export function HomePage({ onNavigate, onSelectProject }) {
  const [featuredProjects, setFeaturedProjects] = useState(
    PROJECTS_DATA.filter((project) => project.status === 'Featured Project'),
  );
  const mathGpt = featuredProjects.find((project) => project.id === 'mathgpt')
    || PROJECTS_DATA.find((project) => project.id === 'mathgpt');

  useEffect(() => {
    let active = true;
    fetch(apiUrl('/api/projects'))
      .then((response) => response.ok ? response.json() : null)
      .then((result) => {
        if (active && result?.data?.length) {
          const projectsById = new Map(PROJECTS_DATA.map((project) => [project.id, project]));
          result.data.forEach((project) => {
            projectsById.set(project.id, { ...projectsById.get(project.id), ...project });
          });
          setFeaturedProjects([...projectsById.values()].filter((project) => project.status === 'Featured Project'));
        }
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-white/[0.07] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:min-h-[76vh] lg:flex lg:items-center">
        <div className="hero-backdrop absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="hero-reveal space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-violet-200">
              <span className="h-px w-8 bg-violet-400" />
              PLAYERS / Product engineering + applied AI
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Build what moves you forward.
            </h1>
            <p className="max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
              We turn ambitious ideas into useful software, AI products, and digital experiences.
            </p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                Start a project
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 px-6 text-sm font-medium text-zinc-100 transition-colors hover:border-violet-300/50 hover:bg-white/[0.04]"
              >
                View selected work
              </button>
            </div>
            <p className="pt-2 text-xs text-zinc-500">AI products <span className="px-2 text-violet-400">/</span> Software <span className="px-2 text-violet-400">/</span> Automation</p>
          </div>

          {mathGpt && (
            <button
              onClick={() => onSelectProject(mathGpt)}
              className="hero-reveal group relative text-left lg:col-span-5 lg:pl-4"
              aria-label="View MathGPT project details"
            >
              <div className="project-preview-frame aspect-[1.16] overflow-hidden rounded-xl border border-white/10 bg-[#100e18] transition-transform duration-500 group-hover:-translate-y-1">
                <ProjectPreviewVisual type={mathGpt.visualType} />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">Selected project</p>
                  <p className="mt-1 text-sm font-medium text-white">MathGPT</p>
                </div>
                <ArrowRight className="h-4 w-4 text-violet-300 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          )}
        </div>
      </section>

      {/* ABOUT PLAYERS SECTION */}
      <section className="border-b border-white/[0.07] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">About PLAYERS</p>
              <h2 className="max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
                A focused team for ambitious products.
              </h2>
              <p className="max-w-xl leading-7 text-zinc-400">
                We bring product thinking, software engineering, and applied AI together to move ideas from concept to launch.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-violet-300 transition-colors hover:text-white"
                >
                  More about our approach
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5 lg:col-start-8">
              {CAPABILITIES.map((cap, index) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className="flex items-center gap-4 py-4">
                    <span className="w-7 font-mono text-xs text-violet-400">0{index + 1}</span>
                    <Icon className="h-4 w-4 text-violet-300" aria-hidden="true" />
                    <span className="text-sm font-medium text-zinc-200">{cap.title}</span>
                    <span className="ml-auto hidden text-right text-xs text-zinc-500 sm:block">{cap.subtitle}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">
                Services
              </div>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                The work we do, clearly.
              </h2>
              <p className="text-zinc-400">
                Six connected capabilities. One partner from early decisions through delivery.
              </p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-violet-300 transition-colors hover:text-white"
            >
              View all 6 services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="group flex cursor-pointer flex-col justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] p-5 transition-colors duration-200 hover:border-violet-400/40 hover:bg-violet-400/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <div>
                    <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-400/[0.08] text-violet-300 transition-colors group-hover:bg-violet-400/[0.14]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-white transition-colors group-hover:text-violet-200">
                      {service.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center border-t border-white/[0.07] pt-3 text-xs font-medium text-violet-300 transition-colors group-hover:text-white">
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
      <section className="border-y border-white/[0.07] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">
              Why PLAYERS
            </div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              A good partner makes the work clearer.
            </h2>
            <p className="max-w-xl text-zinc-400">
              Practical technology, strong engineering, and direct collaboration at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {WHY_CHOOSE_DATA.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="space-y-4 border-t border-white/10 pt-5"
                >
                  <Icon className="h-5 w-5 text-violet-300" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="max-w-sm text-sm leading-6 text-zinc-400">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">
              Process
            </div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              From first conversation to launch.
            </h2>
            <p className="text-zinc-400">A focused, collaborative path with clear milestones.</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-white/10 pt-5"
              >
                <div>
                  <span className="font-mono text-xs text-violet-300">{item.step}</span>
                  <h3 className="mb-2 mt-4 text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-sm leading-6 text-zinc-400">{item.description}</p>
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
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">
                Selected work
              </div>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Built with purpose.
              </h2>
              <p className="text-zinc-400">
                Explore MathGPT and Arrow IDE, alongside clearly labelled demonstrations.
              </p>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-violet-300 transition-colors hover:text-white"
            >
              Explore full portfolio
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.025] transition-colors duration-200 hover:border-violet-400/40"
              >
                <div className="h-48 border-b border-white/[0.08]">
                  <ProjectPreviewVisual type={project.visualType} />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                          project.status === 'Featured Project'
                            ? 'bg-violet-500/15 text-violet-200 border-violet-400/30'
                            : 'bg-white/5 text-zinc-400 border-white/10'
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="text-xs font-mono text-zinc-500">{project.category}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-violet-200">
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
                      className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-violet-300"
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
      <section className="border-t border-white/[0.07] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">Have a project in mind?</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Let&apos;s make it real.</h2>
            <p className="text-zinc-400">Tell us what you&apos;re working on. We&apos;ll help you find the right next step.</p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
          >
            Talk to PLAYERS
            <ArrowRight className="h-4 w-4" />
          </button>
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
    <div className="pt-28 pb-20 sm:pb-24">
      <header className="mx-auto max-w-7xl border-b border-white/[0.08] px-4 pb-14 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">About PLAYERS</p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Technology should make progress practical.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            {COMPANY_INFO.description}
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        <div className="space-y-4 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">Our mission</p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Make good technology useful to more people.</h2>
          <p className="leading-7 text-zinc-400">{COMPANY_INFO.mission}</p>
        </div>
        <div className="space-y-5 border-t border-white/10 pt-5 lg:col-span-5 lg:col-start-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">Our approach</p>
          <p className="text-lg leading-8 text-zinc-200">{COMPANY_INFO.philosophy}</p>
          <p className="leading-7 text-zinc-400">We combine product design, software engineering, and applied AI around the needs of each project.</p>
        </div>
      </section>

      <section className="border-y border-white/[0.08] bg-white/[0.015] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">What guides us</p>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Good work, without the noise.</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {WHY_CHOOSE_DATA.map((principle) => {
              const Icon = principle.icon;
              return (
                <article key={principle.title} className="space-y-3 border-t border-white/10 pt-5">
                  <Icon className="h-5 w-5 text-violet-300" aria-hidden="true" />
                  <h3 className="font-semibold text-white">{principle.title}</h3>
                  <p className="text-sm leading-6 text-zinc-400">{principle.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-5 px-4 pt-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <h2 className="text-2xl font-semibold text-white">Have something in mind?</h2>
          <p className="mt-2 text-zinc-400">Let&apos;s work out the right next step.</p>
        </div>
        <button
          onClick={() => onNavigate('contact')}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
        >
          Talk to PLAYERS
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>
    </div>
  );
}

/**
 * SERVICES PAGE
 */
export function ServicesPage({ onNavigate, highlightServiceId }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...new Set(SERVICES_DATA.map((service) => service.category))];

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
    <div className="pt-28 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">Services</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Build the right thing, the right way.</h1>
          <p className="max-w-2xl leading-7 text-zinc-400">
            Product strategy, software engineering, and applied AI for ideas ready to move forward.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter services by category">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'border-violet-400/40 bg-violet-500/15 text-violet-100'
                  : 'border-white/10 text-zinc-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {filteredServices.map((service, index) => {
            const Icon = service.icon;
            const isHighlighted = highlightServiceId === service.id;
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className={`py-7 sm:py-9 transition-colors ${isHighlighted ? 'bg-violet-500/[0.06]' : ''}`}
              >
                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
                  <div className="space-y-3 md:col-span-5">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 shrink-0 text-violet-300" aria-hidden="true" />
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                        {String(index + 1).padStart(2, '0')} <span className="px-1.5 text-violet-400">/</span> {service.category}
                      </p>
                    </div>
                    <h2 className="text-xl font-semibold text-white sm:text-2xl">{service.title}</h2>
                    <p className="max-w-lg text-sm leading-6 text-zinc-400">{service.shortDesc}</p>
                  </div>

                  <div className="space-y-4 md:col-span-5">
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {service.techStack.length > 0 && (
                      <p className="text-xs text-zinc-500">{service.techStack.slice(0, 4).join(' · ')}</p>
                    )}
                  </div>

                  <div className="md:col-span-2 md:justify-self-end">
                    <button
                      onClick={() => onNavigate('contact', { preselectedService: service.title })}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:border-violet-300/50 hover:bg-violet-500/10"
                    >
                      Discuss
                      <ArrowRight className="h-4 w-4" />
                    </button>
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
    <div className="pt-28 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">Solutions</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">The right support for your next stage.</h1>
          <p className="max-w-2xl leading-7 text-zinc-400">Choose the context that sounds most like yours. We&apos;ll shape the work around it.</p>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6" role="tablist" aria-label="Choose a solution audience">
          {SOLUTIONS_DATA.map((sol) => {
            const Icon = sol.icon;
            const active = sol.id === selectedId;
            return (
              <button
                key={sol.id}
                onClick={() => setSelectedId(sol.id)}
                role="tab"
                aria-selected={active}
                className={`flex min-h-14 items-center gap-2 rounded-lg border px-3 py-3 text-left transition-colors ${
                  active
                    ? 'border-violet-400/40 bg-violet-500/15 text-white'
                    : 'border-white/10 text-zinc-400 hover:border-white/20 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-violet-300' : 'text-zinc-500'}`} aria-hidden="true" />
                <span className="text-xs font-medium leading-snug sm:text-sm">{sol.title}</span>
              </button>
            );
          })}
        </div>

        <section className="grid grid-cols-1 gap-10 border-y border-white/10 py-8 sm:py-10 lg:grid-cols-12" role="tabpanel">
          <div className="space-y-5 lg:col-span-5">
            <ActiveIcon className="h-5 w-5 text-violet-300" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-violet-200">{activeSolution.tagline}</p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">For {activeSolution.title}</h2>
            </div>
            <p className="max-w-xl leading-7 text-zinc-400">{activeSolution.howWeHelp}</p>
            <button
              onClick={() => onNavigate('contact', { preselectedService: activeSolution.recommendedService })}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-violet-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
            >
              Discuss your project
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">Possible focus areas</h3>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {activeSolution.deliverables.map((deliverable, index) => (
                <li key={deliverable} className="flex items-center gap-4 py-3 text-sm text-zinc-200">
                  <span className="font-mono text-xs text-violet-300">0{index + 1}</span>
                  {deliverable}
                </li>
              ))}
            </ul>
          </div>
        </section>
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
        if (active && result?.data?.length) {
          const projectsById = new Map(PROJECTS_DATA.map((project) => [project.id, project]));
          result.data.forEach((project) => {
            projectsById.set(project.id, { ...projectsById.get(project.id), ...project });
          });
          setProjects([...projectsById.values()]);
        }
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
    'Developer Tools',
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
    <div className="pt-28 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-9 max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">Projects</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Selected work.</h1>
          <p className="max-w-2xl leading-7 text-zinc-400">
            Explore MathGPT and a set of clearly labelled demonstrations across software, AI, and automation.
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
                    ? 'border-violet-400/30 bg-violet-500/15 text-violet-100'
                    : 'border-white/10 bg-white/[0.025] text-zinc-400 hover:text-white'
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
                className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.025] transition-colors hover:border-violet-400/40"
              >
                <div className="h-44 border-b border-white/[0.08]">
                  <ProjectPreviewVisual type={project.visualType} />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                          project.status === 'Featured Project'
                            ? 'bg-violet-500/15 text-violet-200 border-violet-400/30'
                            : 'bg-white/5 text-zinc-400 border-white/10'
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {project.category}
                      </span>
                    </div>
                    <h2 className="text-lg font-semibold text-white transition-colors group-hover:text-violet-200">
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
                      className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-white transition-colors hover:border-violet-400/40 hover:bg-violet-500/15"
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
    projectType: preselectedService || 'AI Applications & Agent Development',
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
    <div className="pt-28 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-300">Contact</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Tell us what you&apos;re building.</h1>
          <p className="max-w-2xl leading-7 text-zinc-400">
            Share your goals and constraints. We&apos;ll help you find a practical next step.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form Column */}
          <div className="lg:col-span-8">
            {submittedPayload ? (
              <div className="space-y-6 rounded-lg border border-emerald-500/25 bg-[#12111a] p-6 sm:p-8">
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
                className="space-y-6 rounded-lg border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8"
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

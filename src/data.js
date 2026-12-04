import {
  ArrowRight, ArrowUp, Bot, Brain, Briefcase, Building2, Check, CheckCircle2,
  ChevronRight, Code2, Compass, Copy, Cpu, Database, ExternalLink,
  Globe, Layers, Layout, Lightbulb, Mail, Menu, MessageSquare,
  Network, Palette, Rocket, Search, Send, Server, Shield, Sparkles, Terminal,
  User, Users, Video, Workflow, X, Zap,
} from 'lucide-react';

export const COMPANY_INFO = {
  name: 'PLAYERS',
  tagline: 'Building the Future with Technology & AI.',
  email: 'players.technology77@gmail.com',
  description:
    'PLAYERS is an AI-powered technology and digital solutions company that transforms ideas into innovative digital products.',
  mission:
    'To make advanced technology accessible and empower individuals, startups and businesses to transform their ideas into meaningful digital solutions.',
  philosophy:
    "We don't just develop software. We build solutions that move ideas forward.",
  socials: {
    github: 'https://github.com/Players-Tech/Players-official-web-page',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    youtube: 'https://www.youtube.com/@Players-Tech',
    upwork: 'https://www.upwork.com/agencies/2128474170197250919/',
    facebook: 'https://m.facebook.com/profile.php?id=61596196120295&name=xhp_nt__fb__action__open_user',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const CAPABILITIES = [
  {
    title: 'AI Innovation',
    subtitle: 'Applied LLMs, reasoning pipelines & intelligent agents',
    icon: Brain,
  },
  {
    title: 'Software Engineering',
    subtitle: 'Resilient, type-safe full-stack & cloud architectures',
    icon: Code2,
  },
  {
    title: 'Intelligent Automation',
    subtitle: 'Streamlined workflows & autonomous operational pipelines',
    icon: Workflow,
  },
  {
    title: 'Digital Product Development',
    subtitle: 'End-to-end execution from strategy & design to launch',
    icon: Rocket,
  },
];

export const SERVICES_DATA = [
  {
    id: 'full-stack-web',
    title: 'Full-Stack Web Development',
    category: 'Engineering',
    icon: Globe,
    shortDesc:
      'High-performance, responsive web applications engineered with modern frameworks, clean APIs, and scalable cloud infrastructure.',
    detailedDesc:
      'We architect and build production-grade web applications designed for speed, security, and maintainability. From interactive customer-facing platforms to complex internal dashboards, every layer is engineered for reliability.',
    benefits: [
      'Sub-second load times and strong Core Web Vitals',
      'Clean, modular codebase built for long-term scalability',
      'Seamless responsiveness across desktop, tablet, and mobile',
    ],
    features: [
      'Modern React, Next.js & TypeScript frontends',
      'Secure REST & GraphQL backend services',
      'Authentication, role-based access & database modeling',
      'CI/CD pipelines & cloud deployment architecture',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    category: 'Engineering',
    icon: Terminal,
    shortDesc:
      'Tailored software systems built around your exact operational requirements, business logic, and long-term growth trajectory.',
    detailedDesc:
      'Off-the-shelf tools rarely fit unique business workflows. We engineer bespoke software solutions that align precisely with your domain requirements, eliminating operational bottlenecks and manual workarounds.',
    benefits: [
      'Full ownership of intellectual property and source code',
      'Elimination of rigid third-party software limitations',
      'Engineered to integrate cleanly with existing systems',
    ],
    features: [
      'Domain-driven system architecture & data modeling',
      'Cross-platform desktop, web, and cloud applications',
      'Automated testing, observability & security hardening',
      'Long-term maintainability & technical documentation',
    ],
    techStack: ['TypeScript', 'Python', 'Go', 'PostgreSQL', 'Docker', 'Cloudflare'],
  },
  {
    id: 'ai-applications',
    title: 'AI Application Development',
    category: 'AI & Automation',
    icon: Sparkles,
    shortDesc:
      'Intelligent, AI-native applications leveraging large language models, retrieval-augmented generation, and semantic search.',
    detailedDesc:
      'We design and ship practical AI applications that solve real user problems—combining foundation models, structured outputs, vector search, and thoughtful UX so intelligence feels effortless and trustworthy.',
    benefits: [
      'Turn proprietary knowledge into interactive intelligence',
      'Deliver personalized, context-aware user experiences',
      'Built-in guardrails, evaluation, and latency optimization',
    ],
    features: [
      'RAG (Retrieval-Augmented Generation) pipelines',
      'Streaming conversational & multimodal interfaces',
      'Vector database indexing & semantic search',
      'Model routing, caching & cost-optimization layers',
    ],
    techStack: ['Python', 'TypeScript', 'OpenAI API', 'Anthropic', 'pgvector', 'FastAPI'],
  },
  {
    id: 'ai-agents',
    title: 'AI Agent Development',
    category: 'AI & Automation',
    icon: Bot,
    shortDesc:
      'Autonomous and human-in-the-loop AI agents capable of reasoning, tool use, and multi-step task execution.',
    detailedDesc:
      'Move beyond simple chat interfaces. We build specialized AI agents that can plan, invoke external APIs, query databases, verify outputs, and collaborate with your team to complete complex multi-step workflows.',
    benefits: [
      'Automate multi-step research, triage, and operational tasks',
      'Deterministic tool-calling with human approval checkpoints',
      'Observable execution traces for reliability and auditing',
    ],
    features: [
      'Multi-agent orchestration & state management',
      'Custom tool & API integration frameworks',
      'Memory architecture (short-term & persistent context)',
      'Structured validation & fallback safety mechanisms',
    ],
    techStack: ['Python', 'TypeScript', 'LangGraph', 'MCP', 'Supabase', 'Redis'],
  },
  {
    id: 'business-automation',
    title: 'Business Process Automation',
    category: 'AI & Automation',
    icon: Workflow,
    shortDesc:
      'End-to-end workflow automation that connects your tools, removes repetitive manual tasks, and accelerates operations.',
    detailedDesc:
      'We audit repetitive operational bottlenecks and replace fragile manual processes with resilient, event-driven automation pipelines—connecting CRMs, data warehouses, communication tools, and AI processors.',
    benefits: [
      'Reclaim hours of manual operational overhead every week',
      'Reduce human error across data entry and reporting',
      'Real-time visibility into automated operational pipelines',
    ],
    features: [
      'Event-driven webhook & queue architectures',
      'Intelligent document parsing & data extraction',
      'Automated reporting, notifications & CRM syncing',
      'Error handling, retries & operational alerting',
    ],
    techStack: ['Node.js', 'Python', 'Webhooks', 'Queues', 'REST APIs', 'PostgreSQL'],
  },
  {
    id: 'saas-development',
    title: 'SaaS Product Development',
    category: 'Product & Design',
    icon: Layers,
    shortDesc:
      'Multi-tenant SaaS platforms architected for recurring revenue, rapid iteration, and enterprise-grade reliability.',
    detailedDesc:
      'From initial MVP to full-scale multi-tenant SaaS, we build the complete foundation—subscription billing, tenant isolation, analytics dashboards, onboarding flows, and scalable cloud infrastructure.',
    benefits: [
      'Faster path from concept to market-ready subscription product',
      'Built-in multi-tenancy, billing, and user management',
      'Architecture ready to scale with customer adoption',
    ],
    features: [
      'Multi-tenant database & permission architecture',
      'Subscription billing, usage metering & customer portals',
      'Admin dashboards, audit logs & analytics views',
      'Self-serve onboarding & API key management',
    ],
    techStack: ['Next.js', 'TypeScript', 'Stripe', 'Supabase', 'PostgreSQL', 'Vercel'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX & Product Design',
    category: 'Product & Design',
    icon: Palette,
    shortDesc:
      'Refined, intuitive digital product interfaces and scalable design systems crafted for clarity and conversion.',
    detailedDesc:
      'Great engineering deserves equally great design. We craft minimal, high-contrast interfaces, interactive prototypes, and reusable component libraries that make complex software feel effortless to use.',
    benefits: [
      'Higher user adoption and lower onboarding friction',
      'Consistent visual identity across every product touchpoint',
      'Design systems engineered directly for developer handoff',
    ],
    features: [
      'User journey mapping & information architecture',
      'High-fidelity UI design & interactive prototyping',
      'Accessible, responsive design systems & tokens',
      'Usability refinement & interaction micro-animations',
    ],
    techStack: ['Figma', 'Tailwind CSS', 'Radix UI', 'Framer Motion', 'Design Tokens'],
  },
  {
    id: 'api-integration',
    title: 'API Development & Integration',
    category: 'Engineering',
    icon: Network,
    shortDesc:
      'Robust, well-documented APIs and third-party integrations that unify your software ecosystem.',
    detailedDesc:
      'We design clean, versioned APIs and integrate third-party platforms—payment gateways, AI providers, identity systems, and enterprise ERPs—into a cohesive, secure data layer.',
    benefits: [
      'Unified data flow across disparate software tools',
      'Secure authentication, rate limiting, and schema validation',
      'Clear OpenAPI documentation for internal or external developers',
    ],
    features: [
      'RESTful & GraphQL API design and implementation',
      'Third-party SDK, webhook & payment gateway integrations',
      'OAuth2, JWT & API key security architectures',
      'Automated schema validation & performance monitoring',
    ],
    techStack: ['Node.js', 'Express', 'FastAPI', 'OpenAPI', 'GraphQL', 'Cloudflare Workers'],
  },
  {
    id: 'digital-product-engineering',
    title: 'Digital Product Engineering',
    category: 'Product & Design',
    icon: Cpu,
    shortDesc:
      'Holistic product execution combining architecture, design, AI capabilities, and iterative delivery.',
    detailedDesc:
      'We act as your dedicated product engineering partner—taking ambitious concepts from technical discovery and prototyping through production launch and post-launch optimization.',
    benefits: [
      'Single cohesive team aligning product vision with engineering',
      'Iterative milestones with transparent progress and demos',
      'Built for maintainability so your team can own and expand it',
    ],
    features: [
      'Technical discovery & feasibility prototyping',
      'MVP scoping, roadmap planning & iterative sprints',
      'Full-stack implementation, QA & launch readiness',
      'Post-launch performance tuning & feature evolution',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'CI/CD'],
  },
  {
    id: 'tech-consulting',
    title: 'Technology Consulting',
    category: 'Strategy',
    icon: Compass,
    shortDesc:
      'Strategic architecture reviews, AI adoption roadmaps, and pragmatic technical guidance for founders and teams.',
    detailedDesc:
      'Make confident technical decisions before writing a single line of code. We help founders and engineering leaders evaluate AI feasibility, select the right stack, and design scalable system architectures.',
    benefits: [
      'Avoid costly architectural mistakes and technical debt',
      'Clear, actionable AI and modernization roadmaps',
      'Objective stack evaluation tailored to your team and budget',
    ],
    features: [
      'AI readiness & high-ROI use-case assessment',
      'System architecture audits & scalability planning',
      'Technology stack selection & build-vs-buy analysis',
      'Security, deployment & backend integration planning',
    ],
    techStack: ['System Architecture', 'AI Strategy', 'Cloud Native', 'DevOps', 'Security'],
  },
];

export const WHY_CHOOSE_DATA = [
  {
    title: 'AI-First Approach',
    description:
      'We integrate practical artificial intelligence where it creates genuine leverage—never as a gimmick, always with measurable utility.',
    icon: Brain,
  },
  {
    title: 'Modern Technology Stack',
    description:
      'We build with battle-tested, modern tools like React, TypeScript, Node.js, Python, and cloud-native databases for longevity and speed.',
    icon: Layers,
  },
  {
    title: 'Scalable Solutions',
    description:
      'Clean separation of concerns, modular components, and cloud-ready architectures ensure your product grows smoothly with demand.',
    icon: Server,
  },
  {
    title: 'Innovation-Driven Development',
    description:
      'We combine sharp product thinking with emerging AI and engineering patterns to turn ambitious ideas into standout digital products.',
    icon: Lightbulb,
  },
  {
    title: 'Client-Focused Execution',
    description:
      'Transparent communication, honest technical guidance, and milestone-driven delivery centered around your real business goals.',
    icon: Shield,
  },
  {
    title: 'Continuous Improvement',
    description:
      'Launch is just the beginning. We design systems that are easy to observe, refine, and evolve as your users and market grow.',
    icon: Zap,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Understand your vision, user needs, technical constraints, and core objectives through focused discovery.',
  },
  {
    step: '02',
    title: 'Strategize',
    description:
      'Define the system architecture, AI approach, technology stack, and clear delivery roadmap.',
  },
  {
    step: '03',
    title: 'Design',
    description:
      'Craft intuitive user journeys, refined dark/light interfaces, and a cohesive component system.',
  },
  {
    step: '04',
    title: 'Develop',
    description:
      'Engineer clean, type-safe, well-structured frontend, backend, and AI systems with iterative reviews.',
  },
  {
    step: '05',
    title: 'Deploy',
    description:
      'Launch with optimized performance, security best practices, and production-ready infrastructure.',
  },
  {
    step: '06',
    title: 'Evolve',
    description:
      'Monitor, refine, and expand capabilities continuously as real-world usage and ambitions grow.',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'mathgpt',
    title: 'MathGPT',
    category: 'AI Applications',
    status: 'Featured Project',
    isFeatured: true,
    shortDesc:
      'An AI-powered mathematical reasoning and step-by-step problem-solving platform designed to make complex math intuitive and accessible.',
    fullDesc:
      'MathGPT is a flagship AI application engineered to assist students, educators, and self-learners with structured, step-by-step mathematical explanations. Rather than simply outputting final answers, it breaks down algebra, calculus, and logic problems into clear, verifiable reasoning steps with interactive follow-up guidance.',
    architecture: [
      'Structured prompt & reasoning pipeline for step-by-step mathematical derivations',
      'LaTeX-aware rendering engine for crisp equation formatting across devices',
      'Streaming response interface for low-latency interactive learning sessions',
    ],
    features: [
      'Step-by-step symbolic & conceptual math explanations',
      'Interactive follow-up questions on any specific derivation step',
      'Clean, distraction-free dark-mode workspace for focused study',
      'Responsive web interface optimized for desktop and mobile learners',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'LLM API', 'LaTeX Rendering', 'Node.js'],
    visualType: 'mathgpt',
    demoLabel: 'Interactive Concept Preview',
    repoUrl: 'https://github.com',
  },
  {
    id: 'opsflow-automation',
    title: 'OpsFlow AI Automation Engine',
    category: 'Automation Systems',
    status: 'Demonstration Project',
    isFeatured: true,
    shortDesc:
      'A demonstration workflow orchestration system that automates document triage, data extraction, and multi-channel operational routing.',
    fullDesc:
      'OpsFlow is a reference architecture and demonstration project showcasing how PLAYERS designs intelligent business process automation. It illustrates event-driven ingestion, LLM-assisted classification, structured JSON extraction, and automated dispatch to downstream APIs with human-in-the-loop review.',
    architecture: [
      'Event-driven webhook ingestion with schema validation and retry queues',
      'AI classification & structured extraction pipeline with confidence thresholds',
      'Audit trail dashboard for inspecting automated runs and manual overrides',
    ],
    features: [
      'Visual pipeline status monitoring and execution logs',
      'Automated document parsing into structured database records',
      'Configurable routing rules for Slack, Email, and CRM webhooks',
      'Fallback human-review queue for low-confidence edge cases',
    ],
    techStack: ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Webhooks', 'AI Agents'],
    visualType: 'opsflow',
    demoLabel: 'Architecture Demonstration',
    repoUrl: 'https://github.com',
  },
  {
    id: 'pulsecloud-saas',
    title: 'PulseCloud SaaS Analytics',
    category: 'SaaS Products',
    status: 'Demonstration Project',
    isFeatured: true,
    shortDesc:
      'A demonstration multi-tenant SaaS dashboard featuring real-time product telemetry, role-based workspaces, and AI-assisted insights.',
    fullDesc:
      'PulseCloud demonstrates our end-to-end SaaS Product Development capabilities—combining clean multi-tenant architecture, refined data visualization, workspace permissions, and natural-language querying over structured product metrics.',
    architecture: [
      'Multi-tenant data isolation with role-based access control (RBAC)',
      'Modular React dashboard with responsive chart and table primitives',
      'Natural-language metric summarization layer for executive reporting',
    ],
    features: [
      'Workspace switcher with granular team permissions',
      'Interactive KPI cards, retention views, and usage telemetry',
      'AI-generated weekly anomaly summaries',
      'Subscription billing & API key management interface',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Stripe'],
    visualType: 'pulsecloud',
    demoLabel: 'SaaS Reference Build',
    repoUrl: 'https://github.com',
  },
  {
    id: 'nexus-api-gateway',
    title: 'NexusAPI Unified Gateway',
    category: 'Custom Software',
    status: 'Demonstration Project',
    isFeatured: true,
    shortDesc:
      'A demonstration developer platform and API gateway unifying authentication, rate limiting, and AI model routing behind a single interface.',
    fullDesc:
      'NexusAPI showcases custom backend engineering and API integration design. It provides a unified control plane for managing API keys, routing requests across multiple AI and data providers, enforcing rate limits, and inspecting request latency in real time.',
    architecture: [
      'Edge-ready request routing with configurable rate limiting and caching',
      'Unified authentication middleware supporting API keys and JWTs',
      'Structured telemetry logging for latency and error-rate observability',
    ],
    features: [
      'Centralized API key issuance and scope management',
      'Multi-provider fallback routing for high availability',
      'Interactive endpoint inspector and OpenAPI documentation',
      'Real-time latency and throughput monitoring',
    ],
    techStack: ['Node.js', 'TypeScript', 'Cloudflare Workers', 'Redis', 'OpenAPI', 'Docker'],
    visualType: 'nexus',
    demoLabel: 'Platform Concept',
    repoUrl: 'https://github.com',
  },
  {
    id: 'aether-web-studio',
    title: 'Aether Interactive Web Platform',
    category: 'Web Applications',
    status: 'Demonstration Project',
    isFeatured: false,
    shortDesc:
      'A demonstration high-performance web platform built for content-rich digital brands requiring instant navigation and editorial precision.',
    fullDesc:
      'Aether illustrates our Full-Stack Web Development and UI/UX craft—combining fluid responsive layouts, semantic SEO architecture, dark-first visual polish, and headless CMS readiness for fast-moving digital teams.',
    architecture: [
      'Component-driven design system with strict accessibility compliance',
      'Optimized asset loading and zero-CLS layout architecture',
      'Clean separation between presentation layer and headless content APIs',
    ],
    features: [
      'Instant client-side filtering and full-text search',
      'Responsive typography and adaptive dark-mode token system',
      'SEO-ready metadata and structured semantic markup',
      'Modular landing page sections for rapid iteration',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'REST API'],
    visualType: 'aether',
    demoLabel: 'Web Showcase Concept',
    repoUrl: 'https://github.com',
  },
];

export const SOLUTIONS_DATA = [
  {
    id: 'startups',
    title: 'Startups',
    icon: Rocket,
    tagline: 'Go from ambitious concept to scalable, investor-ready product.',
    challenges: [
      'Need to ship a polished MVP rapidly without accruing crippling technical debt',
      'Integrating AI meaningfully to differentiate in a crowded market',
      'Choosing a scalable architecture that supports rapid post-launch iteration',
    ],
    howWeHelp:
      'We partner with founders as a dedicated engineering and product arm—scoping lean, high-impact releases, crafting standout UI/UX, and building clean full-stack & AI foundations that your future in-house team can effortlessly scale.',
    deliverables: ['MVP & V1 Product Engineering', 'AI-Native Feature Integration', 'SaaS Architecture & Billing', 'UI/UX Design Systems'],
    recommendedService: 'SaaS Product Development',
  },
  {
    id: 'smb',
    title: 'Small & Medium Businesses',
    icon: Building2,
    tagline: 'Modernize operations, automate workflows, and unlock digital growth.',
    challenges: [
      'Manual, repetitive processes across spreadsheets, emails, and disconnected tools',
      'Outdated web presence or rigid legacy software slowing down teams',
      'Unclear path to adopting AI safely and cost-effectively',
    ],
    howWeHelp:
      'We identify high-leverage operational bottlenecks and build custom web platforms, internal tools, and intelligent automations that save hours every week and elevate how customers experience your business.',
    deliverables: ['Business Process Automation', 'Custom Internal Dashboards', 'Modern Web Applications', 'CRM & API Integrations'],
    recommendedService: 'Business Process Automation',
  },
  {
    id: 'entrepreneurs',
    title: 'Entrepreneurs',
    icon: Lightbulb,
    tagline: 'Transform your vision into a real, market-ready digital business.',
    challenges: [
      'Having a strong domain idea but lacking a technical co-founder or engineering team',
      'Navigating complex technology choices, budgets, and realistic timelines',
      'Turning an abstract concept into a tangible, testable digital product',
    ],
    howWeHelp:
      'We guide you through technical discovery, product design, and end-to-end engineering with transparent communication—giving you full ownership of a clean, maintainable product built to move your idea forward.',
    deliverables: ['Technical Discovery & Prototyping', 'End-to-End Web & AI Apps', 'Brand-Aligned Product UI', 'Launch & Hosting Setup'],
    recommendedService: 'Digital Product Engineering',
  },
  {
    id: 'enterprises',
    title: 'Enterprises',
    icon: Briefcase,
    tagline: 'Accelerate AI adoption and custom software initiatives with precision.',
    challenges: [
      'Integrating modern AI agents and RAG pipelines securely with existing data',
      'Bridging legacy systems through reliable, well-documented APIs',
      'Delivering specialized internal tools without overloading core engineering teams',
    ],
    howWeHelp:
      'We bring senior-level architecture, clean TypeScript/Python engineering, and pragmatic AI design to build secure, modular software and automation layers that integrate cleanly into your existing stack.',
    deliverables: ['Custom AI Agents & RAG Systems', 'API Development & Integration', 'Custom Software Engineering', 'Architecture Consulting'],
    recommendedService: 'AI Agent Development',
  },
  {
    id: 'creators',
    title: 'Content Creators',
    icon: Video,
    tagline: 'Build owned digital platforms, AI tools, and automated audience ecosystems.',
    challenges: [
      'Over-reliance on third-party platforms with limited branding and monetization control',
      'Time-consuming content repurposing, research, and audience management workflows',
      'Desire to launch custom digital products, memberships, or interactive AI tools',
    ],
    howWeHelp:
      'We help creators launch bespoke web platforms, membership hubs, and AI-powered productivity or audience tools—giving you owned technology that scales your brand and creative output.',
    deliverables: ['Custom Creator Web Platforms', 'AI Content & Workflow Automations', 'Interactive Digital Products', 'Membership & SaaS Tools'],
    recommendedService: 'Full-Stack Web Development',
  },
  {
    id: 'individuals',
    title: 'Individuals',
    icon: User,
    tagline: 'Bring personal innovations, portfolios, and custom AI utilities to life.',
    challenges: [
      'Turning a personal software or AI idea into a working, polished application',
      'Building a standout, high-craft digital presence or interactive web tool',
      'Getting reliable technical guidance to bring a solo project across the finish line',
    ],
    howWeHelp:
      'We make advanced technology accessible—helping independent builders, researchers, and professionals design, engineer, and deploy clean digital tools and custom applications tailored to their goals.',
    deliverables: ['Custom Web & AI Utilities', 'High-Craft Interactive Sites', 'API & Automation Scripts', 'Technical Advisory'],
    recommendedService: 'AI Application Development',
  },
];

export const CORE_VALUES = [
  {
    title: 'Engineering Craft',
    description:
      'We care deeply about clean architecture, readable code, type safety, and maintainable systems that stand the test of time.',
  },
  {
    title: 'Practical Innovation',
    description:
      'We adopt AI and emerging technologies for their real-world impact—focusing on utility, reliability, and user value over hype.',
  },
  {
    title: 'Radical Clarity',
    description:
      'From transparent project scoping to intuitive UI design, we eliminate unnecessary complexity at every stage.',
  },
  {
    title: 'Accessible Technology',
    description:
      'Advanced software and AI should empower individuals, startups, and businesses alike—not remain locked behind enterprise barriers.',
  },
];

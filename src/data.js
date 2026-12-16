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
    'PLAYERS turns ambitious ideas into useful software, AI products, and digital experiences.',
  mission:
    'Make modern technology practical, accessible, and useful to the people building what comes next.',
  philosophy:
    "We don't just develop software. We build solutions that move ideas forward.",
  socials: {
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    youtube: 'https://www.youtube.com/@Players-Tech',
    upwork: 'https://www.upwork.com/agencies/2128474170197250919/',
    facebook: 'https://m.facebook.com/profile.php?id=61596196120295&name=xhp_nt__fb__action__open_user',
  },
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const CAPABILITIES = [
  {
    title: 'Applied AI',
    subtitle: 'Useful products, copilots, and agents',
    icon: Brain,
  },
  {
    title: 'Product Engineering',
    subtitle: 'Thoughtful design, reliable software',
    icon: Code2,
  },
  {
    title: 'Automation',
    subtitle: 'Connected systems and better workflows',
    icon: Workflow,
  },
];

export const SERVICES_DATA = [
  {
    id: 'full-stack-web',
    title: 'Web & Custom Software',
    category: 'Engineering',
    icon: Globe,
    shortDesc: 'Responsive web products and purpose-built software for real workflows.',
    detailedDesc: 'From customer-facing platforms to internal tools, we design and engineer software around your users, systems, and goals.',
    benefits: ['Built around your business logic', 'Maintainable, scalable foundations'],
    features: ['Web applications and dashboards', 'Custom software and cloud architecture'],
    techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'ai-applications',
    title: 'AI Applications & Agents',
    category: 'AI & Automation',
    icon: Sparkles,
    shortDesc: 'Useful AI products, copilots, and agents grounded in your data and workflows.',
    detailedDesc: 'We build practical AI experiences—from model-powered applications to tool-using agents—with careful attention to usefulness, evaluation, and control.',
    benefits: ['AI applied to clear user needs', 'Human oversight and measurable quality'],
    features: ['Knowledge search and conversational products', 'Agents, integrations, and structured workflows'],
    techStack: ['Python', 'TypeScript', 'OpenAI API', 'Anthropic', 'pgvector', 'FastAPI'],
  },
  {
    id: 'business-automation',
    title: 'Workflow Automation',
    category: 'AI & Automation',
    icon: Workflow,
    shortDesc: 'Connect tools and automate repetitive work with dependable workflows.',
    detailedDesc: 'We streamline operational processes with connected systems, clear handoffs, and automation designed to be monitored and maintained.',
    benefits: ['Less manual work and fewer handoff errors', 'Clear visibility into workflow outcomes'],
    features: ['System integrations and event-driven flows', 'Document processing and operational automation'],
    techStack: ['Node.js', 'Python', 'Webhooks', 'Queues', 'REST APIs', 'PostgreSQL'],
  },
  {
    id: 'saas-development',
    title: 'SaaS Product Engineering',
    category: 'Product Engineering',
    icon: Layers,
    shortDesc: 'Plan, design, and ship SaaS products from first release to scale.',
    detailedDesc: 'We partner across discovery, product design, engineering, and launch to create SaaS foundations that can evolve with customers.',
    benefits: ['Focused scope and iterative delivery', 'Foundations designed for future growth'],
    features: ['MVP planning and product design', 'Accounts, billing, analytics, and platform engineering'],
    techStack: ['Next.js', 'TypeScript', 'Stripe', 'Supabase', 'PostgreSQL', 'Vercel'],
  },
  {
    id: 'ui-ux-design',
    title: 'Product Strategy & UX',
    category: 'Product Engineering',
    icon: Palette,
    shortDesc: 'Turn product goals into clear roadmaps and accessible interfaces.',
    detailedDesc: 'We help teams make sound product and architecture decisions, then shape them into intuitive experiences and practical delivery plans.',
    benefits: ['Clarity before costly build decisions', 'Consistent, accessible product experiences'],
    features: ['Technical discovery and architecture guidance', 'User journeys, interface design, and design systems'],
    techStack: ['Figma', 'Tailwind CSS', 'Radix UI', 'Framer Motion', 'Design Tokens'],
  },
  {
    id: 'api-integration',
    title: 'API Development & Integration',
    category: 'Engineering',
    icon: Network,
    shortDesc: 'Build secure APIs and connect the services your product depends on.',
    detailedDesc: 'We design dependable service interfaces and integrate identity, payments, AI providers, and business platforms into a coherent system.',
    benefits: ['Reliable data exchange between systems', 'Security and validation built into the API'],
    features: ['REST and GraphQL services', 'Third-party integrations, webhooks, and documentation'],
    techStack: ['Node.js', 'Express', 'FastAPI', 'OpenAPI', 'GraphQL', 'Cloudflare Workers'],
  },
];

export const WHY_CHOOSE_DATA = [
  {
    title: 'Useful by design',
    description: 'We start with a real user need and apply AI or automation only when it improves the outcome.',
    icon: Brain,
  },
  {
    title: 'Built to last',
    description: 'Clear architecture and modern engineering make products easier to maintain and grow.',
    icon: Layers,
  },
  {
    title: 'A clear partnership',
    description: 'Direct collaboration, practical advice, and visible progress from first conversation to launch.',
    icon: Shield,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Align',
    description: 'Clarify the goal, audience, scope, and constraints.',
  },
  {
    step: '02',
    title: 'Shape',
    description: 'Set the product direction, experience, and technical plan.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Develop in focused milestones with regular reviews.',
  },
  {
    step: '04',
    title: 'Launch & improve',
    description: 'Release, learn from use, and refine what matters.',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'mathgpt',
    title: 'MathGPT',
    category: 'AI Applications',
    status: 'Featured Project',
    isFeatured: true,
    shortDesc: 'AI-powered math guidance with structured, step-by-step problem solving.',
      fullDesc: 'An AI math tutor for clear, step-by-step reasoning.',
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
  },
  {
    id: 'arrow-ide',
    title: 'Arrow IDE',
    category: 'Developer Tools',
    status: 'Featured Project',
    isFeatured: true,
    shortDesc: 'An integrated development environment by PLAYERS.',
    fullDesc: 'Arrow IDE is an integrated development environment developed by PLAYERS.',
    architecture: [],
    features: [],
    techStack: [],
    visualType: 'arrowide',
    isPublished: true,
  },
  {
    id: 'opsflow-automation',
    title: 'OpsFlow AI Automation Engine',
    category: 'Automation Systems',
    status: 'Demonstration Project',
    isFeatured: true,
    shortDesc: 'A workflow automation demonstration for document triage, extraction, and routing.',
      fullDesc: 'A demonstration workflow for AI-assisted document triage and operational routing.',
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
  },
  {
    id: 'pulsecloud-saas',
    title: 'PulseCloud SaaS Analytics',
    category: 'SaaS Products',
    status: 'Demonstration Project',
    isFeatured: true,
    shortDesc: 'A SaaS analytics demonstration with team workspaces and AI-assisted insights.',
      fullDesc: 'A SaaS analytics demonstration with team workspaces and AI-assisted insights.',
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
  },
  {
    id: 'nexus-api-gateway',
    title: 'NexusAPI Unified Gateway',
    category: 'Custom Software',
    status: 'Demonstration Project',
    isFeatured: true,
    shortDesc: 'An API gateway demonstration for authentication, rate limits, and AI model routing.',
      fullDesc: 'An API gateway demonstration for authentication and AI model routing.',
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
  },
  {
    id: 'aether-web-studio',
    title: 'Aether Interactive Web Platform',
    category: 'Web Applications',
    status: 'Demonstration Project',
    isFeatured: false,
    shortDesc: 'A web platform demonstration for content-rich digital brands.',
      fullDesc: 'A web platform demonstration focused on accessible content and responsive layouts.',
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
  },
];

export const SOLUTIONS_DATA = [
  {
    id: 'startups',
    title: 'Startups',
    icon: Rocket,
    tagline: 'From concept to first release.',
    challenges: [
      'Need to ship a polished MVP rapidly without accruing crippling technical debt',
      'Integrating AI meaningfully to differentiate in a crowded market',
      'Choosing a scalable architecture that supports rapid post-launch iteration',
    ],
    howWeHelp: 'Shape a focused MVP, design the experience, and build a foundation your team can grow.',
    deliverables: ['MVP & V1 Product Engineering', 'AI-Native Feature Integration', 'SaaS Architecture & Billing', 'UI/UX Design Systems'],
    recommendedService: 'SaaS Product Engineering',
  },
  {
    id: 'smb',
    title: 'Small & Medium Businesses',
    icon: Building2,
    tagline: 'Modernize operations and customer experiences.',
    challenges: [
      'Manual, repetitive processes across spreadsheets, emails, and disconnected tools',
      'Outdated web presence or rigid legacy software slowing down teams',
      'Unclear path to adopting AI safely and cost-effectively',
    ],
    howWeHelp: 'Connect disconnected tools, automate repetitive work, and improve your digital services.',
    deliverables: ['Workflow Automation', 'Custom Internal Dashboards', 'Modern Web Applications', 'CRM & API Integrations'],
    recommendedService: 'Workflow Automation',
  },
  {
    id: 'entrepreneurs',
    title: 'Entrepreneurs',
    icon: Lightbulb,
    tagline: 'Turn a vision into a market-ready product.',
    challenges: [
      'Having a strong domain idea but lacking a technical co-founder or engineering team',
      'Navigating complex technology choices, budgets, and realistic timelines',
      'Turning an abstract concept into a tangible, testable digital product',
    ],
    howWeHelp: 'Get clear technical direction, product design, and hands-on engineering from idea to launch.',
    deliverables: ['Technical Discovery & Prototyping', 'End-to-End Web & AI Apps', 'Brand-Aligned Product UI', 'Launch & Hosting Setup'],
    recommendedService: 'Web & Custom Software',
  },
  {
    id: 'enterprises',
    title: 'Enterprises',
    icon: Briefcase,
    tagline: 'Extend your team with secure engineering and AI.',
    challenges: [
      'Integrating modern AI agents and RAG pipelines securely with existing data',
      'Bridging legacy systems through reliable, well-documented APIs',
      'Delivering specialized internal tools without overloading core engineering teams',
    ],
    howWeHelp: 'Add modular software, APIs, and practical AI that fit your existing systems.',
    deliverables: ['Custom AI Agents & RAG Systems', 'API Development & Integration', 'Custom Software Engineering', 'Architecture Consulting'],
    recommendedService: 'AI Applications & Agents',
  },
  {
    id: 'creators',
    title: 'Content Creators',
    icon: Video,
    tagline: 'Own your platform, products, and workflows.',
    challenges: [
      'Over-reliance on third-party platforms with limited branding and monetization control',
      'Time-consuming content repurposing, research, and audience management workflows',
      'Desire to launch custom digital products, memberships, or interactive AI tools',
    ],
    howWeHelp: 'Build branded platforms, audience tools, and automations around your creative work.',
    deliverables: ['Custom Creator Web Platforms', 'AI Content & Workflow Automations', 'Interactive Digital Products', 'Membership & SaaS Tools'],
    recommendedService: 'Web & Custom Software',
  },
  {
    id: 'individuals',
    title: 'Individuals',
    icon: User,
    tagline: 'Bring a focused digital idea to life.',
    challenges: [
      'Turning a personal software or AI idea into a working, polished application',
      'Building a standout, high-craft digital presence or interactive web tool',
      'Getting reliable technical guidance to bring a solo project across the finish line',
    ],
    howWeHelp: 'Get practical technical guidance and a polished application tailored to your goals.',
    deliverables: ['Custom Web & AI Utilities', 'High-Craft Interactive Sites', 'API & Automation Scripts', 'Technical Advisory'],
    recommendedService: 'AI Applications & Agents',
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

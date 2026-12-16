import {
  ArrowRight, ArrowUp, BookOpen, Bot, Brain, Briefcase, Brush, Building2, Check, CheckCircle2,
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
    title: 'Full Stack Web Development',
    category: 'Engineering',
    icon: Globe,
    shortDesc: 'Responsive web applications built around the needs of your users and business.',
    detailedDesc: 'From customer-facing products to internal platforms, we design and build reliable web experiences from frontend to backend.',
    benefits: ['Consistent experience across devices', 'Maintainable foundations for growth'],
    features: ['Web applications and dashboards', 'Frontend, backend, and cloud delivery'],
    techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'custom-software',
    title: 'Custom Software Engineering',
    category: 'Engineering',
    icon: Terminal,
    shortDesc: 'Purpose-built software for specialized business processes and product ideas.',
    detailedDesc: 'We engineer custom applications and tools around your workflows, requirements, and existing systems.',
    benefits: ['Fit the way your team works', 'Integrate with your current tools'],
    features: ['Internal tools and business applications', 'System architecture and API integration'],
    techStack: ['TypeScript', 'Python', 'Node.js', 'PostgreSQL', 'REST APIs'],
  },
  {
    id: 'saas-development',
    title: 'SaaS Product Development',
    category: 'Product',
    icon: Layers,
    shortDesc: 'Plan, design, and build SaaS products from first release to scale.',
    detailedDesc: 'We partner across product discovery, interface design, engineering, and launch to create SaaS foundations that can evolve with customers.',
    benefits: ['Focused scope and iterative delivery', 'Foundations designed for future growth'],
    features: ['MVP planning and product design', 'Accounts, billing, analytics, and platform engineering'],
    techStack: ['Next.js', 'TypeScript', 'Stripe', 'Supabase', 'PostgreSQL'],
  },
  {
    id: 'business-automation',
    title: 'Business Process Automation',
    category: 'AI & Automation',
    icon: Workflow,
    shortDesc: 'Connect tools and automate repetitive work with reliable workflows.',
    detailedDesc: 'We streamline operations with connected systems, clear handoffs, and automations designed to be monitored and maintained.',
    benefits: ['Less manual work and fewer handoff errors', 'Clear visibility into workflow outcomes'],
    features: ['System integrations and event-driven flows', 'Document processing and operational automation'],
    techStack: ['Node.js', 'Python', 'Webhooks', 'Queues', 'REST APIs', 'PostgreSQL'],
  },
  {
    id: 'ai-applications',
    title: 'AI Applications & Agent Development',
    category: 'AI & Automation',
    icon: Sparkles,
    shortDesc: 'Useful AI applications and agents that support real people and workflows.',
    detailedDesc: 'We build AI products and agent workflows with a focus on practical assistance, clear user experiences, and responsible human oversight.',
    benefits: ['AI tied to real tasks and user needs', 'Human oversight and measurable quality'],
    features: ['AI applications and knowledge tools', 'Agents, integrations, and structured workflows'],
    techStack: ['Python', 'TypeScript', 'LLM APIs', 'pgvector', 'FastAPI'],
  },
  {
    id: 'ui-ux-design',
    title: 'Web Design (UI/UX)',
    category: 'Creative',
    icon: Palette,
    shortDesc: 'Clear, accessible interfaces shaped around real user needs.',
    detailedDesc: 'We create user journeys, product interfaces, and design systems that make digital products easier to understand and use.',
    benefits: ['Less friction for users', 'A consistent and accessible experience'],
    features: ['User flows and interface design', 'Responsive design systems and prototypes'],
    techStack: ['Figma', 'Design Systems', 'Accessibility'],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    category: 'Creative',
    icon: Video,
    shortDesc: 'Polished video edits for digital products, brands, and online content.',
    detailedDesc: 'We shape raw footage into clear, engaging video content with thoughtful pacing, titles, and visual consistency.',
    benefits: ['A more cohesive visual story', 'Content prepared for digital channels'],
    features: ['Editing and pacing', 'Titles, transitions, and format adaptation'],
    techStack: [],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    category: 'Creative',
    icon: Brush,
    shortDesc: 'Distinctive visual assets and brand materials for digital experiences.',
    detailedDesc: 'We create clear visual materials that help brands and products communicate consistently across digital touchpoints.',
    benefits: ['Consistent visual communication', 'Designs tailored to each channel'],
    features: ['Digital graphics and campaign assets', 'Brand-aligned layouts and visual systems'],
    techStack: [],
  },
  {
    id: 'research-support',
    title: 'Research & Technical Support',
    category: 'Research & Support',
    icon: BookOpen,
    shortDesc: 'Practical research and technical guidance to help you make informed decisions.',
    detailedDesc: 'We help clarify requirements, compare possible approaches, and work through technical questions with focused research and support.',
    benefits: ['Clearer technical decisions', 'Focused help around your project needs'],
    features: ['Technical research and feasibility guidance', 'Project troubleshooting and practical recommendations'],
    techStack: [],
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
    shortDesc: 'A browser-based code editor and programming workspace with an integrated AI assistant.',
    fullDesc: 'Arrow IDE brings a code editor, file explorer, integrated terminal, and Arrow Assistant into one web-based development environment. The assistant helps developers understand concepts, generate code, identify errors, debug programs, and improve their work. Its modular design leaves room for future language support, advanced debugging, code suggestions, Git integration, and collaboration.',
    architecture: [
      'Browser-based workspace combining code editing, project files, and terminal access',
      'Arrow Assistant integrated into the programming environment',
      'Modular foundation intended to support future developer tools',
    ],
    features: [
      'Integrated code editor and file explorer',
      'Terminal for executing commands in the development workspace',
      'Arrow Assistant for programming concepts, code generation, error identification, and debugging',
    ],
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
    recommendedService: 'SaaS Product Development',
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
    recommendedService: 'Business Process Automation',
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
    recommendedService: 'Full Stack Web Development',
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
    recommendedService: 'AI Applications & Agent Development',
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
    recommendedService: 'Web Design (UI/UX)',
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
    recommendedService: 'Research & Technical Support',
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

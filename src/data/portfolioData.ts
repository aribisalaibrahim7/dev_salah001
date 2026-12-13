export type ThemeMode = 'light' | 'dark';

export type ProjectCategory = 'All' | 'EdTech' | 'Commerce' | 'SaaS' | 'AI';

export type SkillCategory =
  | 'All'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Tools & Deployment'
  | 'Other';

export type ConfidenceLevel = 'Strong' | 'Proficient' | 'Working';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  year: string;
  role: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
  problem: string;
  contribution: string;
  features: string[];
  technicalChallenge: string;
  impact: string;
  technologies: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  arrangement: string;
  responsibilities: string[];
  projectsWorkedOn: {
    name: string;
    description: string;
  }[];
  achievements: string[];
}

export interface SkillItem {
  name: string;
  level: ConfidenceLevel;
  context: string;
}

export interface SkillGroup {
  category: Exclude<SkillCategory, 'All'>;
  summary: string;
  items: SkillItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  year: string;
  focus: string;
}

export const PERSONAL_INFO = {
  fullName: 'Aribisala Ibrahim',
  shortBrand: 'Aribisala Ibrahim',
  title: 'Junior Full-Stack Developer',
  phone: '09068558094',
  email: 'devsalah001@gmail.com',
  location: 'Ikeja, Lagos, Nigeria',
  linkedinUrl:
    'https://www.linkedin.com/in/ibrahim-aribisala-635942455?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  githubUrl: 'https://github.com/aribisalaibrahim7',
  portfolioDisplay: 'dev_salah001.vercel.app',
  portfolioUrl: 'https://dev_salah001.vercel.app',
  heroImage: '/src/assets/images/hero_developer_workspace_1797181005279.jpg',
  heroImageAlt:
    'Calm minimalist developer desk bathed in soft daylight with a sage-green eucalyptus plant, ceramic mug, and laptop showing a quiet green grid layout',
  careerPreferences: [
    { label: 'Target roles', value: 'Frontend Developer / Full-Stack Developer' },
    { label: 'Preferred arrangement', value: 'Remote or Hybrid' },
    { label: 'Target market', value: 'Nigerian & International Companies' },
    { label: 'Experience level', value: 'Intern / Junior' },
  ],
};

export const KEY_METRICS = [
  { value: '5+ Years', label: 'Hands-on software development' },
  { value: '100+ Users', label: 'Onboarded across live platforms' },
  { value: '4 Live Apps', label: 'Architected & shipped to production' },
  { value: '99.9%', label: 'Maintained platform uptime' },
];

export const PROFESSIONAL_SUMMARY = {
  overview:
    'I have 5 years of hands-on experience building, deploying, and scaling full-stack applications. Over this period, I have taken multiple products from initial system architecture all the way to live production environments serving real users.',
  differentiator:
    'I bridge the gap between technical execution and real-world business goals. Rather than just writing code to match a ticket, I focus on usability, revenue readiness, and long-term maintainability. Having built complex systems for both education and commerce, I know how to simplify messy workflows for non-technical users while ensuring the underlying payment and AI infrastructure is secure and built to scale.',
  specializations: [
    {
      index: '01',
      title: 'EdTech & Educational Systems',
      description:
        'Learning Management Systems (LMS), school administration portals, student assessment platforms, and interactive e-learning tools built for real connectivity realities.',
    },
    {
      index: '02',
      title: 'Scalable Business Solutions',
      description:
        'Custom web applications, internal dashboards, and workflow automation tools supporting both agile startups and high-traffic operational teams.',
    },
    {
      index: '03',
      title: 'AI-Powered & Monetized Platforms',
      description:
        'Applications embedding practical AI features—automated grading, personalized tutoring, or smart analysis—alongside secure payment and subscription infrastructure.',
    },
  ],
  technicalStrengths: [
    {
      title: 'End-to-End Full-Stack Architecture',
      description:
        'Designing clean, responsive frontends paired with resilient backend APIs and relational PostgreSQL databases.',
    },
    {
      title: 'Payment Gateway & Billing Integration',
      description:
        'Implementing compliant payment flows, recurring subscriptions, automated invoicing, and multi-currency checkouts with Stripe, Paystack, and Monnify.',
    },
    {
      title: 'Applied AI Integration',
      description:
        'Connecting LLMs and machine learning APIs into existing software workflows to automate manual tasks without sacrificing speed or security.',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'passam',
    title: 'PassAm',
    subtitle: 'Offline-first AI study platform built for Nigerian students',
    categories: ['EdTech', 'AI'],
    year: '2025 – Present',
    role: 'Founder & Lead Full-Stack Developer',
    image: '/src/assets/images/project_passam_1797181005560.jpg',
    imageAlt:
      'Minimalist smartphone and tablet on a soft sage-green stone table displaying calm study graphs beside a notebook and wooden pen',
    liveUrl: 'https://passam.vercel.app',
    githubUrl: 'https://github.com/aribisalaibrahim7',
    problem:
      'Nigerian students struggle with expensive mobile data, limited access to quality syllabus-aligned study materials, ineffective revision habits, and little personalized support.',
    contribution:
      'I founded PassAm and engineered the platform end-to-end—from designing the low-bandwidth UI/UX in Tailwind CSS to architecting the Next.js/Supabase backend and integrating Groq and Gemini APIs. I built the offline-first PWA architecture using IndexedDB and service workers so syllabus-based flashcards, AI explanations, and quizzes cache locally and sync reliably once connectivity returns.',
    features: [
      'AI study assistant supporting WAEC, NECO, JAMB, and university curricula',
      'Quiz generation and ongoing performance tracking',
      'Personalized study plans with progress analytics',
      'Offline access to cached study materials and quizzes',
      'Calendar integration and downloadable study schedules',
      'Admin dashboard for content and platform oversight',
    ],
    technicalChallenge:
      'Preventing duplicate submissions when offline-first quizzes sync back online. Implemented using a device-generated attempt ID, a database unique constraint, server-side re-scoring, and controlled retry logic.',
    impact:
      'Launched a lightweight, 3G-optimized study tool reaching 100+ registered students who generate up to 20 AI flashcards and complete up to 20 practice quizzes per session, with positive feedback on its speed and zero-data offline revision.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Next.js API Routes',
      'PostgreSQL / Supabase',
      'Supabase Auth',
      'Groq / Gemini',
      'IndexedDB & PWA',
      'Vercel',
    ],
  },
  {
    id: 'campusconnect',
    title: 'CampusConnect',
    subtitle: 'Centralized digital hub for MSSN YABATECH operations',
    categories: ['EdTech'],
    year: '2025 – 2026',
    role: 'Full-Stack Architect & Developer',
    image: '/src/assets/images/project_campusconnect_1797181004845.jpg',
    imageAlt:
      'Quiet modern university courtyard pavilion with pale stone benches, muted green foliage shadows, and a tablet beside a leather folio',
    liveUrl: 'https://mssnyct.vercel.app',
    githubUrl: 'https://github.com/aribisalaibrahim7',
    problem:
      'Student associations often manage memberships, events, announcements, shared documents, and registrations across disconnected tools and manual records.',
    contribution:
      'I architected and developed the full-stack MSSN Yabatech Digital Hub with Next.js, Prisma, and PostgreSQL, consolidating fragmented student operations into one portal. I implemented Auth.js with strict server-enforced role-based access control for members, executives, and admins, and built the Digital QR ID system, Resource Vault, Event Hub, and Media Archive.',
    features: [
      'Member registration and personal profile management',
      'Role-based access control for members, executives, and admins',
      'Event registration with QR-code attendance verification',
      'Central announcements feed and organized document library',
      'Executive dashboard and participation reporting',
      'Media archive powered by Cloudinary',
    ],
    technicalChallenge:
      'Guaranteeing server-enforced role-based access so a regular member can never reach executive or admin actions simply by changing a URL or calling an API endpoint directly.',
    impact:
      'Replaced scattered manual workflows with a unified student ecosystem showcasing 18 executive profiles, managing 100+ registered members across campus programmes, and completing 6 QR-verified event check-ins.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Next.js API Routes',
      'PostgreSQL',
      'Prisma',
      'Auth.js',
      'Cloudinary',
      'Vercel',
    ],
  },
  {
    id: 'naija-market',
    title: 'Naija Market',
    subtitle: 'Multi-vendor e-commerce platform with verified Paystack checkout',
    categories: ['Commerce'],
    year: '2025',
    role: 'Full-Stack Developer',
    image: '/src/assets/images/project_naijamarket_1797181005135.jpg',
    imageAlt:
      'Minimalist still-life of a woven seagrass basket, olive-green ceramic vessel, folded linen, and smartphone on pale stone',
    liveUrl: 'https://naija-market-teal.vercel.app',
    githubUrl: 'https://github.com/aribisalaibrahim7',
    problem:
      'Small vendors need a reliable way to sell online, manage stock, receive payments, and reach customers without building and maintaining their own storefronts from scratch.',
    contribution:
      'I designed and built the entire multi-vendor e-commerce platform using Next.js, Prisma, and PostgreSQL. I engineered vendor storefront management, inventory tracking, and Cloudinary media pipelines, along with a fault-tolerant checkout flow integrating Paystack webhooks and atomic database transactions.',
    features: [
      'Dedicated vendor storefronts with product search and filters',
      'Shopping cart, checkout flow, and Paystack payment processing',
      'Real-time inventory tracking and order management',
      'Delivery tracking and customer order notifications',
      'Admin oversight dashboard and customer product reviews',
    ],
    technicalChallenge:
      'Ensuring payment verification and stock consistency under concurrent checkouts. Built with signed Paystack webhooks, atomic database transactions, and idempotency checks to prevent double charging and overselling.',
    impact:
      'Delivered a complete, zero-setup online storefront solution enabling small vendors to manage inventory and accept digital payments seamlessly while eliminating double-charge and overselling edge cases.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Node.js API Routes',
      'PostgreSQL',
      'Prisma',
      'Auth.js',
      'Paystack',
      'Cloudinary',
      'Vercel',
    ],
  },
  {
    id: 'workshop-energy',
    title: 'Workshop Energy Cost Estimator',
    subtitle: 'Multi-workspace energy auditing SaaS with immutable tariff history',
    categories: ['SaaS'],
    year: '2025 – 2026',
    role: 'Full-Stack Developer',
    image: '/src/assets/images/project_workshop_energy_1797181006346.jpg',
    imageAlt:
      'Minimalist engineering desk with a laptop showing calm green bar and line charts, a brushed steel caliper, and a grid notebook on a sage mat',
    liveUrl: 'https://workshop-energy-caih.vercel.app',
    githubUrl: 'https://github.com/aribisalaibrahim7',
    problem:
      'Small workshops lack visibility into per-machine electricity consumption and cannot easily see how individual equipment drives monthly operating costs.',
    contribution:
      'I evolved an initial single-user calculator into a multi-workspace SaaS platform with a decoupled Python/FastAPI backend and Next.js/TypeScript frontend. I designed the SQLAlchemy relational schema, JWT workspace authentication, interactive Recharts dashboards, and an immutable snapshot calculation engine with PDF and CSV exports.',
    features: [
      'Multi-workspace accounts with role-based permissions',
      'Machine inventory and power-rating management',
      'Dated utility tariff configuration',
      'Daily, weekly, and monthly electricity cost estimates',
      'Per-machine breakdown with interactive Recharts visualizations',
      'Historical report archive with PDF and CSV exports',
    ],
    technicalChallenge:
      'Preserving calculation accuracy and financial history when electricity tariffs fluctuate. Designed tariffs as dated versions and estimates as immutable snapshots so new rates never rewrite past results.',
    impact:
      'Enabled workshop managers to forecast granular energy expenses accurately and protected historical audits against changing utility tariffs across active workspaces and logged machines.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'JWT',
      'Recharts',
      'Vercel & Render',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'sabipadi-passam',
    organization: 'Sabipadi & PassAm',
    role: 'Founder & Lead Full-Stack Developer',
    period: 'April 2025 – Present',
    arrangement: 'Product Venture · Remote',
    responsibilities: [
      'Spearhead end-to-end product architecture, full-stack development, and deployment for two scalable digital platforms.',
      'Design and integrate AI-driven learning and career workflows tailored to real student and graduate needs.',
      'Manage database architecture, API security, UI/UX implementation, and continuous feature iteration based on user feedback.',
    ],
    projectsWorkedOn: [
      {
        name: 'Sabipadi',
        description:
          'An AI-powered career platform analyzing the strengths and skill gaps of students, graduates, and career switchers to build personalized learning roadmaps.',
      },
      {
        name: 'PassAm',
        description:
          'A student learning platform built for Nigeria’s data realities, combining AI tutoring, quizzes, and progress tracking with offline-first access.',
      },
    ],
    achievements: [
      'Architected, built, and launched two production-ready platforms from the ground up.',
      'Integrated AI workflows to streamline user onboarding and study engagement.',
      'Onboarded 100+ active users while maintaining 99.9% platform uptime.',
    ],
  },
  {
    id: 'door-rite',
    organization: 'Door-Rite',
    role: 'Frontend Developer',
    period: 'February 2026 – April 2026',
    arrangement: 'Remote Contract',
    responsibilities: [
      'Collaborated remotely with backend developers and product stakeholders to build responsive, user-friendly interfaces for a logistics and delivery application.',
      'Translated UI/UX wireframes into clean, modular frontend code and integrated RESTful APIs for real-time order tracking and user management.',
      'Optimized application performance and cross-device responsiveness for smooth mobile and desktop access.',
    ],
    projectsWorkedOn: [
      {
        name: 'Door-Rite Delivery Application',
        description:
          'Customer-facing ordering interface, live delivery status views, and user account workflows.',
      },
    ],
    achievements: [
      'Delivered core frontend modules on schedule within a tight 3-month sprint cycle, enabling smooth end-to-end order placement and tracking.',
      'Improved interface responsiveness and reduced page load friction across mobile browsers.',
    ],
  },
  {
    id: 'freelance',
    organization: 'Self-Employed / Freelance',
    role: 'Full-Stack Software Developer',
    period: 'April 2021 – Present',
    arrangement: 'Independent Consulting · Lagos & Remote',
    responsibilities: [
      'Consult with small-to-large scale businesses and educational institutions to design, build, and deploy custom web applications.',
      'Implement third-party integrations including local and international payment gateways (Paystack, Flutterwave, Monnify) and AI APIs.',
      'Provide ongoing maintenance, system upgrades, and technical support for live client platforms.',
    ],
    projectsWorkedOn: [
      {
        name: 'Client Web Platforms',
        description:
          'Custom school management portals, e-learning tools, business workflow dashboards, and payment-enabled web applications.',
      },
    ],
    achievements: [
      'Built a 5-year track record delivering reliable, production-grade software solutions across education and commercial sectors.',
      'Helped clients digitize manual administrative and billing processes, reducing operational bottlenecks.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    summary: 'Accessible, responsive interfaces built with clean component architecture.',
    items: [
      { name: 'HTML & CSS', level: 'Strong', context: 'Semantic markup, responsive layouts, WCAG contrast' },
      { name: 'JavaScript (ES2022+)', level: 'Strong', context: 'Async flows, browser APIs, state logic' },
      { name: 'TypeScript', level: 'Strong', context: 'Strict typing across UI and API boundaries' },
      { name: 'React', level: 'Strong', context: 'Modular hooks, accessible interactive state' },
      { name: 'Next.js', level: 'Strong', context: 'App Router, API routes, SSR, production builds' },
      { name: 'Tailwind CSS', level: 'Strong', context: 'Design systems, dual-theme light/dark palettes' },
    ],
  },
  {
    category: 'Backend',
    summary: 'Resilient APIs, server-enforced permissions, and clean business logic.',
    items: [
      { name: 'Node.js', level: 'Proficient', context: 'Runtime services, webhook handlers, integrations' },
      { name: 'Express.js', level: 'Proficient', context: 'Structured routing, middleware, REST endpoints' },
      { name: 'REST APIs', level: 'Strong', context: 'Schema design, validation, idempotent mutations' },
      { name: 'Python & FastAPI', level: 'Working', context: 'Decoupled analytics & tariff estimation backend' },
    ],
  },
  {
    category: 'Database',
    summary: 'Relational modeling, transactions, and cloud-hosted data stores.',
    items: [
      { name: 'PostgreSQL', level: 'Strong', context: 'Atomic transactions, unique constraints, migrations' },
      { name: 'Supabase', level: 'Proficient', context: 'Hosted Postgres, Auth, row-level workflows' },
      { name: 'MongoDB', level: 'Working', context: 'Document schemas for flexible content apps' },
      { name: 'Prisma & SQLAlchemy', level: 'Proficient', context: 'Type-safe ORM queries and relational schemas' },
    ],
  },
  {
    category: 'Tools & Deployment',
    summary: 'Reliable version control, testing workflows, and cloud hosting.',
    items: [
      { name: 'Git & GitHub', level: 'Strong', context: 'Branching, pull requests, collaborative reviews' },
      { name: 'Vercel & Render', level: 'Strong', context: 'Production frontend/backend deployment pipelines' },
      { name: 'Postman', level: 'Proficient', context: 'API testing, webhook inspection, documentation' },
      { name: 'Figma', level: 'Proficient', context: 'Translating wireframes accurately into code' },
      { name: 'Docker', level: 'Working', context: 'Containerized local setups and reproducible builds' },
    ],
  },
  {
    category: 'Other',
    summary: 'Production integrations spanning security, monetization, and applied AI.',
    items: [
      { name: 'Authentication & RBAC', level: 'Strong', context: 'Auth.js, Supabase Auth, JWT, server checks' },
      { name: 'Payment Integration', level: 'Strong', context: 'Paystack, Stripe, Monnify, Flutterwave webhooks' },
      { name: 'AI APIs', level: 'Proficient', context: 'Gemini & Groq workflows, structured outputs' },
      { name: 'Offline PWA & Sync', level: 'Proficient', context: 'IndexedDB, service workers, retry queues' },
      { name: 'Testing & Verification', level: 'Working', context: 'Unit checks, API verification, UI edge cases' },
    ],
  },
];

export const EDUCATION = {
  institution: 'Yaba College Of Technology',
  degree: 'National Diploma',
  course: 'Mechatronics Engineering',
  graduationYear: 'Expected 2026',
  location: 'Yaba, Lagos, Nigeria',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'meta-fe',
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta',
    platform: 'via Coursera',
    year: '2025',
    focus: 'Modern React architecture, responsive UI systems, accessibility, and front-end engineering practices.',
  },
  {
    id: 'mern-packt',
    title: 'MERN Stack Development Specialization',
    issuer: 'Packt',
    platform: 'via Coursera',
    year: '2026',
    focus: 'End-to-end MongoDB, Express.js, React, and Node.js application design and API deployment.',
  },
];

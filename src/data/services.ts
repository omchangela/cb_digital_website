import { Service } from '@/types';

export const SERVICES: Service[] = [
  {
    id: 'service-custom-enterprise-software',
    slug: 'custom-enterprise-software',
    aliases: ['erp-crm-development', 'enterprise-software', 'custom-software'],
    title: 'Custom Enterprise Software & ERP/CRM',
    tagline: 'Tailored ERP, CRM, inventory, billing, and multi-branch operations platforms engineered around your exact business workflows.',
    icon: 'Layers',
    shortDescription:
      'Replace fragmented spreadsheets and rigid off-the-shelf tools with unified, scalable software built specifically for your operations.',
    fullDescription:
      'CB Digital Solutions designs and engineers mission-critical enterprise software—from custom ERP and inventory management systems to multi-branch CRM and GST-compliant billing platforms. Every system is architected for high reliability, role-based access control, audit trails, and seamless integration with your existing accounting and logistics tools.',
    deliverables: [
      'Custom ERP, Inventory & Order Management Systems',
      'Role-Based Access Control (RBAC) & Multi-Branch Dashboards',
      'Automated Invoicing, GST/Tax Reporting & Ledger Sync',
      'Real-Time Analytics & Executive KPI Reporting',
      'Complete Documentation, Training & SLA Support',
    ],
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'Python / FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    timeline: '6 – 14 Weeks (Milestone-Based)',
    startingPriceINR: 150000,
    startingPriceUSD: 2500,
    benefits: [
      { title: '100% Workflow Fit', desc: 'Engineered around your exact operational rules, approvals, and reporting needs.' },
      { title: 'Zero Per-User Lock-In', desc: 'Scale to 50 or 5,000 employees without escalating per-seat SaaS license fees.' },
      { title: 'Enterprise Security', desc: 'Encrypted data at rest and in transit with granular audit logging.' },
    ],
    processSteps: [
      { step: 1, title: 'Discovery & Process Mapping', description: 'We audit your current workflows, bottlenecks, and integration points.' },
      { step: 2, title: 'Architecture & UI Blueprint', description: 'Interactive wireframes, database schema, and milestone roadmap sign-off.' },
      { step: 3, title: 'Agile Sprint Engineering', description: 'Bi-weekly staging builds with automated testing and stakeholder reviews.' },
      { step: 4, title: 'Deployment & Team Onboarding', description: 'Zero-downtime cloud launch, staff training, and ongoing SLA maintenance.' },
    ],
  },
  {
    id: 'service-saas-web-engineering',
    slug: 'saas-web-application-development',
    aliases: ['web-development', 'saas-development', 'web-applications'],
    title: 'SaaS & Web Application Engineering',
    tagline: 'High-performance, multi-tenant SaaS products, customer portals, and B2B web platforms built for speed and scale.',
    icon: 'Globe',
    shortDescription:
      'Launch or modernize your digital product with resilient cloud-native web applications, subscription billing, and sub-second UX.',
    fullDescription:
      'Whether you are launching a new B2B SaaS platform or upgrading a legacy web portal, CB Digital Solutions delivers full-stack web engineering with modern React/Next.js frontends, resilient APIs, multi-tenant data isolation, and integrated payment & subscription workflows.',
    deliverables: [
      'Multi-Tenant SaaS Architecture & Tenant Isolation',
      'Customer Self-Service Portals & Admin Control Planes',
      'Subscription Billing, Webhooks & Usage Metering',
      'SEO-Optimized Marketing & Onboarding Funnels',
      'Automated CI/CD Pipelines & Performance Monitoring',
    ],
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe / Razorpay', 'AWS'],
    timeline: '4 – 12 Weeks',
    startingPriceINR: 120000,
    startingPriceUSD: 2000,
    benefits: [
      { title: 'Built for Growth', desc: 'Clean modular architecture that supports rapid feature iteration and high traffic.' },
      { title: 'Sub-Second Performance', desc: 'Server-side rendering, edge caching, and optimized database queries.' },
    ],
    processSteps: [
      { step: 1, title: 'Product Strategy & Scope', description: 'Define MVP/v2 scope, user personas, and core monetization flows.' },
      { step: 2, title: 'Design System & Prototyping', description: 'Craft responsive UI components and interactive user journeys.' },
      { step: 3, title: 'Full-Stack Development', description: 'Build frontend, backend APIs, auth, and billing integrations.' },
      { step: 4, title: 'QA, Launch & Scaling', description: 'Load testing, security hardening, and production observability.' },
    ],
  },
  {
    id: 'service-mobile-app-development',
    slug: 'mobile-app-development',
    aliases: ['flutter-apps', 'ios-android-apps', 'mobile-apps'],
    title: 'Mobile App Development (iOS & Android)',
    tagline: 'Native-feel cross-platform mobile apps for field teams, logistics, retail customers, and enterprise operations.',
    icon: 'Smartphone',
    shortDescription:
      'Empower customers and field staff with fast, offline-capable iOS and Android applications synced in real time with your backend.',
    fullDescription:
      'CB Digital Solutions builds reliable mobile applications using Flutter and React Native for customer engagement, field-force automation, GPS fleet tracking, and B2B ordering. We handle everything from UI/UX design and offline sync to App Store and Google Play deployment.',
    deliverables: [
      'Cross-Platform iOS & Android Applications',
      'Offline-First Sync & Real-Time Push Notifications',
      'GPS Tracking, QR/Barcode Scanning & Biometric Auth',
      'Unified REST / GraphQL Backend Integration',
      'App Store & Google Play Store Submission Support',
    ],
    techStack: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'PostgreSQL'],
    timeline: '6 – 12 Weeks',
    startingPriceINR: 135000,
    startingPriceUSD: 2200,
    benefits: [
      { title: 'Single Codebase Efficiency', desc: 'Ship simultaneously on iOS and Android without doubling engineering costs.' },
      { title: 'Field-Ready Reliability', desc: 'Works smoothly even in low-connectivity environments with background sync.' },
    ],
    processSteps: [
      { step: 1, title: 'Mobile UX & Flow Design', description: 'Thumb-friendly navigation, wireframes, and interactive prototypes.' },
      { step: 2, title: 'App & API Engineering', description: 'Build core screens, local storage, and real-time backend sync.' },
      { step: 3, title: 'Device & Field Testing', description: 'QA across iOS and Android screen sizes, permissions, and network states.' },
      { step: 4, title: 'Store Release & Analytics', description: 'Play Store / App Store publishing and crash-free monitoring.' },
    ],
  },
  {
    id: 'service-ai-automation',
    slug: 'ai-workflow-automation',
    aliases: ['ai-solutions', 'business-automation', 'data-analytics'],
    title: 'AI, Workflow Automation & BI Analytics',
    tagline: 'Automate repetitive operations, deploy intelligent AI assistants, and turn business data into real-time executive insights.',
    icon: 'Cpu',
    shortDescription:
      'Eliminate manual data entry and slow reporting with AI document processing, WhatsApp/CRM automation, and live BI dashboards.',
    fullDescription:
      'We help businesses harness practical AI and workflow automation—connecting your CRM, ERP, WhatsApp Business API, email, and databases. From AI customer support agents trained on your company knowledge base to automated invoice extraction and executive BI dashboards, we deliver measurable ROI.',
    deliverables: [
      'Custom AI Knowledge Assistants & Support Agents',
      'Automated Lead Routing, WhatsApp & Email Workflows',
      'OCR / Document & Invoice Data Extraction Pipelines',
      'Executive Business Intelligence & Forecasting Dashboards',
      'API & Webhook Orchestration Across Business Tools',
    ],
    techStack: ['Python', 'FastAPI', 'OpenAI / Claude APIs', 'pgvector', 'LangChain', 'PowerBI / Custom BI'],
    timeline: '3 – 8 Weeks',
    startingPriceINR: 95000,
    startingPriceUSD: 1500,
    benefits: [
      { title: 'Hours Saved Daily', desc: 'Automate repetitive approvals, follow-ups, and report generation.' },
      { title: 'Private & Secure Data', desc: 'Strict data boundaries so your proprietary business data stays yours.' },
    ],
    processSteps: [
      { step: 1, title: 'Automation Audit', description: 'Identify high-ROI manual bottlenecks across sales, support, and ops.' },
      { step: 2, title: 'Pipeline & Prompt Design', description: 'Architect deterministic workflows, guardrails, and data connectors.' },
      { step: 3, title: 'Integration & Testing', description: 'Connect to your live CRM/ERP with human-in-the-loop fallbacks.' },
      { step: 4, title: 'Monitoring & Optimization', description: 'Track accuracy, latency, and time-saved metrics continuously.' },
    ],
  },
  {
    id: 'service-cloud-devops-integrations',
    slug: 'cloud-devops-api-integrations',
    aliases: ['cloud-devops', 'api-integration', 'legacy-modernization'],
    title: 'Cloud, DevOps & API Integrations',
    tagline: 'Modernize legacy systems, migrate to resilient cloud infrastructure, and connect payment, ERP, and logistics APIs.',
    icon: 'Cloud',
    shortDescription:
      'Achieve 99.9% uptime with automated cloud deployments, database optimization, and seamless third-party API integrations.',
    fullDescription:
      'CB Digital Solutions modernizes aging business software and builds fault-tolerant cloud infrastructure on AWS, Google Cloud, and Azure. We also engineer reliable two-way integrations with Tally, Zoho, SAP, Razorpay, Stripe, Shiprocket, and WhatsApp Business APIs.',
    deliverables: [
      'Cloud Migration & Containerization (Docker / Kubernetes)',
      'CI/CD Pipelines, Automated Backups & Disaster Recovery',
      'Payment, Accounting (Tally/Zoho) & Logistics API Integrations',
      'Legacy System Refactoring & Database Performance Tuning',
      '24/7 Uptime Monitoring, SSL & Security Hardening',
    ],
    techStack: ['AWS', 'Google Cloud', 'Docker', 'Nginx', 'GitHub Actions', 'PostgreSQL', 'Terraform'],
    timeline: '2 – 6 Weeks',
    startingPriceINR: 65000,
    startingPriceUSD: 1000,
    benefits: [
      { title: 'Zero-Downtime Releases', desc: 'Automated deployments with instant rollback and health checks.' },
      { title: 'Unified Data Flow', desc: 'Eliminate manual CSV exports between your website, CRM, and accounting.' },
    ],
    processSteps: [
      { step: 1, title: 'Infrastructure & API Audit', description: 'Review current hosting, bottlenecks, security gaps, and API specs.' },
      { step: 2, title: 'Architecture Blueprint', description: 'Design scalable cloud topology and integration data contracts.' },
      { step: 3, title: 'Migration & Integration', description: 'Implement IaC, CI/CD, and resilient webhook/API syncs.' },
      { step: 4, title: 'Load Testing & Handover', description: 'Verify failover, alerts, and documentation for your team.' },
    ],
  },
  {
    id: 'service-dedicated-engineering-teams',
    slug: 'dedicated-engineering-teams',
    aliases: ['dedicated-teams', 'staff-augmentation', 'ui-ux-design'],
    title: 'Dedicated Engineering Teams & UI/UX',
    tagline: 'Extend your in-house capacity with vetted full-stack engineers, mobile developers, and product designers.',
    icon: 'Users',
    shortDescription:
      'Onboard experienced Next.js, Node.js, Python, Flutter, and UI/UX specialists aligned to your timezone and sprint cadence.',
    fullDescription:
      'Scale your software delivery without months of recruiting. CB Digital Solutions provides dedicated engineers and product designers who integrate directly into your Slack, Jira, and GitHub workflows—delivering transparent daily progress, clean code, and predictable monthly velocity.',
    deliverables: [
      'Dedicated Full-Stack, Frontend, Backend & Mobile Engineers',
      'Product UI/UX Designers (Figma Design Systems & Prototypes)',
      'Direct Communication via Slack / Microsoft Teams & Daily Standups',
      'Strict NDA Protection & 100% Client IP Ownership',
      'Flexible Monthly Retainers with Easy Scaling',
    ],
    techStack: ['Next.js', 'React', 'Node.js', 'Python', 'Flutter', 'Figma', 'PostgreSQL', 'AWS'],
    timeline: 'Onboarding in 48 – 72 Hours',
    startingPriceINR: 999,
    startingPriceUSD: 15,
    benefits: [
      { title: 'Pre-Vetted Senior Talent', desc: 'Engineers experienced in production business software and enterprise architecture.' },
      { title: 'Timezone Aligned', desc: 'Seamless collaboration across India, Middle East, Europe, and North America.' },
    ],
    processSteps: [
      { step: 1, title: 'Share Skill & Team Needs', description: 'Tell us the tech stack, seniority, and project goals.' },
      { step: 2, title: 'Curated Profiles & Interview', description: 'Meet shortlisted engineers and review relevant past work.' },
      { step: 3, title: 'Seamless Onboarding', description: 'Sign NDA and integrate directly into your repos and sprint board.' },
      { step: 4, title: 'Continuous Delivery', description: 'Weekly demos, code reviews, and transparent progress reporting.' },
    ],
  },
];

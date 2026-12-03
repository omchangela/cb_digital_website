import { CaseStudy } from '@/types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-study-fintech-gateway',
    slug: 'scaling-fintech-payment-engine',
    title: 'Modernizing Payment Orchestration for a High-Volume Retail Enterprise',
    clientName: 'Nexus Retail Direct',
    clientIndustry: 'Retail & E-Commerce',
    category: 'Enterprise Fintech',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?q=80&w=1200&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1600&auto=format&fit=crop',
    metrics: [
      { label: 'Payment Success Rate', value: '98.4%', change: '+14%' },
      { label: 'Monthly GMV Processed', value: '₹4.2 Cr', change: '3.5x' },
      { label: 'Checkout Latency', value: '1.2s', change: '-65%' },
    ],
    challenge:
      'Nexus Retail was struggling with payment gateway drops during flash sales, high cart abandonment, and delayed invoice reconciliations that cost over 18 hours of manual accounting every week.',
    solution:
      'CB Digital Solutions engineered a custom multi-gateway checkout routing platform with smart retry logic, automatic failover across payment providers, and automated GST invoice reconciliation.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Razorpay API', 'Docker'],
    testimonial: {
      quote:
        'CB Digital Solutions transformed our payment infrastructure. Our transaction drop rate fell immediately, and our finance team saved dozens of hours every week.',
      author: 'Rajesh Varma',
      role: 'Chief Technology Officer',
      company: 'Nexus Retail Direct',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: 'case-study-telecalling-crm',
    slug: 'telecalling-automation-real-estate',
    title: 'Custom Lead Distribution & Sales CRM for 45+ Property Advisors',
    clientName: 'Horizon Infra Realty',
    clientIndustry: 'Real Estate & Property Development',
    category: 'Custom CRM & Automation',
    thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop',
    metrics: [
      { label: 'Lead Response Time', value: '< 90 sec', change: '-80%' },
      { label: 'Daily Calls Logged', value: '3,800+', change: '+120%' },
      { label: 'Site Visit Conversion', value: '28%', change: '+35%' },
    ],
    challenge:
      'Incoming leads from digital campaigns took hours to reach sales advisors, causing lost buyer interest and zero visibility into follow-up accountability.',
    solution:
      'CB Digital Solutions built a custom real-time CRM with instant webhook lead ingestion, round-robin advisor routing, call disposition tracking, and automated WhatsApp brochure follow-ups.',
    techStack: ['Next.js', 'FastAPI', 'PostgreSQL', 'WhatsApp Cloud API', 'WebSockets'],
    testimonial: {
      quote:
        'The speed at which leads are routed to our sales floor now is incredible. We closed record property bookings in the very first quarter after launch.',
      author: 'Pooja Sharma',
      role: 'Head of Sales Operations',
      company: 'Horizon Infra Realty',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: 'case-study-ai-customer-support',
    slug: 'ai-knowledge-agent-edtech',
    title: '24/7 AI Knowledge Assistant & Student Support Automation',
    clientName: 'SkillPulse Academy',
    clientIndustry: 'EdTech & Online Learning',
    category: 'AI & Workflow Automation',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop',
    metrics: [
      { label: 'Autonomous Resolution', value: '76%', change: '+52%' },
      { label: 'Average Response Time', value: '8 sec', change: '-95%' },
      { label: 'Student CSAT Score', value: '4.9/5', change: '+18%' },
    ],
    challenge:
      'SkillPulse was receiving 1,500+ daily repetitive queries about course schedules, syllabus details, and certification exams, overwhelming their support staff.',
    solution:
      'CB Digital Solutions engineered a custom RAG-powered AI assistant integrated with their curriculum database, providing instant cited answers and seamless human escalation.',
    techStack: ['Next.js', 'Python', 'pgvector', 'PostgreSQL', 'Tailwind CSS'],
    testimonial: {
      quote:
        'Our students get accurate answers instantly at any hour without waiting for support queues. CB Digital Solutions delivered a rock-solid AI system.',
      author: 'Ananya Deshmukh',
      role: 'Director of Learning Experience',
      company: 'SkillPulse Academy',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: 'case-study-fleetpulse-logistics',
    slug: 'cold-chain-logistics-gps-tracking',
    title: 'Real-Time Fleet Dispatch & Cold-Chain Monitoring Platform',
    clientName: 'Kavita Logistics Network',
    clientIndustry: 'Supply Chain & Cold Logistics',
    category: 'Mobile & Cloud Software',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop',
    metrics: [
      { label: 'Active Fleet Managed', value: '320+', change: '+45%' },
      { label: 'Route Fuel Savings', value: '18%', change: '-18%' },
      { label: 'On-Time Delivery Rate', value: '96.8%', change: '+22%' },
    ],
    challenge:
      'Managing temperature-sensitive shipments across 300+ trucks relied on manual phone calls and disconnected GPS portals, risking spoilage and delayed deliveries.',
    solution:
      'CB Digital Solutions developed a unified dispatch control center and driver Flutter mobile app with live GPS telemetry, geofence alerts, and digital proof-of-delivery.',
    techStack: ['Flutter', 'Next.js', 'Node.js', 'PostgreSQL', 'WebSockets', 'AWS'],
    testimonial: {
      quote:
        'Our dispatchers now track every route and temperature alert from a single screen. The mobile app was adopted by our drivers within days.',
      author: 'Harish Ranganathan',
      role: 'Managing Director',
      company: 'Kavita Logistics Network',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    },
  },
];

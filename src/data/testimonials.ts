export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  rating: number;
  productOrService: string;
  content: string;
  verifiedBuyer: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Vikram Mehta',
    role: 'Founder & CEO',
    company: 'LeadScale Operations',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    productOrService: 'Custom CRM & Workflow Automation',
    content:
      'CB Digital Solutions replaced three disconnected tools with one custom CRM tailored to our sales floor. Our team productivity jumped within the first month of rollout.',
    verifiedBuyer: true,
  },
  {
    id: 'test-2',
    name: 'Sarah Jenkins',
    role: 'VP of Product',
    company: 'FinSync Global',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    productOrService: 'SaaS Platform & Cloud Architecture',
    content:
      'Their engineering discipline is outstanding. CB Digital Solutions architected our multi-tenant SaaS portal, automated CI/CD on AWS, and delivered every milestone on schedule.',
    verifiedBuyer: true,
  },
  {
    id: 'test-3',
    name: 'Harish Ranganathan',
    role: 'Managing Director',
    company: 'Kavita Logistics',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    productOrService: 'Mobile App & Dispatch ERP',
    content:
      'The Flutter driver app and real-time dispatch dashboard transformed our daily operations. Our team now manages 300+ active routes with complete visibility.',
    verifiedBuyer: true,
  },
  {
    id: 'test-4',
    name: 'Neha Kapoor',
    role: 'Head of Operations',
    company: 'BrightSteps EdTech',
    avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    productOrService: 'AI Support & Analytics Platform',
    content:
      'CB Digital Solutions built an AI assistant and analytics suite that cut our support response times by over 90% while keeping all student data strictly private.',
    verifiedBuyer: true,
  },
];

export interface FAQ {
  id: string;
  category: 'General' | 'Engagement & Delivery' | 'Security & IP' | 'Support & Scaling';
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    category: 'Engagement & Delivery',
    question: 'What types of business software does CB Digital Solutions build?',
    answer:
      'We specialize in custom enterprise software including ERP & CRM systems, B2B SaaS platforms, customer portals, iOS & Android mobile apps, AI workflow automation, and cloud/API integrations tailored to your business processes.',
  },
  {
    id: 'faq-2',
    category: 'Security & IP',
    question: 'Do we get 100% ownership of the custom software and intellectual property?',
    answer:
      'Yes. Every custom software engagement is backed by a strict NDA and Master Services Agreement guaranteeing 100% client ownership of the source code, architecture, and data.',
  },
  {
    id: 'faq-3',
    category: 'Engagement & Delivery',
    question: 'How do you structure project timelines and pricing?',
    answer:
      'We offer both fixed-scope milestone delivery for well-defined projects and dedicated monthly engineering retainers for evolving products. You receive transparent sprint demos every two weeks.',
  },
  {
    id: 'faq-4',
    category: 'Support & Scaling',
    question: 'Do you provide post-launch maintenance, cloud hosting, and SLA support?',
    answer:
      'Absolutely. After launch, we provide ongoing SLA maintenance, security patching, cloud performance monitoring, and feature enhancements as your business grows.',
  },
];

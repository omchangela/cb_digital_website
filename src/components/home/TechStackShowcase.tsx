'use client';

import React, { useState } from 'react';
import { Code2, Server, Smartphone, Cpu, Cloud } from 'lucide-react';

const STACK_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend & Web',
    icon: Code2,
    items: [
      { name: 'Next.js 16', role: 'App Router & SSR' },
      { name: 'React 19', role: 'Interactive UI' },
      { name: 'TypeScript', role: 'Type-Safe Code' },
      { name: 'Tailwind CSS', role: 'Design Systems' },
      { name: 'GSAP / Motion', role: 'Smooth Animations' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    icon: Server,
    items: [
      { name: 'Node.js / NestJS', role: 'Scalable APIs' },
      { name: 'Python / FastAPI', role: 'High-Speed Services' },
      { name: 'PostgreSQL', role: 'Relational Core' },
      { name: 'Redis', role: 'Caching & Queues' },
      { name: 'Prisma ORM', role: 'Schema & Migrations' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    icon: Smartphone,
    items: [
      { name: 'Flutter', role: 'iOS & Android' },
      { name: 'React Native', role: 'Cross-Platform' },
      { name: 'Swift & Kotlin', role: 'Native Modules' },
      { name: 'Firebase', role: 'Push & Realtime' },
      { name: 'Offline Sync', role: 'Field Reliability' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    icon: Cpu,
    items: [
      { name: 'OpenAI / Claude', role: 'LLM Workflows' },
      { name: 'pgvector', role: 'Semantic Search' },
      { name: 'LangChain', role: 'Agent Pipelines' },
      { name: 'WhatsApp Cloud', role: 'Automated Messaging' },
      { name: 'BI Dashboards', role: 'Executive Insights' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    icon: Cloud,
    items: [
      { name: 'AWS & GCP', role: 'Cloud Infrastructure' },
      { name: 'Docker', role: 'Containerization' },
      { name: 'GitHub Actions', role: 'CI/CD Automation' },
      { name: 'Nginx', role: 'Reverse Proxy & SSL' },
      { name: 'Terraform', role: 'Infrastructure as Code' },
    ],
  },
];

export function TechStackShowcase() {
  const [activeTab, setActiveTab] = useState('frontend');
  const current = STACK_CATEGORIES.find((c) => c.id === activeTab) || STACK_CATEGORIES[0];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#eaf4fc] text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-3">
            Modern Technology Stack
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
            Proven Technologies Built for Longevity
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            We choose battle-tested frameworks and cloud infrastructure that keep your software fast,
            secure, and easy for your team to maintain.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {STACK_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  active
                    ? 'bg-[#103766] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-[#eaf4fc] hover:text-[#1375bc]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Stack Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {current.items.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-[#1375bc]/40 p-5 text-center transition-all hover-lift"
            >
              <div className="font-heading font-bold text-base text-[#103766]">{item.name}</div>
              <div className="text-xs text-slate-500 mt-1">{item.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

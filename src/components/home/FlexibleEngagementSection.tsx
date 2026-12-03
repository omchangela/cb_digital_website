'use client';

import React from 'react';
import Link from 'next/link';
import { Briefcase, Users, RefreshCw, ArrowRight, CheckCircle2 } from 'lucide-react';

const ENGAGEMENT_MODELS = [
  {
    icon: Briefcase,
    badge: 'Fixed Scope & Timeline',
    title: 'Turnkey Project Delivery',
    desc: 'Ideal for well-defined business applications, ERP/CRM modules, or MVP launches with clear milestones and guaranteed delivery.',
    points: [
      'Detailed discovery & architecture blueprint',
      'Fixed milestone-based pricing & schedule',
      'Bi-weekly staging demos & QA sign-off',
    ],
    cta: 'Estimate Your Project',
    href: '/project-estimation',
    accent: 'blue',
  },
  {
    icon: Users,
    badge: 'Most Popular',
    title: 'Dedicated Engineering Squads',
    desc: 'Scale your product velocity with full-time senior engineers, UI/UX designers, and QA integrated directly into your team.',
    points: [
      '48-hour onboarding into your Slack & GitHub',
      'Full-stack, mobile & AI specialists',
      'Flexible monthly retainers with zero hiring overhead',
    ],
    cta: 'View Dedicated Teams',
    href: '/hire-developers',
    accent: 'orange',
  },
  {
    icon: RefreshCw,
    badge: 'Enterprise Continuity',
    title: 'Modernization & SLA Support',
    desc: 'Upgrade legacy software, migrate to resilient cloud infrastructure, and ensure 99.9% uptime with ongoing engineering support.',
    points: [
      'Legacy code refactoring & database tuning',
      'AWS / GCP CI/CD & security hardening',
      'Dedicated SLA response & feature roadmap',
    ],
    cta: 'Talk to an Architect',
    href: '/contact',
    accent: 'cyan',
  },
];

export function FlexibleEngagementSection() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#fff6ea] text-[#f4901e] text-xs font-bold uppercase tracking-wider mb-3">
            Engagement Models
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
            Flexible Ways to Partner With Us
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Choose the collaboration structure that fits your roadmap, budget, and internal team capacity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ENGAGEMENT_MODELS.map((model) => {
            const Icon = model.icon;
            const isHighlighted = model.accent === 'orange';

            return (
              <div
                key={model.title}
                className={`rounded-3xl p-7 flex flex-col justify-between transition-all hover-lift ${
                  isHighlighted
                    ? 'bg-[#103766] text-white shadow-2xl shadow-[#103766]/20 border border-[#1375bc]'
                    : 'bg-white text-[#0b1f3a] border border-slate-200 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isHighlighted
                          ? 'bg-[#f4901e] text-white'
                          : 'bg-[#eaf4fc] text-[#1375bc]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                        isHighlighted
                          ? 'bg-white/15 text-amber-300'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {model.badge}
                    </span>
                  </div>

                  <h3
                    className={`font-heading text-xl font-bold ${
                      isHighlighted ? 'text-white' : 'text-[#103766]'
                    }`}
                  >
                    {model.title}
                  </h3>

                  <p
                    className={`text-xs sm:text-sm mt-2.5 leading-relaxed ${
                      isHighlighted ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {model.desc}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {model.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2
                          className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            isHighlighted ? 'text-[#f4901e]' : 'text-[#1375bc]'
                          }`}
                        />
                        <span className={isHighlighted ? 'text-slate-200' : 'text-slate-700'}>
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href={model.href}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
                      isHighlighted
                        ? 'bg-[#f4901e] hover:bg-[#d97706] text-white'
                        : 'bg-[#eaf4fc] hover:bg-[#1375bc] text-[#103766] hover:text-white'
                    }`}
                  >
                    <span>{model.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

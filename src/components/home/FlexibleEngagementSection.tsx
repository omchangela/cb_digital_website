'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MODELS = [
  {
    accentBar: 'from-[#103766] to-[#1375bc]',
    badge: 'bg-[#eaf4fc] text-[#1375bc]',
    cardClass: 'bg-white border-[#1375bc]/25',
    btnClass: 'bg-[#1375bc] hover:bg-[#103766] text-white',
    tag: 'Fixed Scope',
    title: 'Turnkey Project Delivery',
    desc: 'Best for clearly scoped ERP/CRM modules, SaaS MVPs, or mobile applications with fixed milestones.',
    points: [
      'Upfront discovery & architecture blueprint',
      'Fixed budget & guaranteed timeline',
      'Bi-weekly staging demos & QA sign-off',
    ],
    cta: 'Estimate Cost',
    href: '/project-estimation',
  },
  {
    accentBar: 'from-[#f4901e] to-amber-500',
    badge: 'bg-[#f4901e] text-white',
    cardClass: 'bg-gradient-to-br from-[#103766] to-[#0a2142] text-white border-[#f4901e]',
    btnClass: 'bg-[#f4901e] hover:bg-[#ea580c] text-white',
    tag: 'Most Popular',
    title: 'Dedicated Engineering Squads',
    desc: 'Full-time senior engineers and UI/UX designers embedded directly into your Slack & GitHub.',
    points: [
      '48-hour onboarding & 7-day trial',
      '160 hrs/month dedicated velocity',
      'Direct sprint management & daily commits',
    ],
    cta: 'Discuss Dedicated Squad',
    href: '/contact',
    dark: true,
  },
  {
    accentBar: 'from-[#19a5c7] to-cyan-500',
    badge: 'bg-cyan-50 text-cyan-700',
    cardClass: 'bg-white border-[#19a5c7]/30',
    btnClass: 'bg-[#103766] hover:bg-[#19a5c7] text-white',
    tag: 'Continuity',
    title: 'Modernization & SLA Support',
    desc: 'Upgrade legacy business software, migrate to AWS/GCP, and guarantee 99.9% uptime.',
    points: [
      'Legacy refactoring & DB optimization',
      'Automated CI/CD & security hardening',
      '24/7 monitoring & priority SLA response',
    ],
    cta: 'Talk to Architect',
    href: '/contact',
  },
];

export function FlexibleEngagementSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.engage-anim-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="py-20 bg-gradient-to-br from-[#eef6fc] via-[#f7fafe] to-[#fff6ea] border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1375bc]/10 text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-3">
            04 / Collaboration
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
            Flexible Engagement Models
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MODELS.map((m) => (
            <div
              key={m.title}
              className={`engage-anim-card rounded-2xl border overflow-hidden flex flex-col justify-between shadow-lg hover-lift ${m.cardClass}`}
            >
              <div>
                <div className={`h-2 w-full bg-gradient-to-r ${m.accentBar}`} />
                <div className="p-7 space-y-4">
                  <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${m.badge}`}>
                    {m.tag}
                  </span>
                  <h3 className={`font-heading text-xl font-extrabold ${m.dark ? 'text-white' : 'text-[#103766]'}`}>
                    {m.title}
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${m.dark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {m.desc}
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {m.points.map((pt) => (
                      <li
                        key={pt}
                        className={`flex items-start gap-2 text-xs sm:text-sm ${m.dark ? 'text-slate-200' : 'text-slate-700'}`}
                      >
                        <Check className="w-4 h-4 text-[#f4901e] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 pb-7">
                <Link
                  href={m.href}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-xs sm:text-sm font-bold transition-colors shadow-sm ${m.btnClass}`}
                >
                  <span>{m.cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

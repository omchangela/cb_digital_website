'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Check, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Discovery & Process Audit',
    desc: 'We map your operational workflows, user permissions, and third-party integrations before engineering begins.',
    badge: 'bg-[#1375bc] text-white',
  },
  {
    num: '02',
    title: 'Architecture & UI Blueprint',
    desc: 'Interactive Figma prototypes, database schemas, and a milestone schedule signed off with your leadership team.',
    badge: 'bg-[#19a5c7] text-white',
  },
  {
    num: '03',
    title: 'Agile Sprint Engineering',
    desc: 'Bi-weekly staging builds, automated QA, and clean Git commits so you see measurable progress every week.',
    badge: 'bg-[#f4901e] text-white',
  },
  {
    num: '04',
    title: 'Cloud Launch & SLA Continuity',
    desc: 'Zero-downtime deployment on AWS/GCP, staff onboarding, and ongoing performance & security monitoring.',
    badge: 'bg-emerald-500 text-white',
  },
];

export function WhyChooseCBSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.process-step-card', {
        x: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="py-20 lg:py-24 bg-[#091c38] bg-gradient-to-b from-[#091c38] via-[#0d264a] to-[#091c38] text-white relative overflow-hidden"
    >
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[#1375bc]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-[#f4901e]/15 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-[#19a5c7]/30 text-[#19a5c7] text-xs font-bold uppercase tracking-wider">
              02 / Engineering Process
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              A Disciplined Process From Discovery to Scale
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every project is structured around clear milestones, transparent codebases, and full
              intellectual property ownership.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="process-step-card p-6 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.05] hover:bg-white/[0.09] hover:border-[#19a5c7]/40 transition-all flex items-start gap-5 backdrop-blur-sm"
              >
                <span
                  className={`w-11 h-11 rounded-xl font-heading text-base font-black flex items-center justify-center flex-shrink-0 shadow-md ${step.badge}`}
                >
                  {step.num}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-extrabold text-white">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Colorful Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl p-7 sm:p-9 bg-white/[0.05] border border-white/10 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-rose-500/15 text-rose-300 text-[11px] font-bold uppercase tracking-wider">
              Off-the-Shelf Tools
            </span>
            <h3 className="font-heading text-xl font-extrabold text-white">
              Limitations of Generic Software
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                'Escalating per-seat subscription costs as headcount grows',
                'Rigid templates that force your team into workarounds',
                'Manual CSV exports across disconnected billing & CRM tools',
                'No ownership of source code or product roadmap',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-400 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl p-7 sm:p-9 bg-gradient-to-br from-[#1375bc] via-[#103766] to-[#0c274d] border border-[#19a5c7]/40 shadow-2xl space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-[#f4901e] text-white text-[11px] font-bold uppercase tracking-wider">
              CB Digital Solutions
            </span>
            <h3 className="font-heading text-xl font-extrabold text-white">
              Custom Software Built Around Your Business
            </h3>
            <ul className="space-y-3 text-sm text-slate-100">
              {[
                '100% IP ownership with zero per-user licensing lock-in',
                'Workflows, approvals & GST/tax logic tailored to your ops',
                'Direct two-way API sync with Tally, Zoho, WhatsApp & gateways',
                'Dedicated cloud hosting, security hardening & SLA support',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#f4901e] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

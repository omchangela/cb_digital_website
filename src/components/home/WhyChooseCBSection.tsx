'use client';

import React from 'react';
import { ShieldCheck, GitBranch, Zap, Headphones } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: '100% IP Ownership & NDA',
    desc: 'Every line of code, database schema, and cloud asset belongs exclusively to your business under strict NDA protection.',
  },
  {
    icon: GitBranch,
    title: 'Milestone-Driven Transparency',
    desc: 'Bi-weekly sprint demos, clean Git history, and staging environments so you see real progress at every stage.',
  },
  {
    icon: Zap,
    title: 'Performance & Security First',
    desc: 'Sub-second APIs, role-based access control, encrypted data flows, and automated testing baked in from day one.',
  },
  {
    icon: Headphones,
    title: 'Long-Term SLA Partnership',
    desc: 'We stay with you beyond launch—handling cloud scaling, security patches, and new feature iterations as you grow.',
  },
];

const DELIVERY_STEPS = [
  { num: '01', title: 'Discovery & Architecture', desc: 'Map business workflows, system integrations, and technical blueprint.' },
  { num: '02', title: 'UI/UX & Prototyping', desc: 'Interactive Figma screens and user-flow validation before coding.' },
  { num: '03', title: 'Agile Engineering', desc: 'Clean full-stack sprints with automated QA and staging previews.' },
  { num: '04', title: 'Cloud Launch & SLA', desc: 'Zero-downtime deployment, team training, and 24/7 monitoring.' },
];

export function WhyChooseCBSection() {
  return (
    <section className="py-20 bg-[#091e3a] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1375bc]/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f4901e]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
                Why CB Digital Solutions
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                Engineering Discipline You Can Rely On
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                We don&apos;t just write code—we partner with your leadership team to solve operational
                bottlenecks with clean, maintainable business software.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#19a5c7]/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#1375bc]/30 text-[#19a5c7] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-base text-white">{item.title}</h3>
                    <p className="text-xs text-slate-300/85 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Delivery Lifecycle */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white/[0.04] border border-white/15 p-7 sm:p-8 backdrop-blur-md">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#f4901e]">
                  Our Proven Process
                </span>
                <h3 className="font-heading text-2xl font-bold text-white mt-1">
                  From Business Idea to Production Software
                </h3>
              </div>

              <div className="space-y-4">
                {DELIVERY_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.05] border border-white/10"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#f4901e] text-white font-heading font-extrabold text-sm flex items-center justify-center flex-shrink-0">
                      {step.num}
                    </div>
                    <div>
                      <div className="font-heading font-bold text-sm sm:text-base text-white">
                        {step.title}
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


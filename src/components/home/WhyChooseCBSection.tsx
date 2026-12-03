'use client';

import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Discovery & Process Audit',
    desc: 'We map your operational workflows, user roles, and third-party integrations before writing a single line of code.',
  },
  {
    num: '02',
    title: 'UI/UX & System Blueprint',
    desc: 'Interactive prototypes, database schema design, and a fixed milestone roadmap signed off with your team.',
  },
  {
    num: '03',
    title: 'Agile Sprint Engineering',
    desc: 'Bi-weekly staging builds, automated testing, and transparent progress reviews so you stay in full control.',
  },
  {
    num: '04',
    title: 'Cloud Launch & SLA Support',
    desc: 'Zero-downtime deployment, team onboarding, and ongoing cloud monitoring & feature evolution.',
  },
];

export function WhyChooseCBSection() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Horizontal 4-Step Delivery Timeline */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#eaf4fc] text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-3">
              How We Deliver
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
              From Business Challenge to Production Software
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-slate-200 p-6 relative hover-lift"
              >
                <div className="font-heading text-4xl font-black text-[#1375bc]/15 mb-3">
                  {step.num}
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#fff6ea] text-[#f4901e] text-[11px] font-bold mb-2">
                  Step {step.num}
                </div>
                <h3 className="font-heading font-bold text-lg text-[#103766]">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Block: Generic Tools vs CB Digital Custom Software */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-8">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Generic Off-the-Shelf Software
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-800 mb-5">
              Why Growing Businesses Outgrow Rigid Tools
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              {[
                'Escalating per-user monthly subscription fees as your team grows',
                'Forced to change your business workflows to fit rigid templates',
                'Disconnected spreadsheets and manual CSV exports between tools',
                'Zero control over feature roadmap or data residency',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#103766] text-white rounded-3xl border border-[#1375bc] p-7 sm:p-8 shadow-xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#f4901e] mb-2">
              CB Digital Solutions Approach
            </div>
            <h3 className="font-heading text-xl font-bold text-white mb-5">
              Custom Business Software You Own &amp; Control
            </h3>
            <ul className="space-y-3 text-sm text-slate-200">
              {[
                '100% intellectual property ownership with zero per-seat lock-in',
                'Built around your exact approvals, billing, and reporting logic',
                'Unified API integrations with Tally, Zoho, WhatsApp & payment gateways',
                'Dedicated cloud hosting, security hardening & long-term SLA support',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#19a5c7] flex-shrink-0 mt-1" />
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

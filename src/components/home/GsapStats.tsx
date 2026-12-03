'use client';

import React from 'react';
import { Building2, Server, Users, ShieldCheck } from 'lucide-react';

const METRICS = [
  {
    icon: Building2,
    value: '120+',
    label: 'Business Platforms Built',
    sub: 'ERP, CRM, SaaS & Mobile Apps',
  },
  {
    icon: Server,
    value: '99.9%',
    label: 'Production Uptime SLA',
    sub: 'AWS & GCP Cloud Architecture',
  },
  {
    icon: Users,
    value: '48 Hrs',
    label: 'Team Onboarding Speed',
    sub: 'Dedicated Engineering Squads',
  },
  {
    icon: ShieldCheck,
    value: '100%',
    label: 'Client IP Ownership',
    sub: 'NDA Protected & Clean Code',
  },
];

export function GsapStats() {
  return (
    <section className="bg-[#091e3a] text-white py-10 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {METRICS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-4 pt-4 sm:pt-0 sm:pl-6 first:pl-0 first:pt-0">
                <div className="w-11 h-11 rounded-xl bg-[#1375bc]/25 border border-[#19a5c7]/30 text-[#19a5c7] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-heading text-2xl font-extrabold text-white leading-none">
                    {item.value}
                  </div>
                  <div className="text-xs font-bold text-[#f4901e] mt-1">{item.label}</div>
                  <div className="text-[11px] text-slate-400">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

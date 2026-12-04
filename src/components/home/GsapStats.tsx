'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Building2, Server, Users, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    icon: Building2,
    value: '120+',
    label: 'Enterprise Systems',
    sub: 'ERP, CRM, SaaS & Mobile',
    cardBg: 'bg-gradient-to-br from-[#eaf4fc] to-white border-[#1375bc]/25',
    iconBg: 'bg-[#1375bc] text-white',
    valColor: 'text-[#103766]',
  },
  {
    icon: Server,
    value: '99.9%',
    label: 'Production Uptime',
    sub: 'AWS & GCP Cloud SLA',
    cardBg: 'bg-gradient-to-br from-cyan-50 to-white border-[#19a5c7]/30',
    iconBg: 'bg-[#19a5c7] text-white',
    valColor: 'text-[#0e7490]',
  },
  {
    icon: Users,
    value: '48h',
    label: 'Squad Onboarding',
    sub: 'Dedicated Engineering Teams',
    cardBg: 'bg-gradient-to-br from-[#fff6ea] to-white border-[#f4901e]/30',
    iconBg: 'bg-[#f4901e] text-white',
    valColor: 'text-[#c2410c]',
  },
  {
    icon: ShieldCheck,
    value: '100%',
    label: 'IP Ownership',
    sub: 'NDA Protected & Clean Code',
    cardBg: 'bg-gradient-to-br from-slate-100 to-white border-[#103766]/20',
    iconBg: 'bg-[#103766] text-white',
    valColor: 'text-[#103766]',
  },
];

export function GsapStats() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.stat-anim-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="bg-[#eef5fc] py-10 border-y border-[#1375bc]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`stat-anim-card rounded-2xl border p-5 flex items-center gap-4 shadow-sm hover-lift ${stat.cardBg}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${stat.iconBg}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className={`font-heading text-2xl sm:text-3xl font-black leading-none ${stat.valColor}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-[#103766] mt-1">{stat.label}</div>
                  <div className="text-[11px] text-slate-500">{stat.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

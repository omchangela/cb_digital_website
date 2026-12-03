'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Building2, Server, Users, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    icon: Building2,
    value: '120+',
    label: 'Business Systems Delivered',
    sub: 'ERP, CRM, SaaS & Mobile platforms',
    color: 'text-[#1375bc]',
    bg: 'bg-[#eaf4fc]',
  },
  {
    icon: Server,
    value: '99.9%',
    label: 'Production Uptime SLA',
    sub: 'Cloud-native & resilient architecture',
    color: 'text-[#19a5c7]',
    bg: 'bg-cyan-50',
  },
  {
    icon: Users,
    value: '48 Hrs',
    label: 'Rapid Team Onboarding',
    sub: 'Dedicated full-stack & mobile squads',
    color: 'text-[#f4901e]',
    bg: 'bg-[#fff6ea]',
  },
  {
    icon: Award,
    value: '100%',
    label: 'IP Ownership & NDA',
    sub: 'Full code & cloud control for clients',
    color: 'text-[#103766]',
    bg: 'bg-slate-100',
  },
];

export function GsapStats() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.stat-card', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative z-10 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="stat-card bg-white rounded-2xl border border-slate-200/90 p-5 shadow-lg shadow-slate-900/5 flex items-start gap-4 hover-lift"
            >
              <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#103766]">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">{stat.label}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{stat.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

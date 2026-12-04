'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Layers,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Users,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES } from '@/data/services';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Users,
};

const CARD_THEMES = [
  {
    border: 'border-[#1375bc]/25 hover:border-[#1375bc]',
    topBar: 'from-[#103766] to-[#1375bc]',
    iconBg: 'bg-[#1375bc] text-white',
    badge: 'bg-[#eaf4fc] text-[#1375bc]',
  },
  {
    border: 'border-[#f4901e]/25 hover:border-[#f4901e]',
    topBar: 'from-[#f4901e] to-amber-500',
    iconBg: 'bg-[#f4901e] text-white',
    badge: 'bg-[#fff6ea] text-[#ea580c]',
  },
  {
    border: 'border-[#19a5c7]/25 hover:border-[#19a5c7]',
    topBar: 'from-[#19a5c7] to-cyan-500',
    iconBg: 'bg-[#19a5c7] text-white',
    badge: 'bg-cyan-50 text-cyan-700',
  },
  {
    border: 'border-[#103766]/20 hover:border-[#103766]',
    topBar: 'from-[#103766] to-[#19a5c7]',
    iconBg: 'bg-[#103766] text-white',
    badge: 'bg-slate-100 text-[#103766]',
  },
];

export function TechnologySolutionsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.bento-service-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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

  const topServices = SERVICES.slice(0, 2);
  const bottomServices = SERVICES.slice(2, 6);

  return (
    <section
      ref={containerRef}
      className="py-20 lg:py-24 bg-gradient-to-b from-[#f4f8fd] via-[#eef6fc]/60 to-[#fff9f2] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1375bc]/10 text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-3">
              01 / Business Software Services
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#103766] leading-tight">
              Capabilities Built for Real Business Operations
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#103766] hover:bg-[#1375bc] text-white text-xs sm:text-sm font-bold transition-colors self-start md:self-auto whitespace-nowrap shadow-md"
          >
            <span>All Services</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Top 2 Flagship Cards */}
          {topServices.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Layers;
            const theme = CARD_THEMES[idx % CARD_THEMES.length];

            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className={`bento-service-card lg:col-span-6 group bg-white rounded-2xl border overflow-hidden hover-lift flex flex-col justify-between shadow-sm ${theme.border}`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topBar}`} />
                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform ${theme.iconBg}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full ${theme.badge}`}>
                          0{idx + 1}
                        </span>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 group-hover:bg-[#f4901e] group-hover:border-[#f4901e] group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl font-extrabold text-[#103766]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {service.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#eef5fc] text-[#103766]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-mono font-bold text-[#f4901e]">
                      {service.timeline}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}

          {/* Bottom 4 Cards */}
          {bottomServices.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Layers;
            const theme = CARD_THEMES[(idx + 2) % CARD_THEMES.length];

            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className={`bento-service-card lg:col-span-3 sm:col-span-6 group bg-white rounded-2xl border overflow-hidden hover-lift flex flex-col justify-between shadow-sm ${theme.border}`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topBar}`} />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform ${theme.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${theme.badge}`}>
                        0{idx + 3}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-extrabold text-[#103766] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1375bc] group-hover:text-[#f4901e] transition-colors">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

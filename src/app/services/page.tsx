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
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Calculator,
  Clock,
  ShieldCheck,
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
    topBar: 'from-[#103766] to-[#1375bc]',
    border: 'border-[#1375bc]/25 hover:border-[#1375bc]',
    iconBg: 'bg-[#1375bc] text-white',
    badge: 'bg-[#eaf4fc] text-[#1375bc]',
    btn: 'bg-[#103766] hover:bg-[#1375bc] text-white',
  },
  {
    topBar: 'from-[#f4901e] to-amber-500',
    border: 'border-[#f4901e]/25 hover:border-[#f4901e]',
    iconBg: 'bg-[#f4901e] text-white',
    badge: 'bg-[#fff6ea] text-[#ea580c]',
    btn: 'bg-[#f4901e] hover:bg-[#ea580c] text-white',
  },
  {
    topBar: 'from-[#19a5c7] to-cyan-500',
    border: 'border-[#19a5c7]/25 hover:border-[#19a5c7]',
    iconBg: 'bg-[#19a5c7] text-white',
    badge: 'bg-cyan-50 text-cyan-700',
    btn: 'bg-[#103766] hover:bg-[#19a5c7] text-white',
  },
];

export default function ServicesPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.svc-hero-anim', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.svc-card-anim', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.svc-grid-wrap',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="min-h-screen bg-[#f4f8fd]">
      {/* Dark Navy Hero */}
      <section className="relative overflow-hidden bg-[#071426] bg-gradient-to-br from-[#071426] via-[#0d274a] to-[#103766] text-white pt-16 pb-20 lg:pt-24 lg:pb-24">
        <div className="absolute inset-0 studio-grid-dark pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-[460px] h-[300px] bg-[#1375bc]/30 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-[400px] h-[260px] bg-[#f4901e]/20 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="svc-hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#19a5c7]/40 text-xs font-bold text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-[#f4901e]" />
              <span>CB DIGITAL SOLUTIONS &bull; BUSINESS SOFTWARE SERVICES</span>
            </div>

            <h1 className="svc-hero-anim font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
              Custom Software Engineering for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4901e] via-amber-300 to-[#19a5c7]">
                Modern Enterprises
              </span>
            </h1>

            <p className="svc-hero-anim text-sm sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              From tailored ERP &amp; CRM platforms to multi-tenant SaaS products, mobile apps, and AI
              workflow automation—we engineer dependable systems with 100% IP ownership.
            </p>

            <div className="svc-hero-anim flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#f4901e] to-[#ea580c] hover:brightness-110 text-white font-bold text-sm shadow-3d-orange transition-all"
              >
                <span>Schedule Discovery Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/project-estimation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-colors"
              >
                <Calculator className="w-4 h-4 text-[#19a5c7]" />
                <span>Estimate Project Cost</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Color-Coded Services Grid */}
      <section className="svc-grid-wrap py-16 sm:py-24 bg-gradient-to-b from-[#eef5fc] via-[#f7fafe] to-[#fff8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1375bc]/10 text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-2">
                6 Core Practice Areas
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
                End-to-End Business Software Capabilities
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#103766] bg-white px-4 py-2 rounded-full border border-[#1375bc]/20 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#f4901e]" />
              <span>NDA Protected &bull; 100% Client IP Ownership</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || Layers;
              const theme = CARD_THEMES[idx % CARD_THEMES.length];

              return (
                <div
                  key={service.id}
                  className={`svc-card-anim bg-white rounded-3xl border overflow-hidden shadow-md hover-lift flex flex-col justify-between group ${theme.border}`}
                >
                  <div>
                    <div className={`h-2 w-full bg-gradient-to-r ${theme.topBar}`} />
                    <div className="p-7 sm:p-9 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform ${theme.iconBg}`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className={`font-mono text-xs font-bold px-3 py-1 rounded-full ${theme.badge}`}>
                            0{idx + 1}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#103766] bg-slate-100 px-3.5 py-1.5 rounded-full">
                          <Clock className="w-3.5 h-3.5 text-[#f4901e]" />
                          {service.timeline}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#103766] group-hover:text-[#1375bc] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                          Included Deliverables
                        </span>
                        <ul className="space-y-2 text-xs font-medium text-slate-700">
                          {service.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-[#19a5c7] shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {service.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="bg-[#eef5fc] text-[#103766] text-[11px] font-semibold px-3 py-1 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-7 sm:px-9 py-5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-4">
                    <Link
                      href="/contact"
                      className="text-xs font-bold text-[#f4901e] hover:underline"
                    >
                      Request Proposal
                    </Link>

                    <Link
                      href={`/services/${service.slug}`}
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-sm ${theme.btn}`}
                    >
                      <span>Explore Architecture</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Gradient CTA */}
      <section className="py-16 bg-[#f4f8fd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0a1f3d] bg-gradient-to-r from-[#0a1f3d] via-[#1375bc] to-[#103766] text-white p-8 sm:p-12 relative overflow-hidden border border-[#19a5c7]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#f4901e]/30 blur-[90px] pointer-events-none" />
            <div className="relative space-y-2 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Interactive Scoping
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold">
                Not sure about scope, timeline, or budget?
              </h3>
              <p className="text-xs sm:text-sm text-slate-200">
                Use our interactive Project Cost &amp; Timeline Estimator to plan your software build in
                under 2 minutes.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <Link
                href="/project-estimation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f4901e] hover:bg-[#ea580c] text-white font-bold text-sm shadow-3d-orange transition-all whitespace-nowrap"
              >
                <Calculator className="w-4 h-4" />
                <span>Launch Cost Estimator</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Layers,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

const INDUSTRIES = [
  'Retail & E-Commerce',
  'Real Estate & Infra',
  'Logistics & Fleet',
  'FinTech & Billing',
  'EdTech & Portals',
  'Manufacturing ERP',
];

export function GsapHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.hero-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#f4f8fd] via-[#f9fcff] to-white pt-12 pb-16 lg:pt-20 lg:pb-20 border-b border-slate-200/70"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute -top-28 -right-28 w-[520px] h-[520px] rounded-full bg-[#1375bc]/10 blur-[110px] pointer-events-none" />
      <div className="absolute top-1/3 -left-24 w-[380px] h-[380px] rounded-full bg-[#f4901e]/10 blur-[110px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1375bc]/20 shadow-xs text-xs font-bold text-[#103766]">
              <Sparkles className="w-3.5 h-3.5 text-[#f4901e]" />
              <span>CB DIGITAL SOLUTIONS &bull; INNOVATE . GROW . SUCCEED</span>
            </div>

            <h1 className="hero-reveal font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.07] text-[#103766]">
              Business Software Engineered Around{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1375bc] via-[#19a5c7] to-[#f4901e]">
                How You Operate
              </span>
            </h1>

            <p className="hero-reveal text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              We design and build custom ERP &amp; CRM platforms, multi-tenant SaaS products, mobile
              applications, and AI workflow automation—giving your business full control, speed, and
              long-term scalability.
            </p>

            {/* CTAs */}
            <div className="hero-reveal flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#f4901e] hover:bg-[#d97706] text-white font-bold text-sm shadow-3d-orange transition-all hover:-translate-y-0.5"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#103766] font-bold text-sm transition-all"
              >
                <Layers className="w-4 h-4 text-[#1375bc]" />
                <span>Explore Services</span>
              </Link>

              <Link
                href="/project-estimation"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-bold text-[#1375bc] hover:text-[#103766] transition-colors"
              >
                <Calculator className="w-4 h-4" />
                <span>Cost Estimator</span>
              </Link>
            </div>

            {/* Key Guarantees */}
            <div className="hero-reveal flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#19a5c7]" />
                100% Custom Built
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#19a5c7]" />
                Full IP &amp; NDA Protection
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#19a5c7]" />
                Dedicated Cloud SLA
              </span>
            </div>
          </div>

          {/* Right Custom Visual Column */}
          <div className="lg:col-span-6 hero-reveal">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-2xl shadow-[#103766]/10 p-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/cb-hero-visual.jpg"
                  alt="CB Digital Solutions Enterprise Software Architecture"
                  className="w-full h-auto rounded-2xl object-cover aspect-[4/3]"
                />
              </div>

              {/* Floating KPI Badge Top Left */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -top-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-slate-200/80 animate-float-slow">
                <div className="w-9 h-9 rounded-xl bg-[#eaf4fc] text-[#1375bc] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[#103766]">Enterprise Ready</div>
                  <div className="text-[11px] text-slate-500">99.9% Uptime Architecture</div>
                </div>
              </div>

              {/* Floating KPI Badge Bottom Right */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-4 -right-3 bg-[#103766] text-white rounded-2xl px-4 py-3 shadow-xl border border-[#1375bc]/40">
                <div>
                  <div className="text-lg font-heading font-extrabold text-[#f4901e] leading-none">
                    120+
                  </div>
                  <div className="text-[11px] text-slate-200 mt-0.5">Custom Systems Live</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Industry Strip */}
        <div className="hero-reveal mt-14 pt-8 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Industries We Engineer For
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {INDUSTRIES.map((industry) => (
              <span
                key={industry}
                className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#103766]"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

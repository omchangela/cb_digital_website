'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Cpu,
  Cloud,
  Smartphone,
  ShieldCheck,
  TrendingUp,
  Calculator,
} from 'lucide-react';

export function GsapHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#07162c] via-[#0d284d] to-[#103766] text-white pt-16 pb-20 lg:pt-24 lg:pb-28"
    >
      {/* Subtle architectural grid & ambient glows */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(25, 165, 199, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(25, 165, 199, 0.18) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#1375bc]/25 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#f4901e]/15 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold text-amber-300">
              <span className="w-2 h-2 rounded-full bg-[#f4901e] animate-pulse" />
              <span>CB Digital Solutions &bull; Custom Business Software Engineering</span>
            </div>

            <h1 className="hero-stagger font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
              Custom Software Built to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4901e] via-amber-300 to-[#19a5c7]">
                Power &amp; Scale
              </span>{' '}
              Your Business
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              We partner with ambitious companies to design, engineer, and maintain tailored ERP &amp; CRM
              platforms, multi-tenant SaaS products, mobile apps, and AI workflow automation—engineered for
              long-term reliability and measurable ROI.
            </p>

            {/* Trust Points */}
            <div className="hero-stagger grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#19a5c7] flex-shrink-0" />
                <span>100% Custom Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#19a5c7] flex-shrink-0" />
                <span>Full IP &amp; NDA Protection</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#19a5c7] flex-shrink-0" />
                <span>Dedicated SLA Support</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#f4901e] hover:bg-[#d97706] text-white font-bold text-sm shadow-3d-orange transition-all hover:-translate-y-0.5"
              >
                <span>Schedule Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/project-estimation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm backdrop-blur-md transition-all"
              >
                <Calculator className="w-4 h-4 text-[#19a5c7]" />
                <span>Estimate Project Cost</span>
              </Link>
            </div>
          </div>

          {/* Right Visual — Enterprise Software Capabilities Showcase */}
          <div className="lg:col-span-5 hero-stagger">
            <div className="relative rounded-3xl bg-white/[0.06] border border-white/15 backdrop-blur-xl p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#19a5c7]">
                    Core Delivery Pillars
                  </span>
                  <h2 className="text-lg font-bold text-white mt-0.5">
                    Enterprise Software Suite
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-semibold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  99.9% SLA
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Link
                  href="/services/custom-enterprise-software"
                  className="group p-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 hover:border-[#19a5c7]/50 transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#1375bc]/30 text-[#19a5c7] flex items-center justify-center mb-3">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-white group-hover:text-[#19a5c7] transition-colors">
                    ERP &amp; CRM Systems
                  </div>
                  <p className="text-xs text-slate-300/80 mt-1">
                    Inventory, billing, approvals &amp; multi-branch operations.
                  </p>
                </Link>

                <Link
                  href="/services/saas-web-application-development"
                  className="group p-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 hover:border-[#f4901e]/50 transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#f4901e]/20 text-[#f4901e] flex items-center justify-center mb-3">
                    <Cloud className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-white group-hover:text-[#f4901e] transition-colors">
                    SaaS &amp; Cloud Apps
                  </div>
                  <p className="text-xs text-slate-300/80 mt-1">
                    Multi-tenant portals, subscriptions &amp; AWS/GCP scaling.
                  </p>
                </Link>

                <Link
                  href="/services/mobile-app-development"
                  className="group p-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 hover:border-[#19a5c7]/50 transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#19a5c7]/20 text-[#19a5c7] flex items-center justify-center mb-3">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-white group-hover:text-[#19a5c7] transition-colors">
                    Mobile Apps
                  </div>
                  <p className="text-xs text-slate-300/80 mt-1">
                    iOS, Android &amp; field-force apps with offline sync.
                  </p>
                </Link>

                <Link
                  href="/services/ai-workflow-automation"
                  className="group p-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 hover:border-[#f4901e]/50 transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#f4901e]/20 text-[#f4901e] flex items-center justify-center mb-3">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-white group-hover:text-[#f4901e] transition-colors">
                    AI &amp; Automation
                  </div>
                  <p className="text-xs text-slate-300/80 mt-1">
                    Smart assistants, WhatsApp workflows &amp; BI dashboards.
                  </p>
                </Link>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  ISO-aligned security &amp; clean codebases
                </span>
                <Link
                  href="/services"
                  className="font-bold text-[#f4901e] hover:text-amber-300 inline-flex items-center gap-1"
                >
                  All Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

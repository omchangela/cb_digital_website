'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Calculator, CheckCircle2, Sparkles } from 'lucide-react';

export function GsapHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.hero-anim', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-orb-1', {
        x: 24,
        y: -18,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-orb-2', {
        x: -20,
        y: 20,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#071426] bg-gradient-to-br from-[#071426] via-[#0d274a] to-[#103766] text-white pt-16 pb-20 lg:pt-24 lg:pb-24"
    >
      {/* Subtle Architectural Grid Overlay */}
      <div className="absolute inset-0 studio-grid-dark pointer-events-none" />
      {/* Animated Brand Color Orbs */}
      <div className="hero-orb-1 absolute -top-16 left-1/4 w-[520px] h-[340px] bg-[#1375bc]/30 blur-[130px] rounded-full pointer-events-none" />
      <div className="hero-orb-2 absolute bottom-0 right-1/5 w-[440px] h-[300px] bg-[#f4901e]/25 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-[320px] h-[320px] bg-[#19a5c7]/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow Pill */}
        <div className="hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#19a5c7]/40 backdrop-blur-md text-xs font-bold text-amber-300 mb-6 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#f4901e]" />
          <span>CB Digital Solutions &bull; Innovate . Grow . Succeed</span>
        </div>

        {/* Display Headline */}
        <h1 className="hero-anim font-heading text-4xl sm:text-6xl lg:text-[66px] font-extrabold tracking-tight leading-[1.04] text-white max-w-4xl mx-auto">
          Software Engineered to{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4901e] via-amber-300 to-[#19a5c7]">
            Run &amp; Scale
          </span>{' '}
          Your Business
        </h1>

        <p className="hero-anim text-base sm:text-lg text-slate-200/90 max-w-2xl mx-auto mt-6 leading-relaxed">
          We architect custom ERP &amp; CRM platforms, cloud-native SaaS applications, mobile apps, and
          AI workflow automation—built around your operations with 100% IP ownership.
        </p>

        {/* Action Pills */}
        <div className="hero-anim flex flex-wrap items-center justify-center gap-3.5 mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#f4901e] to-[#ea580c] hover:brightness-110 text-white font-bold text-sm shadow-3d-orange transition-all hover:-translate-y-0.5"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1375bc]/30 hover:bg-[#1375bc]/50 border border-[#19a5c7]/40 text-white font-semibold text-sm backdrop-blur-md transition-all"
          >
            <span>Explore Services</span>
          </Link>

          <Link
            href="/project-estimation"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-amber-200 font-semibold text-sm transition-colors"
          >
            <Calculator className="w-4 h-4 text-[#19a5c7]" />
            <span>Cost Estimator</span>
          </Link>
        </div>

        {/* Trust Micro-Badges */}
        <div className="hero-anim flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-8 text-xs font-semibold text-slate-200">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#19a5c7]" />
            Custom ERP &amp; CRM
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#f4901e]" />
            Full IP &amp; NDA Protection
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Dedicated SLA Support
          </span>
        </div>

        {/* Wide Showcase Frame */}
        <div className="hero-anim mt-12 max-w-5xl mx-auto">
          <div className="rounded-3xl p-2 bg-gradient-to-r from-[#1375bc]/50 via-[#19a5c7]/40 to-[#f4901e]/50 shadow-2xl">
            <div className="rounded-2xl overflow-hidden bg-[#0a1a33] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/cb-hero-visual.jpg"
                alt="CB Digital Solutions Enterprise Software Architecture"
                className="w-full h-[260px] sm:h-[380px] lg:h-[430px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071426] via-[#071426]/60 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-left">
                <span className="text-xs font-mono text-white bg-[#103766]/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#19a5c7]/40">
                  ERP &bull; CRM &bull; SaaS &bull; Mobile &bull; AI Automation
                </span>
                <span className="text-xs font-bold text-white bg-[#f4901e] px-4 py-1.5 rounded-full shadow-md">
                  99.9% Cloud Uptime SLA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

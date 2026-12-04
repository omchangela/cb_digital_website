'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ShieldCheck,
  Zap,
  Layers,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { Logo } from '@/components/common/Logo';

gsap.registerPlugin(ScrollTrigger);

const LEADERSHIP = [
  {
    name: 'Principal Solutions Architect',
    role: 'Enterprise Software & ERP Systems',
    bio: 'Architecting scalable multi-branch ERP, CRM, and billing platforms tailored for high-growth businesses.',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    accent: 'border-[#1375bc]/40',
    badge: 'bg-[#1375bc] text-white',
  },
  {
    name: 'Head of Cloud & DevOps',
    role: 'AWS, Kubernetes & Security',
    bio: 'Designing fault-tolerant cloud infrastructure, CI/CD automation, and 99.9% uptime SLA environments.',
    avatarUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    accent: 'border-[#f4901e]/40',
    badge: 'bg-[#f4901e] text-white',
  },
  {
    name: 'Director of Product Engineering',
    role: 'SaaS, Mobile & AI Automation',
    bio: 'Leading full-stack Next.js, Flutter, and AI workflow automation squads from discovery to launch.',
    avatarUrl:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    accent: 'border-[#19a5c7]/40',
    badge: 'bg-[#19a5c7] text-white',
  },
];

const VALUES = [
  {
    icon: Layers,
    num: '01',
    title: 'Tailored Business Architecture',
    desc: 'Every organization has unique workflows. We design and engineer software around your exact operations, approvals, and reporting requirements.',
    topBar: 'from-[#103766] to-[#1375bc]',
    iconBg: 'bg-[#1375bc] text-white',
    border: 'border-[#1375bc]/25',
  },
  {
    icon: Zap,
    num: '02',
    title: 'Agile, Milestone-Driven Delivery',
    desc: 'Bi-weekly sprint demos, staging previews, and transparent communication ensure your software launches on schedule with zero surprises.',
    topBar: 'from-[#f4901e] to-amber-500',
    iconBg: 'bg-[#f4901e] text-white',
    border: 'border-[#f4901e]/25',
  },
  {
    icon: ShieldCheck,
    num: '03',
    title: '100% IP Ownership & SLA Support',
    desc: 'Every project is backed by NDA protection, full intellectual property ownership, and ongoing cloud maintenance as your business scales.',
    topBar: 'from-[#19a5c7] to-cyan-500',
    iconBg: 'bg-[#19a5c7] text-white',
    border: 'border-[#19a5c7]/25',
  },
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.about-hero-anim', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.about-val-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-values-wrap',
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="about-hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#19a5c7]/40 text-xs font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5 text-[#f4901e]" />
                <span>ABOUT CB DIGITAL SOLUTIONS</span>
              </div>

              <h1 className="about-hero-anim font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
                Engineering Custom Software That{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4901e] via-amber-300 to-[#19a5c7]">
                  Drives Business Growth
                </span>
              </h1>

              <p className="about-hero-anim text-sm sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
                CB Digital Solutions is a dedicated business software engineering firm. We partner with
                enterprises and growing companies to build custom ERP &amp; CRM platforms, scalable SaaS
                applications, mobile apps, and AI-powered workflow automation.
              </p>

              <div className="about-hero-anim flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#f4901e] to-[#ea580c] hover:brightness-110 text-white font-bold text-sm shadow-3d-orange transition-all"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-colors"
                >
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 about-hero-anim">
              <div className="rounded-3xl bg-white p-7 shadow-2xl border border-[#19a5c7]/30 text-center space-y-4">
                <Logo size="lg" href="/" />
                <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-left">
                  <div className="bg-[#eef5fc] rounded-xl p-3">
                    <div className="font-heading text-xl font-black text-[#103766]">120+</div>
                    <div className="text-[11px] font-semibold text-slate-600">Systems Built</div>
                  </div>
                  <div className="bg-[#fff6ea] rounded-xl p-3">
                    <div className="font-heading text-xl font-black text-[#f4901e]">99.9%</div>
                    <div className="text-[11px] font-semibold text-slate-600">Cloud SLA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Color-Coded Core Values */}
      <section className="about-values-wrap py-16 sm:py-20 bg-gradient-to-b from-[#eef5fc] via-[#f7fafe] to-[#fff8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1375bc]/10 text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-2">
              Our Principles
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
              How We Partner With Ambitious Businesses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className={`about-val-card bg-white rounded-3xl border overflow-hidden shadow-md hover-lift ${val.border}`}
                >
                  <div className={`h-2 w-full bg-gradient-to-r ${val.topBar}`} />
                  <div className="p-7 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${val.iconBg}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-400">{val.num}</span>
                    </div>
                    <h3 className="font-heading text-xl font-extrabold text-[#103766]">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Core (Dark Navy) */}
      <section className="py-16 sm:py-20 bg-[#091c38] bg-gradient-to-b from-[#091c38] to-[#0d264a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#19a5c7] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>Leadership</span>
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
              Engineering Practice Leads
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Guiding architecture, cloud reliability, and product delivery across every client engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP.map((member) => (
              <div
                key={member.role}
                className={`rounded-3xl bg-white/[0.05] border p-7 text-center space-y-4 hover-lift backdrop-blur-sm ${member.accent}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.avatarUrl}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-white/30 shadow-lg"
                />
                <div>
                  <div className="font-heading font-bold text-lg text-white">{member.name}</div>
                  <span className={`inline-block mt-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${member.badge}`}>
                    {member.role}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#f4f8fd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0a1f3d] bg-gradient-to-r from-[#0a1f3d] via-[#1375bc] to-[#103766] p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-[#19a5c7]/30 shadow-2xl">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Innovate . Grow . Succeed</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
                Let&apos;s Discuss Your Business Software Roadmap
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f4901e] hover:bg-[#ea580c] text-white font-bold text-sm shadow-3d-orange transition-all whitespace-nowrap"
            >
              <span>Book Free Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

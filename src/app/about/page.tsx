import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Zap,
  Layers,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Logo } from '@/components/common/Logo';

export const metadata: Metadata = {
  title: 'About Us — Business Software Engineering | CB Digital Solutions',
  description:
    'Learn about CB Digital Solutions, our engineering philosophy, leadership, and mission to deliver custom business software, ERP/CRM platforms, and cloud systems.',
};

export default function AboutPage() {
  const leadership = [
    {
      name: 'Principal Solutions Architect',
      role: 'Enterprise Software & ERP Systems',
      bio: 'Architecting scalable multi-branch ERP, CRM, and billing platforms tailored for high-growth businesses.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    },
    {
      name: 'Head of Cloud & DevOps',
      role: 'AWS, Kubernetes & Security',
      bio: 'Designing fault-tolerant cloud infrastructure, CI/CD automation, and 99.9% uptime SLA environments.',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    },
    {
      name: 'Director of Product Engineering',
      role: 'SaaS, Mobile & AI Automation',
      bio: 'Leading full-stack Next.js, Flutter, and AI workflow automation squads from discovery to launch.',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    },
  ];

  return (
    <div className="bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen py-12 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        {/* Hero */}
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/90 shadow-sm space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#eaf4fc] border border-[#1375bc]/20 text-[#1375bc] text-xs font-bold px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#f4901e]" />
            <span>ABOUT CB DIGITAL SOLUTIONS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#103766] tracking-tight font-heading leading-tight max-w-4xl">
            Engineering Custom Software That{' '}
            <span className="text-[#1375bc]">Drives Business Growth.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            <strong>CB Digital Solutions</strong> is a dedicated business software engineering firm. We partner
            with enterprises and growing companies to build custom ERP &amp; CRM platforms, scalable SaaS
            applications, mobile apps, and AI-powered workflow automation—with complete IP ownership and
            long-term SLA support.
          </p>

          <div className="pt-2">
            <Logo size="lg" href="/" />
          </div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm hover-lift space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#eaf4fc] text-[#1375bc] flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#103766] font-heading">
              Tailored Business Architecture
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every organization has unique workflows. We design and engineer software around your exact
              operations, approvals, and reporting requirements.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm hover-lift space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#fff6ea] text-[#f4901e] flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#103766] font-heading">
              Agile, Milestone-Driven Delivery
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Bi-weekly sprint demos, staging previews, and transparent communication ensure your software
              launches on schedule with zero surprises.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm hover-lift space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-[#19a5c7] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#103766] font-heading">
              100% IP Ownership &amp; SLA Support
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every project is backed by NDA protection, full intellectual property ownership, and ongoing
              cloud maintenance as your business scales.
            </p>
          </div>
        </div>

        {/* Leadership */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#103766] tracking-tight font-heading">
              Engineering Leadership
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Meet the practice leads guiding architecture, cloud reliability, and product delivery at CB
              Digital Solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member) => (
              <div
                key={member.role}
                className="bg-slate-50 rounded-2xl p-7 border border-slate-200 text-center space-y-3 hover-lift"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.avatarUrl}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-[#1375bc]/30"
                />
                <div className="font-heading font-bold text-lg text-[#103766]">{member.name}</div>
                <div className="text-xs font-bold text-[#f4901e] uppercase tracking-wider">
                  {member.role}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-[#091e3a] via-[#103766] to-[#1375bc] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>Ready to Innovate, Grow &amp; Succeed?</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
              Let&apos;s Discuss Your Business Software Roadmap
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f4901e] hover:bg-[#d97706] text-white font-bold text-sm transition-all whitespace-nowrap"
          >
            <span>Book Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

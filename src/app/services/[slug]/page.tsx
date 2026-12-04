import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight,
  CheckCircle2,
  Zap,
  Headphones,
  ArrowUpRight,
  Calculator,
  MessageSquare,
} from 'lucide-react';
import { SERVICES } from '@/data/services';

interface Props {
  params: Promise<{ slug: string }>;
}

function findService(slug: string) {
  return SERVICES.find((s) => s.slug === slug || s.aliases?.includes(slug));
}

export async function generateStaticParams() {
  const allSlugs: { slug: string }[] = [];
  SERVICES.forEach((s) => {
    allSlugs.push({ slug: s.slug });
    if (s.aliases) {
      s.aliases.forEach((alias) => {
        allSlugs.push({ slug: alias });
      });
    }
  });
  return allSlugs;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);

  if (!service) {
    return { title: 'Service Not Found | CB Digital Solutions' };
  }

  return {
    title: `${service.title} — Business Software Services | CB Digital Solutions`,
    description: service.shortDescription,
    keywords: [service.title, ...service.techStack, 'business software services', 'CB Digital Solutions'],
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f4f8fd]">
      {/* Dark Navy Hero */}
      <section className="relative overflow-hidden bg-[#071426] bg-gradient-to-br from-[#071426] via-[#0d274a] to-[#103766] text-white pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="absolute inset-0 studio-grid-dark pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-[440px] h-[280px] bg-[#1375bc]/30 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-[380px] h-[240px] bg-[#f4901e]/20 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="flex items-center gap-2 text-xs text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-amber-300 font-semibold truncate">{service.title}</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-white/10 border border-[#19a5c7]/40 text-[#19a5c7] text-xs font-bold px-3.5 py-1.5 rounded-full">
            <Zap className="w-3.5 h-3.5 text-[#f4901e]" />
            <span>Estimated Delivery: {service.timeline}</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight">
            {service.title}
          </h1>

          <p className="text-sm sm:text-lg text-slate-200/90 max-w-3xl leading-relaxed">
            {service.tagline}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {service.techStack.map((tech) => (
              <span
                key={tech}
                className="bg-white/10 border border-white/15 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#eef5fc] via-[#f7fafe] to-[#fff8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7 space-y-8">
              {/* Overview */}
              <div className="bg-white rounded-3xl border border-[#1375bc]/20 shadow-md overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#103766] to-[#1375bc]" />
                <div className="p-7 sm:p-8 space-y-3">
                  <h2 className="font-heading text-xl font-extrabold text-[#103766]">
                    Architecture &amp; Scope Overview
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.fullDescription}</p>
                </div>
              </div>

              {/* 4-Step Process */}
              <div className="bg-white rounded-3xl border border-[#19a5c7]/25 shadow-md overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#19a5c7] to-[#1375bc]" />
                <div className="p-7 sm:p-8 space-y-6">
                  <h2 className="font-heading text-xl font-extrabold text-[#103766]">
                    Engineering &amp; Delivery Process
                  </h2>
                  <div className="space-y-4">
                    {service.processSteps.map((step) => (
                      <div
                        key={step.step}
                        className="flex items-start gap-4 p-4 rounded-2xl bg-[#f7fafe] border border-slate-200/80"
                      >
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1375bc] to-[#103766] text-white font-heading font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-xs">
                          0{step.step}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#103766]">{step.title}</h3>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Business Benefits */}
              <div className="bg-white rounded-3xl border border-[#f4901e]/25 shadow-md overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#f4901e] to-amber-500" />
                <div className="p-7 sm:p-8 space-y-5">
                  <h2 className="font-heading text-xl font-extrabold text-[#103766]">
                    Key Business Benefits
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.benefits.map((b, idx) => (
                      <div
                        key={idx}
                        className="bg-[#fff8f0] p-4 rounded-2xl border border-[#f4901e]/20 space-y-1.5"
                      >
                        <h3 className="text-xs sm:text-sm font-bold text-[#103766] flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#f4901e] shrink-0" />
                          {b.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Dark Navy Deliverables Card */}
            <div className="lg:col-span-5 sticky top-24">
              <div className="bg-[#071426] bg-gradient-to-b from-[#0a1f3d] to-[#071426] text-white rounded-3xl p-7 sm:p-8 border border-[#19a5c7]/30 shadow-2xl space-y-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#19a5c7]">
                    Deliverables Checklist
                  </span>
                  <h3 className="font-heading text-xl font-extrabold text-white mt-1">
                    Included in This Engagement
                  </h3>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
                  {service.deliverables.map((del, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 bg-white/[0.05] border border-white/10 rounded-xl p-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#f4901e] flex-shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <Link
                    href="/contact"
                    className="w-full bg-gradient-to-r from-[#f4901e] to-[#ea580c] hover:brightness-110 text-white font-bold text-xs sm:text-sm py-3.5 rounded-full shadow-3d-orange transition-all flex items-center justify-center gap-2"
                  >
                    <Headphones className="w-4 h-4" />
                    <span>Request Scoping &amp; Quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/project-estimation"
                    className="w-full bg-white text-[#103766] hover:bg-amber-50 font-bold text-xs sm:text-sm py-3 rounded-full transition-colors flex items-center justify-center gap-2"
                  >
                    <Calculator className="w-4 h-4 text-[#1375bc]" />
                    <span>Estimate Cost Online</span>
                  </Link>

                  <a
                    href="https://wa.me/918121923831?text=Hello%20CB%20Digital%20Solutions,%20I%20am%20interested%20in%20your%20business%20software%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs py-3 rounded-full transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

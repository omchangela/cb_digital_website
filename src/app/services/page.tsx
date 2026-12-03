'use client';

import React from 'react';
import Link from 'next/link';
import {
  Layers,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Users,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Calculator,
} from 'lucide-react';
import { SERVICES } from '@/data/services';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Users,
};

export default function ServicesPage() {
  return (
    <div className="bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen py-12 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#eaf4fc] border border-[#1375bc]/20 text-[#1375bc] text-xs font-bold px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#f4901e]" />
            <span>BUSINESS SOFTWARE SERVICES</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#103766] tracking-tight font-heading leading-tight">
            Custom Software Engineering for{' '}
            <span className="text-[#1375bc]">Modern Enterprises</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            From custom ERP &amp; CRM platforms to multi-tenant SaaS products, mobile apps, and AI
            workflow automation, CB Digital Solutions builds reliable software tailored to your business.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Layers;
            const isOrange = idx % 2 === 1;

            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-sm hover:shadow-xl hover:border-[#1375bc]/40 transition-all duration-300 flex flex-col justify-between hover-lift group"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                        isOrange
                          ? 'bg-[#fff6ea] text-[#f4901e]'
                          : 'bg-[#eaf4fc] text-[#1375bc]'
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-bold text-[#103766] bg-slate-100 px-3.5 py-1.5 rounded-full">
                      {service.timeline}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#103766] group-hover:text-[#1375bc] transition-colors font-heading">
                      {service.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
                      Key Deliverables:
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
                        className="bg-slate-50 text-slate-700 text-[11px] font-semibold px-3 py-1 rounded-lg border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                  <Link
                    href="/contact"
                    className="text-xs font-bold text-[#f4901e] hover:underline"
                  >
                    Request Proposal
                  </Link>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#103766] hover:bg-[#1375bc] text-white text-xs font-bold transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Estimator Banner */}
        <div className="rounded-3xl bg-[#091e3a] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-heading text-2xl font-extrabold">
              Not sure about scope or budget?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Use our interactive Project Cost &amp; Timeline Estimator to plan your software build in
              under 2 minutes.
            </p>
          </div>
          <Link
            href="/project-estimation"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f4901e] hover:bg-[#d97706] text-white font-bold text-sm transition-all whitespace-nowrap"
          >
            <Calculator className="w-4 h-4" />
            <span>Launch Cost Estimator</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

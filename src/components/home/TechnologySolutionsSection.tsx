'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Layers,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Users,
  ArrowRight,
  CheckCircle2,
  Clock,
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

export function TechnologySolutionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex] || SERVICES[0];
  const ActiveIcon = ICON_MAP[activeService.icon] || Layers;

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#eaf4fc] text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-3">
              Our Capabilities
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
              Interactive Software Services Explorer
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Select a capability below to inspect deliverables, technology stack, and typical delivery
              timelines.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-[#103766] text-[#103766] hover:text-white text-sm font-bold transition-colors self-start md:self-auto"
          >
            <span>All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Split Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Numbered Service Selector */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || Layers;
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                    isSelected
                      ? 'bg-[#103766] border-[#103766] text-white shadow-lg shadow-[#103766]/15'
                      : 'bg-slate-50/70 border-slate-200 text-[#0b1f3a] hover:bg-[#eaf4fc]/50 hover:border-[#1375bc]/40'
                  }`}
                >
                  <span
                    className={`font-heading font-extrabold text-xs px-2.5 py-1 rounded-lg ${
                      isSelected ? 'bg-[#f4901e] text-white' : 'bg-white text-slate-500 border border-slate-200'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-bold text-sm sm:text-base truncate">
                      {service.title}
                    </div>
                    <div
                      className={`text-[11px] truncate mt-0.5 ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {service.timeline}
                    </div>
                  </div>
                  <Icon
                    className={`w-5 h-5 flex-shrink-0 ${
                      isSelected ? 'text-[#19a5c7]' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Service Spotlight Panel */}
          <div className="lg:col-span-7 bg-[#091e3a] text-white rounded-3xl p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden border border-slate-800 shadow-2xl">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#1375bc]/20 blur-[90px] pointer-events-none" />

            <div className="relative space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#1375bc]/30 border border-[#19a5c7]/40 text-[#19a5c7] flex items-center justify-center">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Service Spotlight
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-slate-200">
                  <Clock className="w-3.5 h-3.5 text-[#f4901e]" />
                  {activeService.timeline}
                </span>
              </div>

              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                  {activeService.title}
                </h3>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  {activeService.fullDescription}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#19a5c7] mb-3">
                  Included Deliverables
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 bg-white/[0.05] border border-white/10 rounded-xl p-3 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#f4901e] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {activeService.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f4901e] hover:bg-[#d97706] text-white text-xs sm:text-sm font-bold transition-all whitespace-nowrap"
              >
                <span>Explore Architecture</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { CASE_STUDIES } from '@/data/case-studies';

export function OurWorkSection() {
  const [featured, ...others] = CASE_STUDIES;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#fff6ea] text-[#f4901e] text-xs font-bold uppercase tracking-wider mb-3">
              Case Studies
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
              Real Software Systems. Measurable Business Impact.
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-[#103766] text-[#103766] hover:text-white text-sm font-bold transition-colors self-start md:self-auto"
          >
            <span>All Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured Flagship Case Study (Horizontal Split) */}
        {featured && (
          <Link
            href={`/projects/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl border border-slate-200 bg-slate-50/70 overflow-hidden hover:border-[#1375bc]/50 hover-lift mb-8"
          >
            <div className="lg:col-span-6 relative min-h-[260px] bg-slate-100 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.thumbnailUrl}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#1375bc] mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#eaf4fc]">{featured.category}</span>
                  <span className="text-slate-400">&bull;</span>
                  <span className="text-slate-600">{featured.clientIndustry}</span>
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#103766] group-hover:text-[#1375bc] transition-colors">
                  {featured.title}
                </h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">{featured.solution}</p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/80">
                {featured.metrics.map((metric) => (
                  <div key={metric.label} className="bg-white rounded-xl p-3 border border-slate-200/70">
                    <div className="font-heading font-extrabold text-base sm:text-lg text-[#1375bc] flex items-center gap-1">
                      <span>{metric.value}</span>
                      <TrendingUp className="w-3.5 h-3.5 text-[#f4901e]" />
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Link>
        )}

        {/* Secondary 3-Column Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {others.map((study) => (
            <Link
              key={study.id}
              href={`/projects/${study.slug}`}
              className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:border-[#1375bc]/50 hover-lift flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={study.thumbnailUrl}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#103766] text-[11px] font-bold shadow-xs">
                  {study.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-[#f4901e] mb-1">
                    {study.clientIndustry}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#103766] group-hover:text-[#1375bc] transition-colors">
                    {study.title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-slate-100">
                  {study.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label} className="bg-slate-50 rounded-xl p-2.5">
                      <div className="font-heading font-extrabold text-sm text-[#1375bc]">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-slate-500 line-clamp-1">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

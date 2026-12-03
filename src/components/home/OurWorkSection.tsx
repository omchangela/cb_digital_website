'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { CASE_STUDIES } from '@/data/case-studies';

export function OurWorkSection() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#fff6ea] text-[#f4901e] text-xs font-bold uppercase tracking-wider mb-3">
              Proven Impact
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
              Business Software Case Studies
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              See how we help enterprises modernize operations, automate workflows, and achieve measurable
              business outcomes.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 hover:border-[#1375bc] text-[#103766] text-sm font-bold transition-all self-start md:self-auto"
          >
            <span>View All Case Studies</span>
            <ArrowRight className="w-4 h-4 text-[#f4901e]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.id}
              href={`/projects/${study.slug}`}
              className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:border-[#1375bc]/50 hover-lift flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={study.thumbnailUrl}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091e3a]/80 via-[#091e3a]/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/90 text-[#103766] text-[11px] font-bold">
                    {study.category}
                  </span>
                  <span className="text-xs font-semibold text-white/90">{study.clientIndustry}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#103766] group-hover:text-[#1375bc] transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2">
                    {study.solution}
                  </p>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-slate-100">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="bg-slate-50 rounded-xl p-2.5">
                      <div className="font-heading font-extrabold text-sm sm:text-base text-[#1375bc] flex items-center gap-1">
                        <span>{metric.value}</span>
                        <TrendingUp className="w-3 h-3 text-[#f4901e]" />
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">
                        {metric.label}
                      </div>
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

import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, TrendingUp, Sparkles, Calculator } from 'lucide-react';
import { CASE_STUDIES } from '@/data/case-studies';

export const metadata: Metadata = {
  title: 'Client Case Studies & Business Software Portfolio | CB Digital Solutions',
  description:
    'Explore real-world case studies showcasing how CB Digital Solutions engineered custom CRM suites, payment engines, AI assistants, and mobile applications.',
};

const CARD_ACCENTS = [
  'from-[#103766] to-[#1375bc]',
  'from-[#f4901e] to-amber-500',
  'from-[#19a5c7] to-cyan-500',
  'from-[#1375bc] to-[#19a5c7]',
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#f4f8fd]">
      {/* Dark Navy Hero */}
      <section className="relative overflow-hidden bg-[#071426] bg-gradient-to-br from-[#071426] via-[#0d274a] to-[#103766] text-white pt-16 pb-20 lg:pt-24 lg:pb-24">
        <div className="absolute inset-0 studio-grid-dark pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-[460px] h-[300px] bg-[#1375bc]/30 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-[400px] h-[260px] bg-[#f4901e]/20 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#19a5c7]/40 text-xs font-bold text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-[#f4901e]" />
              <span>CB DIGITAL SOLUTIONS &bull; PROVEN IMPACT</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
              Enterprise Software{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4901e] via-amber-300 to-[#19a5c7]">
                Case Studies
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              Real enterprise case studies breaking down the technical challenges, architecture
              choices, and measurable business ROI delivered by CB Digital Solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#eef5fc] via-[#f7fafe] to-[#fff8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {CASE_STUDIES.map((study, idx) => (
              <Link
                key={study.id}
                href={`/projects/${study.slug}`}
                className="group bg-white rounded-3xl border border-[#1375bc]/20 hover:border-[#f4901e] overflow-hidden shadow-md hover-lift flex flex-col"
              >
                <div className={`h-2 w-full bg-gradient-to-r ${CARD_ACCENTS[idx % CARD_ACCENTS.length]}`} />

                <div className="relative h-56 overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={study.thumbnailUrl}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#103766]/90 backdrop-blur-md border border-[#19a5c7]/40 text-[11px] font-bold text-[#19a5c7]">
                      {study.category}
                    </span>
                    <span className="text-xs font-semibold text-white/95">{study.clientIndustry}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-xs font-bold text-[#f4901e] mb-1.5">
                      {study.clientName}
                    </div>
                    <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#103766] group-hover:text-[#1375bc] transition-colors">
                      {study.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                      {study.solution}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-100">
                    {study.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-[#eef5fc] rounded-xl p-2.5 border border-[#1375bc]/15"
                      >
                        <div className="font-heading font-extrabold text-sm sm:text-base text-[#103766] flex items-center gap-1">
                          <span>{metric.value}</span>
                          <TrendingUp className="w-3 h-3 text-[#f4901e]" />
                        </div>
                        <div className="text-[10px] text-slate-600 line-clamp-1 mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs font-bold text-[#1375bc] group-hover:text-[#f4901e] transition-colors">
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="rounded-3xl bg-[#0a1f3d] bg-gradient-to-r from-[#0a1f3d] via-[#1375bc] to-[#103766] text-white p-8 sm:p-12 relative overflow-hidden border border-[#19a5c7]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Build Your Success Story
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold">
                Ready to Modernize Your Business Software?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f4901e] hover:bg-[#ea580c] text-white font-bold text-sm shadow-3d-orange transition-all"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/project-estimation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#103766] font-bold text-sm transition-colors"
              >
                <Calculator className="w-4 h-4 text-[#1375bc]" />
                <span>Cost Estimator</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

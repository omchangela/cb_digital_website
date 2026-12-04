'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { CASE_STUDIES } from '@/data/case-studies';

gsap.registerPlugin(ScrollTrigger);

export function OurWorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.case-anim-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="py-20 lg:py-24 bg-[#071121] bg-gradient-to-b from-[#071121] to-[#0b1c36] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#f4901e]/20 border border-[#f4901e]/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              03 / Selected Work
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white">
              Proven Enterprise Case Studies
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#f4901e] to-[#ea580c] text-white text-xs sm:text-sm font-bold transition-all self-start md:self-auto whitespace-nowrap shadow-lg"
          >
            <span>All Case Studies</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.id}
              href={`/projects/${study.slug}`}
              className="case-anim-card group rounded-2xl bg-[#0e2240] border border-[#1375bc]/30 hover:border-[#f4901e] overflow-hidden transition-all flex flex-col shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={study.thumbnailUrl}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e2240] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#103766]/90 backdrop-blur-md border border-[#19a5c7]/40 text-[11px] font-bold text-[#19a5c7]">
                  {study.category}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="text-xs font-bold text-[#f4901e] mb-1.5">
                    {study.clientName} &bull; {study.clientIndustry}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#19a5c7] transition-colors">
                    {study.title}
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-white/10">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-white/[0.06] border border-white/10 rounded-xl p-2.5"
                    >
                      <div className="font-heading font-extrabold text-sm sm:text-base text-white flex items-center gap-1">
                        <span>{metric.value}</span>
                        <TrendingUp className="w-3 h-3 text-[#f4901e]" />
                      </div>
                      <div className="text-[10px] text-slate-300 line-clamp-1 mt-0.5">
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

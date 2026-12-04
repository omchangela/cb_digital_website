'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Calculator } from 'lucide-react';

export function CtaBanner() {
  return (
    <section className="py-16 bg-[#f4f8fd]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0a1f3d] bg-gradient-to-r from-[#0a1f3d] via-[#1375bc] to-[#103766] text-white px-6 py-12 sm:px-12 sm:py-16 relative overflow-hidden border border-[#19a5c7]/30 shadow-2xl">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#f4901e]/35 blur-[110px] pointer-events-none" />
          <div className="absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-[#19a5c7]/25 blur-[110px] pointer-events-none" />

          <div className="relative max-w-3xl mx-auto text-center space-y-5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
              Start Your Build
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Ready to Build Custom Business Software?
            </h2>
            <p className="text-slate-100/90 text-sm sm:text-base max-w-xl mx-auto">
              Share your operational goals with our architects and receive a clear technical roadmap,
              timeline, and estimate within 24 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f4901e] hover:bg-[#ea580c] text-white font-bold text-sm shadow-3d-orange transition-all hover:-translate-y-0.5"
              >
                <span>Schedule Discovery Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/project-estimation"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#103766] hover:bg-amber-50 font-bold text-sm transition-colors shadow-md"
              >
                <Calculator className="w-4 h-4 text-[#1375bc]" />
                <span>Estimate Cost</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator } from 'lucide-react';

export function CtaBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#091e3a] via-[#103766] to-[#1375bc] px-6 py-12 sm:px-12 sm:py-16 text-white shadow-2xl">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#f4901e]/25 blur-[90px] pointer-events-none" />
          <div className="relative max-w-3xl mx-auto text-center space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold uppercase tracking-wider">
              Let&apos;s Build Together
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Ready to Build Your Custom Business Software?
            </h2>
            <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Discuss your goals with our solution architects. Get a clear technical roadmap, timeline,
              and transparent budget estimate within 24 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f4901e] hover:bg-[#d97706] text-white font-bold text-sm shadow-3d-orange transition-all"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/project-estimation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all"
              >
                <Calculator className="w-4 h-4 text-[#19a5c7]" />
                <span>Use Cost Estimator</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

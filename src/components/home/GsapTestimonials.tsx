'use client';

import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Plus, Minus, Star } from 'lucide-react';
import { TESTIMONIALS, FAQS } from '@/data/testimonials';

gsap.registerPlugin(ScrollTrigger);

export function GsapTestimonials() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id || '');
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.test-anim-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="py-20 bg-gradient-to-b from-[#eef5fc] via-[#f5f9fe] to-[#fff8f0] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Client Testimonials */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#fff6ea] text-[#f4901e] text-xs font-bold uppercase tracking-wider mb-2">
                06 / Client Outcomes
              </span>
              <h2 className="font-heading text-3xl font-extrabold text-[#103766]">
                Trusted by Operations &amp; Product Leaders
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TESTIMONIALS.map((item, idx) => (
                <div
                  key={item.id}
                  className={`test-anim-card bg-white rounded-2xl border p-6 flex flex-col justify-between space-y-4 shadow-sm hover-lift ${
                    idx % 2 === 0 ? 'border-[#1375bc]/25' : 'border-[#f4901e]/25'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-0.5 text-[#f4901e]">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      &ldquo;{item.content}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.avatarUrl}
                      alt={item.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#1375bc]/30"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#103766] truncate">{item.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {item.role}, {item.company}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive FAQ */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#eaf4fc] text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-2">
                Questions
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#103766]">
                Common Questions
              </h3>
            </div>

            <div className="divide-y divide-slate-200 bg-white rounded-2xl border border-[#1375bc]/20 overflow-hidden shadow-sm">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className={`w-full px-5 py-4 text-left flex items-center justify-between gap-4 transition-colors ${
                        isOpen ? 'bg-[#eaf4fc]/60' : 'hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-heading font-bold text-sm text-[#103766]">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#f4901e] shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#1375bc] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed bg-[#eaf4fc]/25">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

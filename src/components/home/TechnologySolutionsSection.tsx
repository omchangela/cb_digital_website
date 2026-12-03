'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Layers,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Users,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SERVICES } from '@/data/services';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Users,
};

export function TechnologySolutionsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.service-bento-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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
    <section ref={containerRef} className="py-20 lg:py-24 bg-white bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eaf4fc] text-[#1375bc] text-xs font-bold uppercase tracking-wider mb-3">
              Business Software Services
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#103766]">
              End-to-End Software Engineering for Modern Enterprises
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              From custom ERP &amp; CRM platforms to cloud-native SaaS and AI workflow automation, we build
              dependable software tailored to how your business actually operates.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#103766] hover:bg-[#1375bc] text-white text-sm font-bold transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6-Card Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Layers;
            const isAccentOrange = idx % 2 === 1;

            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="service-bento-card group bg-white rounded-2xl border border-slate-200 p-6 hover:border-[#1375bc]/50 hover-lift flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isAccentOrange
                          ? 'bg-[#fff6ea] text-[#f4901e]'
                          : 'bg-[#eaf4fc] text-[#1375bc]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {service.timeline}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#103766] group-hover:text-[#1375bc] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-[#19a5c7] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {service.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#f4901e] group-hover:translate-x-1 transition-transform whitespace-nowrap">
                    Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

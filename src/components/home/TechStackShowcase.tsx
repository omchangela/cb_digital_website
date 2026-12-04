'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const STACK_GROUPS = [
  {
    group: 'Frontend & Web',
    cardBg: 'bg-gradient-to-br from-[#eaf4fc] to-white border-[#1375bc]/25',
    titleColor: 'text-[#1375bc]',
    pillHover: 'hover:bg-[#1375bc] hover:text-white hover:border-[#1375bc]',
    techs: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS'],
  },
  {
    group: 'Backend & APIs',
    cardBg: 'bg-gradient-to-br from-[#fff6ea] to-white border-[#f4901e]/25',
    titleColor: 'text-[#ea580c]',
    pillHover: 'hover:bg-[#f4901e] hover:text-white hover:border-[#f4901e]',
    techs: ['Node.js', 'Python / FastAPI', 'PostgreSQL', 'Redis'],
  },
  {
    group: 'Mobile & Cross-Platform',
    cardBg: 'bg-gradient-to-br from-cyan-50 to-white border-[#19a5c7]/30',
    titleColor: 'text-[#0e7490]',
    pillHover: 'hover:bg-[#19a5c7] hover:text-white hover:border-[#19a5c7]',
    techs: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
  },
  {
    group: 'AI & Cloud DevOps',
    cardBg: 'bg-gradient-to-br from-slate-100 to-white border-[#103766]/20',
    titleColor: 'text-[#103766]',
    pillHover: 'hover:bg-[#103766] hover:text-white hover:border-[#103766]',
    techs: ['OpenAI / Claude', 'pgvector', 'AWS / GCP', 'Docker'],
  },
];

export function TechStackShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.stack-anim-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-16 bg-[#f7fafe] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#fff6ea] text-[#f4901e] text-xs font-bold uppercase tracking-wider mb-2">
              05 / Technology Ecosystem
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#103766]">
              Modern, Battle-Tested Engineering Stack
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            We build on widely supported, high-performance frameworks that your team can scale for years.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STACK_GROUPS.map((item) => (
            <div
              key={item.group}
              className={`stack-anim-card rounded-2xl border p-5 space-y-3 shadow-xs hover-lift ${item.cardBg}`}
            >
              <div className={`text-xs font-mono font-bold uppercase tracking-wider ${item.titleColor}`}>
                {item.group}
              </div>
              <div className="flex flex-wrap gap-2">
                {item.techs.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#103766] transition-colors cursor-default ${item.pillHover}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

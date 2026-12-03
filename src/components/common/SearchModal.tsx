'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, Layers, Briefcase, ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { CASE_STUDIES } from '@/data/case-studies';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const filteredServices = SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      s.shortDescription.toLowerCase().includes(q) ||
      s.deliverables.some((d) => d.toLowerCase().includes(q))
  );

  const filteredProjects = CASE_STUDIES.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.clientName.toLowerCase().includes(q) ||
      c.clientIndustry.toLowerCase().includes(q)
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 bg-[#091e3a]/70 backdrop-blur-sm flex items-start justify-center">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center px-4 border-b border-slate-200">
          <Search className="w-5 h-5 text-[#1375bc] mr-3" />
          <input
            type="text"
            placeholder="Search business software services, industries, or case studies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full py-4 text-sm text-[#0b1f3a] placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 block mb-2">
              Business Software Services ({filteredServices.length})
            </span>
            <div className="space-y-1">
              {filteredServices.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eaf4fc]/60 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#eaf4fc] text-[#1375bc] flex items-center justify-center flex-shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#103766] group-hover:text-[#1375bc] truncate">
                        {service.title}
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">{service.shortDescription}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#f4901e] flex-shrink-0" />
                </Link>
              ))}
              {filteredServices.length === 0 && (
                <p className="text-xs text-slate-400 px-2 py-2">No matching services found.</p>
              )}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 block mb-2">
              Case Studies ({filteredProjects.length})
            </span>
            <div className="space-y-1">
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#fff6ea]/70 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#fff6ea] text-[#f4901e] flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#103766] group-hover:text-[#f4901e] truncate">
                        {project.title}
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">
                        {project.clientName} &bull; {project.clientIndustry}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#f4901e] flex-shrink-0" />
                </Link>
              ))}
              {filteredProjects.length === 0 && (
                <p className="text-xs text-slate-400 px-2 py-2">No matching case studies found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

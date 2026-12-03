'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Layers,
  Calculator,
  Users,
  Briefcase,
  Building2,
  Sparkles,
} from 'lucide-react';
import { Logo } from './Logo';
import { SERVICES } from '@/data/services';

interface NavbarProps {
  onOpenSearch?: () => void;
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#091e3a] via-[#103766] to-[#1375bc] text-white text-xs font-medium py-2 px-4 text-center relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            End-to-End Business Software Services
          </span>
          <span className="hidden sm:inline text-white/35">|</span>
          <span className="text-slate-200 hidden sm:inline">
            Custom ERP, CRM, SaaS Platforms, Mobile Apps &amp; AI Automation
          </span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-bold text-[#f4901e] hover:text-amber-300 transition-colors ml-1 underline decoration-[#f4901e]/60 underline-offset-2"
          >
            Book Free Consultation <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 bg-white/95 backdrop-blur-md ${
          isScrolled
            ? 'border-b border-slate-200/90 shadow-sm py-2.5'
            : 'border-b border-slate-100 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Logo size="md" href="/" />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
              >
                <Link
                  href="/services"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                    isActive('/services')
                      ? 'text-[#1375bc] bg-[#eaf4fc]'
                      : 'text-slate-700 hover:text-[#103766] hover:bg-slate-50'
                  }`}
                >
                  <Layers className="w-4 h-4 text-[#1375bc]" />
                  <span>Software Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </Link>

                {servicesDropdownOpen && (
                  <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
                    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-5 grid grid-cols-2 gap-2.5">
                      {SERVICES.slice(0, 6).map((service) => (
                        <Link
                          key={service.id}
                          href={`/services/${service.slug}`}
                          className="group p-3 rounded-xl hover:bg-[#eaf4fc]/60 border border-transparent hover:border-[#1375bc]/20 transition-all"
                        >
                          <div className="text-xs font-bold text-[#103766] group-hover:text-[#1375bc] flex items-center justify-between">
                            <span>{service.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                            {service.shortDescription}
                          </p>
                        </Link>
                      ))}
                      <div className="col-span-2 pt-2 mt-1 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] text-slate-500">
                          Need a tailored architecture for your business?
                        </span>
                        <Link
                          href="/services"
                          className="text-xs font-bold text-[#1375bc] hover:text-[#103766] inline-flex items-center gap-1"
                        >
                          View All Services <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/projects"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                  isActive('/projects')
                    ? 'text-[#1375bc] bg-[#eaf4fc]'
                    : 'text-slate-700 hover:text-[#103766] hover:bg-slate-50'
                }`}
              >
                <Briefcase className="w-4 h-4 text-[#19a5c7]" />
                <span>Case Studies</span>
              </Link>

              <Link
                href="/hire-developers"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                  isActive('/hire-developers')
                    ? 'text-[#1375bc] bg-[#eaf4fc]'
                    : 'text-slate-700 hover:text-[#103766] hover:bg-slate-50'
                }`}
              >
                <Users className="w-4 h-4 text-[#f4901e]" />
                <span>Dedicated Teams</span>
              </Link>

              <Link
                href="/project-estimation"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                  isActive('/project-estimation')
                    ? 'text-[#1375bc] bg-[#eaf4fc]'
                    : 'text-slate-700 hover:text-[#103766] hover:bg-slate-50'
                }`}
              >
                <Calculator className="w-4 h-4 text-[#1375bc]" />
                <span>Cost Estimator</span>
              </Link>

              <Link
                href="/about"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                  isActive('/about')
                    ? 'text-[#1375bc] bg-[#eaf4fc]'
                    : 'text-slate-700 hover:text-[#103766] hover:bg-slate-50'
                }`}
              >
                <Building2 className="w-4 h-4 text-slate-500" />
                <span>About Us</span>
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2.5">
              {onOpenSearch && (
                <button
                  type="button"
                  onClick={onOpenSearch}
                  aria-label="Search services and case studies"
                  className="p-2.5 rounded-xl text-slate-600 hover:text-[#103766] hover:bg-slate-100 transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}

              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f4901e] hover:bg-[#d97706] text-white text-sm font-bold shadow-sm hover:shadow-md transition-all whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5 shadow-lg">
            <Link
              href="/services"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#eaf4fc]"
            >
              <span>Software Services</span>
              <ArrowRight className="w-4 h-4 text-[#1375bc]" />
            </Link>
            <Link
              href="/projects"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#eaf4fc]"
            >
              <span>Case Studies</span>
              <ArrowRight className="w-4 h-4 text-[#1375bc]" />
            </Link>
            <Link
              href="/hire-developers"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#eaf4fc]"
            >
              <span>Dedicated Teams</span>
              <ArrowRight className="w-4 h-4 text-[#1375bc]" />
            </Link>
            <Link
              href="/project-estimation"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#eaf4fc]"
            >
              <span>Cost Estimator</span>
              <ArrowRight className="w-4 h-4 text-[#1375bc]" />
            </Link>
            <Link
              href="/about"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#eaf4fc]"
            >
              <span>About Us</span>
              <ArrowRight className="w-4 h-4 text-[#1375bc]" />
            </Link>
            <div className="pt-2">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#f4901e] text-white text-sm font-bold"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

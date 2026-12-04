'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Layers,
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
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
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
    <header
      className={`sticky top-0 z-40 transition-all duration-300 backdrop-blur-xl ${
        isScrolled
          ? 'bg-white/90 border-b border-slate-200/80 py-3 shadow-xs'
          : 'bg-white/95 border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          <Logo size="md" href="/" />

          {/* Clean Minimal Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link
                href="/services"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-full transition-colors ${
                  isActive('/services')
                    ? 'text-[#070b14] bg-slate-100'
                    : 'text-slate-600 hover:text-[#070b14] hover:bg-slate-50'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              {servicesDropdownOpen && (
                <div className="absolute left-0 top-full pt-3 w-[560px] z-50">
                  <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-5 grid grid-cols-2 gap-2">
                    {SERVICES.slice(0, 6).map((service, idx) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.slug}`}
                        className="group p-3 rounded-xl hover:bg-[#f7f7f5] border border-transparent hover:border-slate-200 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-[#f97316]">
                            0{idx + 1}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#070b14] transition-colors" />
                        </div>
                        <div className="text-xs font-bold text-[#070b14] mt-1">
                          {service.title}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                          {service.shortDescription}
                        </p>
                      </Link>
                    ))}
                    <div className="col-span-2 pt-3 mt-1 border-t border-slate-100 flex items-center justify-between px-1">
                      <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#1d6fe8]" />
                        Custom Business Software Engineering
                      </span>
                      <Link
                        href="/services"
                        className="text-xs font-bold text-[#070b14] hover:text-[#f97316] inline-flex items-center gap-1"
                      >
                        View All <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {[
              { href: '/projects', label: 'Case Studies' },
              { href: '/project-estimation', label: 'Estimator' },
              { href: '/about', label: 'About' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 text-sm font-semibold rounded-full transition-colors whitespace-nowrap ${
                  isActive(link.href)
                    ? 'text-[#070b14] bg-slate-100'
                    : 'text-slate-600 hover:text-[#070b14] hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search"
                className="p-2.5 rounded-full text-slate-500 hover:text-[#070b14] hover:bg-slate-100 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#070b14] hover:bg-[#1d6fe8] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-[#f97316]" />
              <span>Book Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-full text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-xl">
          {[
            { href: '/services', label: 'Services' },
            { href: '/projects', label: 'Case Studies' },
            { href: '/project-estimation', label: 'Project Estimator' },
            { href: '/about', label: 'About Us' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#f7f7f5]"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#070b14] text-white text-sm font-bold"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

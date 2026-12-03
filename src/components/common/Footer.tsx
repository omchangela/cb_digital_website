'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Mail, Phone, MessageSquare, Navigation, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';

export function Footer() {
  return (
    <footer className="bg-[#091e3a] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <Link href="/" className="inline-flex items-center gap-3 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icon.png"
                alt="CB Digital Solutions"
                className="w-11 h-11 object-contain bg-white rounded-xl p-1"
              />
              <div>
                <div className="font-heading font-extrabold text-lg text-white tracking-tight">
                  CB DIGITAL <span className="text-[#19a5c7]">SOLUTIONS</span>
                </div>
                <div className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#f4901e]">
                  Innovate . Grow . Succeed
                </div>
              </div>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              We partner with growing businesses and enterprises to architect, build, and scale custom
              software platforms, ERP &amp; CRM systems, mobile apps, and AI-driven automation.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:bg-[#1375bc] hover:border-[#1375bc] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:bg-[#1375bc] hover:border-[#1375bc] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:bg-[#1375bc] hover:border-[#1375bc] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Company</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/" className="hover:text-[#19a5c7] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#19a5c7] transition-colors">
                  Software Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#19a5c7] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/hire-developers" className="hover:text-[#19a5c7] transition-colors">
                  Dedicated Teams
                </Link>
              </li>
              <li>
                <Link href="/project-estimation" className="hover:text-[#19a5c7] transition-colors">
                  Project Cost Estimator
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#19a5c7] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#19a5c7] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Software Services */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Services</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#19a5c7] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contact Us</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#f4901e] shrink-0 mt-0.5" />
                <span>Surat, Gujarat, India (Global Delivery)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#19a5c7] shrink-0" />
                <a href="mailto:info@cbdigitalsolutions.com" className="hover:text-white transition-colors">
                  info@cbdigitalsolutions.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#19a5c7] shrink-0" />
                <a href="tel:+918121923831" className="hover:text-white transition-colors">
                  +91 81219 23831
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/918121923831?text=Hello%20CB%20Digital%20Solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-emerald-400 font-medium inline-flex items-center gap-1"
                >
                  WhatsApp Consultation <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f4901e] hover:text-amber-300 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Schedule Discovery Call</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} CB Digital Solutions. All rights reserved.</p>
          <p className="text-slate-400">
            Custom Business Software &bull; Enterprise Engineering &bull; Cloud Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}

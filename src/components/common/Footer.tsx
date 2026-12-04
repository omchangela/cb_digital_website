'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone, MessageSquare } from 'lucide-react';
import { SERVICES } from '@/data/services';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#071426] bg-gradient-to-b from-[#071426] via-[#0a1d38] to-[#06101f] text-slate-300 border-t border-[#1375bc]/30">
      <div className="absolute -top-24 right-1/4 w-[420px] h-[240px] bg-[#1375bc]/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[360px] h-[220px] bg-[#f4901e]/15 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Editorial Statement */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-white/10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-[#f4901e]/40 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f4901e]">
              CB Digital Solutions
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Let&apos;s engineer software that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4901e] to-[#19a5c7]">
                moves your business forward.
              </span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[#f4901e] to-[#ea580c] hover:brightness-110 text-white font-bold text-sm shadow-3d-orange transition-all self-start lg:self-auto whitespace-nowrap"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icon.png"
                alt="CB Digital Solutions"
                className="w-11 h-11 object-contain bg-white rounded-xl p-1 shadow-md"
              />
              <div>
                <div className="font-heading font-extrabold text-base text-white">
                  CB DIGITAL <span className="text-[#19a5c7]">SOLUTIONS</span>
                </div>
                <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#f4901e]">
                  Innovate . Grow . Succeed
                </div>
              </div>
            </Link>
            <p className="text-xs text-slate-300/85 leading-relaxed">
              Custom enterprise software, ERP &amp; CRM systems, SaaS platforms, mobile apps, and AI
              workflow automation.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#19a5c7]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><Link href="/" className="hover:text-[#f4901e] transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-[#f4901e] transition-colors">Software Services</Link></li>
              <li><Link href="/projects" className="hover:text-[#f4901e] transition-colors">Case Studies</Link></li>
              <li><Link href="/project-estimation" className="hover:text-[#f4901e] transition-colors">Cost Estimator</Link></li>
              <li><Link href="/about" className="hover:text-[#f4901e] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#f4901e] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#19a5c7]">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link href={`/services/${s.slug}`} className="hover:text-[#f4901e] transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#19a5c7]">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f4901e] shrink-0 mt-0.5" />
                <span>Surat, Gujarat, India (Global Delivery)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#19a5c7] shrink-0" />
                <a href="mailto:info@cbdigitalsolutions.com" className="hover:text-white transition-colors">
                  info@cbdigitalsolutions.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#19a5c7] shrink-0" />
                <a href="tel:+918121923831" className="hover:text-white transition-colors">
                  +91 81219 23831
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/918121923831?text=Hello%20CB%20Digital%20Solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  WhatsApp Consultation
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>&copy; {new Date().getFullYear()} CB Digital Solutions. All rights reserved.</p>
          <p className="text-slate-300">Business Software Engineering &bull; Cloud &amp; AI Solutions</p>
        </div>
      </div>
    </footer>
  );
}

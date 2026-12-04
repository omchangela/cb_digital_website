'use client';

import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { BRANCH_LOCATIONS } from '@/data/branches';
import { inquiryStore } from '@/lib/inquiryStore';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Custom Enterprise Software & ERP/CRM');
  const [budget, setBudget] = useState('₹1,50,000 - ₹5,00,000 ($2,000 - $6,500)');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    inquiryStore.addInquiry({
      name,
      email,
      phone,
      type: 'Custom Software',
      serviceOrProduct: service,
      budget,
      message,
      priority: 'High',
      sourcePage: '/contact',
      status: 'New',
    });
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f4f8fd]">
      {/* Dark Navy Hero */}
      <section className="relative overflow-hidden bg-[#071426] bg-gradient-to-br from-[#071426] via-[#0d274a] to-[#103766] text-white pt-16 pb-20 lg:pt-24 lg:pb-24">
        <div className="absolute inset-0 studio-grid-dark pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-[460px] h-[300px] bg-[#1375bc]/30 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-[400px] h-[260px] bg-[#f4901e]/20 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#19a5c7]/40 text-xs font-bold text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-[#f4901e]" />
              <span>CB DIGITAL SOLUTIONS &bull; DIRECT CONSULTATION</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
              Let&apos;s Build Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4901e] via-amber-300 to-[#19a5c7]">
                Business Software
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              Planning a custom ERP/CRM platform, SaaS product, mobile application, or AI workflow
              automation? Speak directly with our solution architects for a clear roadmap and quote.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Direct Contact Section */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#eef5fc] via-[#f7fafe] to-[#fff8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: Consultation Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#1375bc]/20 shadow-lg overflow-hidden">
              <div className="h-2 w-full bg-gradient-to-r from-[#103766] via-[#1375bc] to-[#f4901e]" />
              <div className="p-7 sm:p-10">
                {isSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading text-2xl font-extrabold text-[#103766]">
                      Consultation Request Received!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{name}</strong>. A CB Digital Solutions architect will review
                      your project requirements and respond within 2 business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="bg-[#103766] hover:bg-[#1375bc] text-white font-bold text-xs px-6 py-3 rounded-full shadow-sm transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                      <h2 className="font-heading text-xl font-extrabold text-[#103766]">
                        Request a Technical Consultation
                      </h2>
                      <span className="text-[11px] bg-[#eaf4fc] text-[#1375bc] font-bold px-3 py-1 rounded-full">
                        Response in &lt; 2 Hours
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#103766] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-[#f7fafe] border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#103766] focus:outline-none focus:ring-2 focus:ring-[#1375bc]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#103766] mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="rahul@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-[#f7fafe] border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#103766] focus:outline-none focus:ring-2 focus:ring-[#1375bc]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#103766] mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 81219 23831"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-[#f7fafe] border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#103766] focus:outline-none focus:ring-2 focus:ring-[#1375bc]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#103766] mb-1.5">
                          Service of Interest *
                        </label>
                        <select
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full bg-[#f7fafe] border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#103766] focus:outline-none focus:ring-2 focus:ring-[#1375bc]"
                        >
                          <option value="Custom Enterprise Software & ERP/CRM">
                            1. Custom Enterprise Software &amp; ERP/CRM
                          </option>
                          <option value="SaaS & Web Application Engineering">
                            2. SaaS &amp; Web Application Engineering
                          </option>
                          <option value="Mobile App Development (iOS & Android)">
                            3. Mobile App Development (iOS &amp; Android)
                          </option>
                          <option value="AI, Workflow Automation & BI Analytics">
                            4. AI, Workflow Automation &amp; BI Analytics
                          </option>
                          <option value="Cloud, DevOps & API Integrations">
                            5. Cloud, DevOps &amp; API Integrations
                          </option>
                          <option value="Dedicated Engineering Squads">
                            6. Dedicated Engineering Squads &amp; UI/UX
                          </option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-[#103766] mb-1.5">
                          Estimated Project Budget
                        </label>
                        <select
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full bg-[#f7fafe] border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#103766] focus:outline-none focus:ring-2 focus:ring-[#1375bc]"
                        >
                          <option value="₹75,000 - ₹1,50,000 ($1,000 - $2,000)">
                            ₹75,000 – ₹1,50,000 ($1,000 – $2,000)
                          </option>
                          <option value="₹1,50,000 - ₹5,00,000 ($2,000 - $6,500)">
                            ₹1,50,000 – ₹5,00,000 ($2,000 – $6,500)
                          </option>
                          <option value="₹5,00,000 - ₹15,00,000 ($6,500 - $20,000)">
                            ₹5,00,000 – ₹15,00,000 ($6,500 – $20,000)
                          </option>
                          <option value="Enterprise Retainer (₹15,00,000+ / $20,000+)">
                            Enterprise Retainer (₹15,00,000+ / $20,000+)
                          </option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-[#103766] mb-1.5">
                          Project Scope, Goals &amp; Timeline *
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Tell us about the business software you want to build, key integrations (Tally, Zoho, WhatsApp, payments), and target launch timeline..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full bg-[#f7fafe] border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-[#103766] focus:outline-none focus:ring-2 focus:ring-[#1375bc]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#f4901e] to-[#ea580c] hover:brightness-110 text-white font-bold text-xs sm:text-sm py-4 rounded-full shadow-3d-orange transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Consultation Request</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right 5 Cols: Dark Navy Direct Contact Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#071426] bg-gradient-to-b from-[#0a1f3d] to-[#071426] text-white rounded-3xl p-7 sm:p-8 border border-[#19a5c7]/30 shadow-2xl space-y-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#19a5c7]">
                    Direct Channels
                  </span>
                  <h3 className="font-heading text-xl font-extrabold text-white mt-1">
                    Speak With Our Engineering Desk
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3.5 bg-white/[0.05] border border-white/10 rounded-2xl p-4">
                    <div className="w-10 h-10 rounded-xl bg-[#1375bc] text-white flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Sales &amp; Architecture</span>
                      <a
                        href="mailto:info@cbdigitalsolutions.com"
                        className="text-[#19a5c7] hover:underline text-xs"
                      >
                        info@cbdigitalsolutions.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 bg-white/[0.05] border border-white/10 rounded-2xl p-4">
                    <div className="w-10 h-10 rounded-xl bg-[#f4901e] text-white flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Direct Phone Desk</span>
                      <a href="tel:+918121923831" className="text-slate-200 hover:text-white text-xs">
                        +91 81219 23831
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 bg-white/[0.05] border border-white/10 rounded-2xl p-4">
                    <div className="w-10 h-10 rounded-xl bg-[#19a5c7] text-white flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Working Hours</span>
                      <span className="text-slate-300 text-xs">
                        Monday – Saturday: 9:30 AM – 7:30 PM IST
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 space-y-2.5">
                  <a
                    href="https://wa.me/918121923831?text=Hello%20CB%20Digital%20Solutions,%20I%20would%20like%20to%20discuss%20a%20business%20software%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm py-3.5 rounded-full shadow-lg transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp (+91 81219 23831)</span>
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#1375bc]/20 shadow-sm text-xs text-slate-600 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#103766]">
                  <ShieldCheck className="w-4 h-4 text-[#f4901e]" />
                  <span>NDA &amp; Client Confidentiality Guaranteed</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  All technical discussions, documents, and scope details are protected under strict
                  non-disclosure terms.
                </p>
              </div>
            </div>
          </div>

          {/* Regional Offices */}
          <div className="space-y-6 pt-8 border-t border-slate-200/80">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1375bc]/10 text-[#1375bc] text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>Global Delivery Hubs</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#103766]">
                Our Office Locations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BRANCH_LOCATIONS.map((branch) => (
                <div
                  key={branch.id}
                  className="bg-white rounded-3xl border border-[#1375bc]/20 hover:border-[#f4901e] shadow-sm hover-lift overflow-hidden"
                >
                  <div
                    className={`h-1.5 w-full ${
                      branch.isMain
                        ? 'bg-gradient-to-r from-[#f4901e] to-amber-500'
                        : 'bg-gradient-to-r from-[#103766] to-[#1375bc]'
                    }`}
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-base font-extrabold text-[#103766]">
                        {branch.city}, {branch.country}
                      </h3>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          branch.isMain
                            ? 'bg-[#f4901e] text-white'
                            : 'bg-[#eef5fc] text-[#1375bc]'
                        }`}
                      >
                        {branch.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed">
                      <MapPin className="w-4 h-4 text-[#f4901e] shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </p>
                    <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                      <span>{branch.phone}</span>
                      <span>{branch.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

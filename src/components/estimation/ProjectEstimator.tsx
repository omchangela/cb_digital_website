'use client';

import React, { useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Clock,
  Send,
  Globe,
  Smartphone,
  Layers,
  Cpu,
  ShieldCheck,
  Sparkles,
  Building2,
} from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';
import { inquiryStore } from '@/lib/inquiryStore';

interface FeatureOption {
  id: string;
  name: string;
  priceINR: number;
  priceUSD: number;
  days: number;
}

type ProjectScopeKey = 'erp' | 'saas' | 'mobile' | 'crm' | 'ai';

export function ProjectEstimator() {
  const { formatPrice } = useCurrency();
  const [projectType, setProjectType] = useState<ProjectScopeKey>('erp');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth', 'database']);
  const [timelineSpeed, setTimelineSpeed] = useState<'standard' | 'express'>('standard');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [estName, setEstName] = useState('');
  const [estContact, setEstContact] = useState('');

  const basePrices: Record<
    ProjectScopeKey,
    {
      inr: number;
      usd: number;
      days: number;
      label: string;
      desc: string;
      icon: React.ComponentType<{ className?: string }>;
    }
  > = {
    erp: {
      inr: 150000,
      usd: 2500,
      days: 35,
      label: 'Custom ERP, Inventory & Billing',
      desc: 'Multi-branch operations, GST invoicing & approvals',
      icon: Building2,
    },
    saas: {
      inr: 120000,
      usd: 2000,
      days: 28,
      label: 'SaaS & Web Application Portal',
      desc: 'Multi-tenant cloud app with subscriptions & dashboards',
      icon: Globe,
    },
    crm: {
      inr: 95000,
      usd: 1600,
      days: 22,
      label: 'Custom Sales CRM & Automation',
      desc: 'Lead routing, pipelines & automated customer follow-ups',
      icon: Layers,
    },
    mobile: {
      inr: 135000,
      usd: 2200,
      days: 30,
      label: 'iOS & Android Business Mobile App',
      desc: 'Cross-platform Flutter app with offline sync & GPS',
      icon: Smartphone,
    },
    ai: {
      inr: 95000,
      usd: 1500,
      days: 18,
      label: 'AI Workflow Automation & BI Suite',
      desc: 'Private AI assistants, OCR extraction & analytics',
      icon: Cpu,
    },
  };

  const featureOptions: FeatureOption[] = [
    { id: 'auth', name: 'Role-Based Access Control (RBAC) & SSO', priceINR: 15000, priceUSD: 250, days: 4 },
    { id: 'database', name: 'Scalable PostgreSQL & Audit Logs', priceINR: 18000, priceUSD: 300, days: 4 },
    { id: 'payment', name: 'Payment Gateways (Razorpay / Stripe)', priceINR: 18000, priceUSD: 300, days: 4 },
    { id: 'accounting', name: 'Tally / Zoho / ERP API Integration', priceINR: 22000, priceUSD: 350, days: 5 },
    { id: 'whatsapp', name: 'WhatsApp Business Cloud Workflows', priceINR: 16000, priceUSD: 260, days: 4 },
    { id: 'ai', name: 'AI Knowledge Assistant & RAG Search', priceINR: 35000, priceUSD: 550, days: 8 },
    { id: 'admin', name: 'Executive BI & Custom Reporting', priceINR: 24000, priceUSD: 380, days: 6 },
    { id: 'cloud', name: 'AWS / GCP CI/CD & Auto-Scaling', priceINR: 18000, priceUSD: 280, days: 4 },
  ];

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const currentBase = basePrices[projectType];
  const featuresCostINR = selectedFeatures.reduce((acc, fId) => {
    const feat = featureOptions.find((f) => f.id === fId);
    return acc + (feat ? feat.priceINR : 0);
  }, 0);
  const featuresCostUSD = selectedFeatures.reduce((acc, fId) => {
    const feat = featureOptions.find((f) => f.id === fId);
    return acc + (feat ? feat.priceUSD : 0);
  }, 0);
  const featuresDays = selectedFeatures.reduce((acc, fId) => {
    const feat = featureOptions.find((f) => f.id === fId);
    return acc + (feat ? feat.days : 0);
  }, 0);

  const speedMultiplier = timelineSpeed === 'express' ? 1.25 : 1.0;
  const daysMultiplier = timelineSpeed === 'express' ? 0.65 : 1.0;

  const totalCostINR = Math.round((currentBase.inr + featuresCostINR) * speedMultiplier);
  const totalCostUSD = Math.round((currentBase.usd + featuresCostUSD) * speedMultiplier);
  const totalDays = Math.max(5, Math.round((currentBase.days + featuresDays) * daysMultiplier));

  const handleSubmitEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    inquiryStore.addInquiry({
      name: estName || 'Project Lead',
      email: estContact.includes('@')
        ? estContact
        : `${estName.toLowerCase().replace(/\s+/g, '') || 'lead'}@estimate.cbdigital`,
      phone: !estContact.includes('@') ? estContact : '+91 98765 00000',
      type: 'Project Estimation',
      serviceOrProduct: `${currentBase.label} (${timelineSpeed.toUpperCase()})`,
      budget: `${formatPrice(totalCostINR, totalCostUSD)} (~${totalDays} Working Days)`,
      message: `CB Digital Solutions Estimate Request: Scope: ${currentBase.label}. Velocity: ${timelineSpeed}. Modules: ${
        selectedFeatures.length > 0 ? selectedFeatures.join(', ') : 'Core Only'
      }. Projected Investment: ${formatPrice(totalCostINR, totalCostUSD)} in ${totalDays} working days.`,
      priority: 'High',
      sourcePage: '/project-estimation',
      status: 'New',
    });
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <div id="project-estimator" className="min-h-screen bg-[#f4f8fd]">
      {/* Dark Navy Hero */}
      <section className="relative overflow-hidden bg-[#071426] bg-gradient-to-br from-[#071426] via-[#0d274a] to-[#103766] text-white pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="absolute inset-0 studio-grid-dark pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-[440px] h-[280px] bg-[#1375bc]/30 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-[380px] h-[240px] bg-[#f4901e]/20 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#19a5c7]/40 text-xs font-bold text-amber-300">
            <Calculator className="w-3.5 h-3.5 text-[#f4901e]" />
            <span>CB DIGITAL SOLUTIONS &bull; INTERACTIVE COST ESTIMATOR</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-3xl mx-auto">
            Estimate Your Business Software{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4901e] via-amber-300 to-[#19a5c7]">
              Investment &amp; Timeline
            </span>
          </h1>
          <p className="text-xs sm:text-base text-slate-200/90 max-w-2xl mx-auto leading-relaxed">
            Configure your software platform, required integrations, and delivery speed to get an
            instant milestone and budget projection.
          </p>
        </div>
      </section>

      {/* Configurator Body */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#eef5fc] via-[#f7fafe] to-[#fff8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Configurator */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Software Scope */}
              <div className="bg-white rounded-3xl border border-[#1375bc]/20 shadow-md overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#103766] to-[#1375bc]" />
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1375bc]">
                      Step 01 &bull; Select Software Platform
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">Core Architecture</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(Object.entries(basePrices) as [ProjectScopeKey, (typeof basePrices)[ProjectScopeKey]][]).map(
                      ([key, data]) => {
                        const Icon = data.icon;
                        const isSelected = projectType === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setProjectType(key)}
                            className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                              isSelected
                                ? 'bg-gradient-to-br from-[#103766] to-[#1375bc] text-white border-[#1375bc] shadow-lg'
                                : 'bg-[#f7fafe] text-[#103766] border-slate-200 hover:border-[#1375bc]/50 hover:bg-[#eaf4fc]/60'
                            }`}
                          >
                            <div
                              className={`p-2.5 rounded-xl flex-shrink-0 ${
                                isSelected
                                  ? 'bg-[#f4901e] text-white'
                                  : 'bg-white text-[#1375bc] border border-[#1375bc]/20'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-heading text-xs sm:text-sm font-bold leading-snug">
                                {data.label}
                              </div>
                              <div
                                className={`text-[11px] mt-1 ${
                                  isSelected ? 'text-slate-200' : 'text-slate-500'
                                }`}
                              >
                                {data.desc}
                              </div>
                              <div
                                className={`text-[11px] mt-1.5 font-mono font-bold ${
                                  isSelected ? 'text-amber-300' : 'text-[#f4901e]'
                                }`}
                              >
                                From {formatPrice(data.inr, data.usd)}
                              </div>
                            </div>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>

              {/* Step 2: Modules & Integrations */}
              <div className="bg-white rounded-3xl border border-[#19a5c7]/25 shadow-md overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#19a5c7] to-[#1375bc]" />
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#19a5c7]">
                      Step 02 &bull; Business Modules &amp; Integrations
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#eaf4fc] text-[#1375bc]">
                      {selectedFeatures.length} selected
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {featureOptions.map((feat) => {
                      const isChecked = selectedFeatures.includes(feat.id);
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          onClick={() => toggleFeature(feat.id)}
                          className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 text-xs font-semibold ${
                            isChecked
                              ? 'bg-[#eaf4fc] border-[#1375bc] text-[#103766] shadow-xs'
                              : 'bg-slate-50/80 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <CheckCircle2
                              className={`w-4 h-4 flex-shrink-0 ${
                                isChecked ? 'text-[#1375bc]' : 'text-slate-300'
                              }`}
                            />
                            <span className="truncate">{feat.name}</span>
                          </div>
                          <span className="font-mono text-[11px] text-[#f4901e] font-bold flex-shrink-0">
                            +{formatPrice(feat.priceINR, feat.priceUSD)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 3: Delivery Velocity */}
              <div className="bg-white rounded-3xl border border-[#f4901e]/25 shadow-md overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#f4901e] to-amber-500" />
                <div className="p-6 sm:p-8 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#f4901e] block">
                    Step 03 &bull; Delivery Velocity
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setTimelineSpeed('standard')}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        timelineSpeed === 'standard'
                          ? 'bg-[#103766] text-white border-[#103766] shadow-md'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-bold">Standard Agile Sprints</div>
                      <div
                        className={`text-[11px] mt-1 ${
                          timelineSpeed === 'standard' ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        Optimal budget with bi-weekly milestone demos
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTimelineSpeed('express')}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        timelineSpeed === 'express'
                          ? 'bg-gradient-to-r from-[#f4901e] to-[#ea580c] text-white border-[#f4901e] shadow-md'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" />
                        Express Dedicated Squad
                      </div>
                      <div
                        className={`text-[11px] mt-1 ${
                          timelineSpeed === 'express' ? 'text-amber-100' : 'text-slate-500'
                        }`}
                      >
                        ~35% faster delivery with parallel engineering tracks
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Dark Navy Estimate Summary */}
            <div className="lg:col-span-5 bg-[#071426] bg-gradient-to-b from-[#0a1f3d] to-[#071426] text-white rounded-3xl p-6 sm:p-8 border border-[#19a5c7]/30 shadow-2xl space-y-6 sticky top-24">
              <div className="border-b border-white/10 pb-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#19a5c7] block mb-1">
                  Estimated Software Investment
                </span>
                <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#f4901e]">
                  {formatPrice(totalCostINR, totalCostUSD)}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200 mt-2 font-medium">
                  <Clock className="w-4 h-4 text-[#19a5c7]" />
                  <span>
                    Estimated Timeline: <strong className="text-white">{totalDays} Working Days</strong>
                  </span>
                </div>
              </div>

              <div className="bg-white/[0.06] rounded-2xl p-4 space-y-2.5 text-xs border border-white/10">
                <div className="font-bold text-white border-b border-white/10 pb-2">
                  Scope Summary
                </div>
                <div className="flex justify-between gap-2 text-slate-300">
                  <span>Platform:</span>
                  <strong className="text-white text-right">{basePrices[projectType].label}</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Selected Modules:</span>
                  <strong className="text-[#19a5c7]">{selectedFeatures.length} Integrations</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>IP Ownership:</span>
                  <strong className="text-emerald-400">100% Client Owned</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Post-Launch Warranty:</span>
                  <strong className="text-white">30 Days Included</strong>
                </div>
              </div>

              {formSubmitted ? (
                <div className="bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 p-5 rounded-2xl text-xs space-y-1.5 text-center">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto mb-1" />
                  <div className="font-bold text-sm text-white">Estimate Request Received!</div>
                  <p>
                    A CB Digital Solutions architect will review your scope and send a detailed
                    milestone proposal within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitEstimate} className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amit Patel"
                      value={estName}
                      onChange={(e) => setEstName(e.target.value)}
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#19a5c7]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Work Email or WhatsApp
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="amit@company.com or +91 98765..."
                      value={estContact}
                      onChange={(e) => setEstContact(e.target.value)}
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#19a5c7]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#f4901e] to-[#ea580c] hover:brightness-110 text-white font-bold text-xs sm:text-sm py-3.5 rounded-full transition-all shadow-3d-orange flex items-center justify-center gap-2 active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Detailed Proposal</span>
                  </button>
                </form>
              )}

              <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#19a5c7]" />
                <span>100% Confidential &bull; NDA Protected &bull; Non-Binding</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from 'next';
import React from 'react';
import { ProjectEstimator } from '@/components/estimation/ProjectEstimator';

export const metadata: Metadata = {
  title: 'Instant Business Software Cost & Timeline Estimator | CB Digital Solutions',
  description:
    'Calculate transparent cost, milestone timeline, and architecture scope for your custom ERP, CRM, SaaS platform, mobile app, or AI workflow automation.',
};

export default function ProjectEstimationPage() {
  return (
    <div className="bg-white min-h-screen">
      <ProjectEstimator />
    </div>
  );
}

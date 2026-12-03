import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Outfit } from 'next/font/google';
import './globals.css';
import { ClientProviders } from '@/components/providers/ClientProviders';

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://cbdigitalsolutions.com'),
  title: {
    default: 'CB Digital Solutions — Business Software Services & Enterprise Engineering',
    template: '%s | CB Digital Solutions',
  },
  description:
    'CB Digital Solutions builds custom business software, ERP & CRM platforms, SaaS applications, mobile apps, AI automation, and cloud architecture tailored for modern enterprises.',
  keywords: [
    'CB Digital Solutions',
    'CB Digit Technology',
    'business software services',
    'custom software development',
    'enterprise ERP CRM development',
    'SaaS engineering',
    'mobile app development',
    'AI workflow automation',
    'cloud DevOps services',
    'dedicated software engineers',
  ],
  authors: [{ name: 'CB Digital Solutions', url: 'https://cbdigitalsolutions.com' }],
  creator: 'CB Digital Solutions',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://cbdigitalsolutions.com',
    siteName: 'CB Digital Solutions',
    title: 'CB Digital Solutions — Innovate. Grow. Succeed.',
    description:
      'End-to-end business software services: custom enterprise platforms, SaaS engineering, mobile apps, AI automation, and dedicated engineering teams.',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 800,
        alt: 'CB Digital Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CB Digital Solutions — Business Software Services',
    description: 'Custom enterprise software, SaaS platforms, mobile apps & AI automation.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdOrg = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CB Digital Solutions',
    url: 'https://cbdigitalsolutions.com',
    logo: 'https://cbdigitalsolutions.com/logo.png',
    description:
      'Business software engineering company delivering custom ERP, CRM, SaaS platforms, mobile applications, AI automation, and cloud infrastructure.',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-81219-23831',
      contactType: 'customer support',
      areaServed: ['IN', 'US', 'GB', 'AE', 'SG'],
      availableLanguage: ['English', 'Hindi', 'Gujarati'],
    },
  };

  return (
    <html lang="en" className={`${jakartaSans.variable} ${outfit.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased text-[#0b1f3a] bg-white min-h-screen">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}

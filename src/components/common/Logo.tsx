'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  href?: string;
}

export function Logo({ size = 'md', className = '', href = '/' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-9 w-9 sm:h-10 sm:w-10',
    md: 'h-11 w-11 sm:h-12 sm:w-12',
    lg: 'h-14 w-14 sm:h-16 sm:w-16',
    xl: 'h-16 w-16 sm:h-20 sm:w-20',
  };

  const imgClass = sizeClasses[size] || sizeClasses.md;

  const content = (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icon.png"
        alt="CB Digital Solutions"
        className={`object-contain block flex-shrink-0 ${imgClass}`}
      />
      <div className="flex flex-col leading-none">
        <span className="font-heading font-extrabold text-base sm:text-lg tracking-tight text-[#103766]">
          CB DIGITAL <span className="text-[#1375bc]">SOLUTIONS</span>
        </span>
        <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.18em] uppercase text-[#f4901e] mt-0.5">
          Innovate . Grow . Succeed
        </span>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex items-center transition-transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none flex-shrink-0"
      >
        {content}
      </Link>
    );
  }

  return content;
}

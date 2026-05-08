'use client';

import React from 'react';
import Link from 'next/link';

export default function CancelPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-12 px-6"
      style={{ background: 'var(--bg)' }}
    >
      <div
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '5rem',
          color: 'var(--text-subtle)',
          fontWeight: 300,
          lineHeight: 1,
        }}
      >
        ↩
      </div>

      <div className="text-center max-w-md">
        <div
          className="text-[10px] tracking-[0.25em] uppercase mb-4"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Payment Cancelled
        </div>
        <h1
          className="mb-4"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            fontWeight: 300,
            color: 'var(--text)',
          }}
        >
          No Worries
        </h1>
        <p
          className="mb-10 text-sm leading-relaxed"
          style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
        >
          Your payment was cancelled. Your bag is saved and waiting — take your time and return whenever you&apos;re ready.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/checkout"
            className="inline-block py-3.5 px-10 text-[10px] tracking-[0.3em] uppercase transition-all duration-200 text-center"
            style={{
              background: 'var(--gold)',
              color: 'var(--bg)',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 500,
            }}
            onMouseEnter={(e: any) => (e.currentTarget.style.background = 'var(--gold-light)')}
            onMouseLeave={(e: any) => (e.currentTarget.style.background = 'var(--gold)')}
          >
            Try Again
          </Link>
          <Link
            href="/cart"
            className="inline-block py-3.5 px-10 text-[10px] tracking-[0.3em] uppercase transition-all duration-200 text-center"
            style={{
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 500,
            }}
            onMouseEnter={(e: any) => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
            onMouseLeave={(e: any) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            Back to Bag
          </Link>
        </div>
      </div>
    </div>
  );
}

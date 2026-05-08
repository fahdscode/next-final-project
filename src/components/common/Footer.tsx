'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <footer style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }} className="pt-20 pb-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand */}
          <div className="md:col-span-5">
            <div
              className="tracking-[0.4em] font-light text-2xl mb-6"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: 'var(--text)' }}
            >
              E-SHOP
            </div>
            <p
              className="text-sm leading-relaxed mb-8 max-w-xs"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
            >
              Curated excellence in every product. We believe in quality without compromise and an experience worthy of what you deserve.
            </p>
            <div className="gold-rule w-16" />
          </div>

          {/* Navigate */}
          <div className="md:col-span-3">
            <h4
              className="text-[10px] tracking-[0.3em] uppercase mb-6"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
            >
              Navigate
            </h4>
            <ul className="space-y-4">
              {[
                { href: '/products', label: 'Collection' },
                { href: '/cart', label: 'Bag' },
                { href: '/login', label: 'Account' },
                { href: '/admin', label: 'Admin' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors duration-200 hover:text-[var(--gold)]"
                    style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h4
              className="text-[10px] tracking-[0.3em] uppercase mb-6"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
            >
              Exclusive Access
            </h4>
            <p
              className="text-sm mb-6 leading-relaxed"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
            >
              Be first to know about new arrivals and curated selections.
            </p>
            {submitted ? (
              <p
                className="text-sm"
                style={{ fontFamily: "'Jost', sans-serif", color: 'var(--gold)', letterSpacing: '0.05em' }}
              >
                Thank you for subscribing.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="px-4 py-3 text-sm w-full transition-colors duration-200"
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontFamily: "'Jost', sans-serif",
                    outline: 'none',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
                />
                <button
                  type="submit"
                  className="py-3 text-[10px] tracking-[0.3em] uppercase transition-colors duration-200"
                  style={{
                    background: 'var(--gold)',
                    color: 'var(--bg)',
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 500,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--gold-light)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--gold)')}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <p
            className="text-[10px] tracking-[0.2em]"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            © {new Date().getFullYear()} E-SHOP. ALL RIGHTS RESERVED.
          </p>
          <p
            className="text-[10px] tracking-[0.1em]"
            style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-subtle)' }}
          >
            PAYMENTS SECURED BY PAYPAL
          </p>
        </div>
      </div>
    </footer>
  );
}

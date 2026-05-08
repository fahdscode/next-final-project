'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      router.push('/');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>
      {/* Left: editorial panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16 relative overflow-hidden"
        style={{ borderRight: '1px solid var(--border)' }}
      >
        {/* Grid background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            opacity: 0.4,
          }}
        />

        <div
          className="relative z-10 tracking-[0.4em] font-light text-xl"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: 'var(--text)' }}
        >
          E-SHOP
        </div>

        <div className="relative z-10">
          <div
            className="text-[10px] tracking-[0.25em] uppercase mb-6"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            001 — Welcome Back
          </div>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 300,
              color: 'var(--text)',
              lineHeight: 1.05,
            }}
          >
            Curated for
            <br />
            <span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>those who</span>
            <br />
            demand more.
          </h2>
        </div>

        <p
          className="relative z-10 text-xs"
          style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
        >
          Premium products · Secure payment · Swift delivery
        </p>
      </div>

      {/* Right: form */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          <div className="mb-12">
            <div
              className="text-[10px] tracking-[0.25em] uppercase mb-4"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
            >
              Account Access
            </div>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '3rem',
                fontWeight: 300,
                color: 'var(--text)',
              }}
            >
              Sign In
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                className="block text-[9px] tracking-[0.2em] uppercase mb-3"
                style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
              >
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-4 text-sm transition-colors duration-200"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  fontFamily: "'Jost', sans-serif",
                  outline: 'none',
                }}
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
                required
              />
            </div>

            <div>
              <label
                className="block text-[9px] tracking-[0.2em] uppercase mb-3"
                style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
              >
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-4 text-sm transition-colors duration-200"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  fontFamily: "'Jost', sans-serif",
                  outline: 'none',
                }}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
                required
              />
            </div>

            {error && (
              <div
                className="px-4 py-3 text-xs"
                style={{ border: '1px solid var(--danger)', color: 'var(--danger)', fontFamily: "'Jost', sans-serif" }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 text-[10px] tracking-[0.3em] uppercase transition-colors duration-200 disabled:opacity-40"
              style={{
                background: 'var(--gold)',
                color: 'var(--bg)',
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                border: 'none',
                cursor: loading ? 'wait' : 'pointer',
              }}
              onMouseEnter={(e: any) => { if (!loading) e.currentTarget.style.background = 'var(--gold-light)'; }}
              onMouseLeave={(e: any) => { if (!loading) e.currentTarget.style.background = 'var(--gold)'; }}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div
            className="mt-10 pt-8"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <p
              className="text-sm"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
            >
              No account?{' '}
              <Link
                href="/register"
                style={{ color: 'var(--gold)', fontWeight: 500 }}
              >
                Create one now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      router.push('/login');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Jane Doe' },
    { key: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
    { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1 234 567 8900' },
    { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
  ] as const;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>
      {/* Left: editorial panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16 relative overflow-hidden"
        style={{ borderRight: '1px solid var(--border)' }}
      >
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
            002 — Join Us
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
            Begin your
            <br />
            <span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>curated</span>
            <br />
            experience.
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
      <div className="flex-1 flex items-center justify-center px-8 py-16">
        <div className="w-full max-w-md">
          <div className="mb-12">
            <div
              className="text-[10px] tracking-[0.25em] uppercase mb-4"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
            >
              New Account
            </div>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '3rem',
                fontWeight: 300,
                color: 'var(--text)',
              }}
            >
              Create Account
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {fields.map((field) => (
              <div key={field.key}>
                <label
                  className="block text-[9px] tracking-[0.2em] uppercase mb-3"
                  style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
                >
                  {field.label}
                </label>
                <input
                  type={field.type}
                  className="w-full px-4 py-4 text-sm transition-colors duration-200"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontFamily: "'Jost', sans-serif",
                    outline: 'none',
                  }}
                  placeholder={field.placeholder}
                  value={formData[field.key]}
                  onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
                  required
                />
              </div>
            ))}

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
              {loading ? 'Creating Account...' : 'Create Account'}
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
              Already have an account?{' '}
              <Link href="/login" style={{ color: 'var(--gold)', fontWeight: 500 }}>
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

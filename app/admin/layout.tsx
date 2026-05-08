'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '◈' },
  { href: '/admin/products', label: 'Products', icon: '◻' },
  { href: '/admin/categories', label: 'Categories', icon: '◫' },
  { href: '/admin/orders', label: 'Orders', icon: '◧' },
];

const ADMIN_PASSWORD = '1234';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('admin-unlocked') === 'true') setUnlocked(true);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (input === ADMIN_PASSWORD) {
      sessionStorage.setItem('admin-unlocked', 'true');
      setUnlocked(true);
    } else {
      setError(true);
      setInput('');
    }
  }

  if (!unlocked) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'var(--bg)' }}
      >
        <div className="w-full max-w-sm px-8 py-12" style={{ border: '1px solid var(--border)' }}>
          <div
            className="text-[9px] tracking-[0.35em] uppercase mb-1 text-center"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            Admin Access
          </div>
          <h1
            className="text-center mb-8"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '2rem',
              fontWeight: 300,
              color: 'var(--text)',
            }}
          >
            Enter Password
          </h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="password"
              value={input}
              onChange={(e) => { setInput(e.target.value); setError(false); }}
              placeholder="Password"
              autoFocus
              className="w-full px-4 py-3 text-sm outline-none"
              style={{
                background: 'var(--surface)',
                border: `1px solid ${error ? 'var(--danger)' : 'var(--border)'}`,
                color: 'var(--text)',
                fontFamily: "'Jost', sans-serif",
              }}
            />
            {error && (
              <p
                className="text-xs text-center"
                style={{ fontFamily: "'Jost', sans-serif", color: 'var(--danger)' }}
              >
                Incorrect password.
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 text-[10px] tracking-[0.3em] uppercase transition-opacity duration-150 hover:opacity-80"
              style={{
                background: 'var(--gold)',
                color: 'var(--bg)',
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
              }}
            >
              Unlock
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Sidebar */}
      <aside
        className="w-56 flex flex-col sticky top-0 h-screen shrink-0"
        style={{ background: 'var(--surface)', borderRight: '1px solid var(--border)' }}
      >
        {/* Logo */}
        <div
          className="px-6 py-6"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <Link
            href="/"
            className="tracking-[0.35em] text-base font-light"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: 'var(--text)' }}
          >
            E-SHOP
          </Link>
          <div
            className="text-[9px] tracking-[0.2em] uppercase mt-1"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            Admin
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map(({ href, label, icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 px-3 py-2.5 text-xs tracking-[0.12em] uppercase transition-all duration-150 group"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  color: active ? 'var(--gold)' : 'var(--text-muted)',
                  background: active ? 'rgba(200,169,110,0.06)' : 'transparent',
                  borderLeft: active ? '2px solid var(--gold)' : '2px solid transparent',
                }}
              >
                <span style={{ fontSize: '0.875rem', opacity: active ? 1 : 0.5 }}>{icon}</span>
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Back to store */}
        <div className="px-3 pb-6" style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2.5 text-[9px] tracking-[0.2em] uppercase transition-colors duration-150 hover:text-[var(--gold)]"
            style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
          >
            ← Back to Store
          </Link>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto min-h-screen">
        {children}
      </main>
    </div>
  );
}

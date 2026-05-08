'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';

export default function Navbar() {
  const { getItemCount } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const count = mounted ? getItemCount() : 0;

  return (
    <nav
      className="px-6 md:px-16 py-5 flex items-center justify-between sticky top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(8,8,8,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
      }}
    >
      {/* Left: links */}
      <div className="hidden md:flex items-center gap-8">
        <NavLink href="/products">Collection</NavLink>
        <NavLink href="/admin">Admin</NavLink>
      </div>

      {/* Center: logo */}
      <Link
        href="/"
        className="absolute left-1/2 -translate-x-1/2 tracking-[0.4em] font-light text-xl transition-colors duration-300"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: 'var(--text)' }}
      >
        E-SHOP
      </Link>

      {/* Right: actions */}
      <div className="flex items-center gap-6 ml-auto">
        <Link href="/cart" className="flex items-center gap-2 group">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-colors duration-200"
            style={{ color: 'var(--text-muted)' }}
          >
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          <span
            className="text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 group-hover:text-[var(--gold)]"
            style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
          >
            Bag
          </span>
          {count > 0 && (
            <span
              className="text-[10px]"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--gold)' }}
            >
              ({count})
            </span>
          )}
        </Link>
        <NavLink href="/login">Account</NavLink>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 hover:text-[var(--gold)]"
      style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
    >
      {children}
    </Link>
  );
}

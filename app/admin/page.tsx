'use client';

import React from 'react';

const stats = [
  { label: 'Total Revenue', value: '$0.00', sub: '↑ 0% from last month', subColor: 'var(--success)' },
  { label: 'Active Orders', value: '0', sub: 'Processing now', subColor: 'var(--text-muted)' },
  { label: 'Total Customers', value: '0', sub: 'Growing steadily', subColor: 'var(--text-muted)' },
];

export default function AdminDashboard() {
  return (
    <div className="px-8 py-10" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="mb-10" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
        <div
          className="text-[9px] tracking-[0.25em] uppercase mb-2"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Control Panel
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '2.5rem',
            fontWeight: 300,
            color: 'var(--text)',
          }}
        >
          Dashboard
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mb-12" style={{ border: '1px solid var(--border)' }}>
        {stats.map((stat, i) => (
          <div
            key={i}
            className="p-8"
            style={{ borderRight: i < 2 ? '1px solid var(--border)' : 'none' }}
          >
            <p
              className="text-[9px] tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
            >
              {stat.label}
            </p>
            <h2
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '2.25rem',
                color: 'var(--text)',
                letterSpacing: '-0.02em',
              }}
            >
              {stat.value}
            </h2>
            <p
              className="text-[10px] mt-2 tracking-[0.1em]"
              style={{ fontFamily: "'Jost', sans-serif", color: stat.subColor }}
            >
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div>
        <p
          className="text-[9px] tracking-[0.25em] uppercase mb-6"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Quick Access
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { href: '/admin/products', label: 'Products' },
            { href: '/admin/categories', label: 'Categories' },
            { href: '/admin/users', label: 'Users' },
            { href: '/admin/orders', label: 'Orders' },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="block p-5 text-[9px] tracking-[0.2em] uppercase transition-all duration-150"
              style={{
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
                fontFamily: "'Jost', sans-serif",
              }}
              onMouseEnter={(e: any) => {
                e.currentTarget.style.borderColor = 'var(--gold)';
                e.currentTarget.style.color = 'var(--gold)';
              }}
              onMouseLeave={(e: any) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              {label} →
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';

interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  isActive: boolean;
  createdAt: string;
}

const inputStyle = {
  background: 'var(--surface-2)',
  border: '1px solid var(--border)',
  color: 'var(--text)',
  fontFamily: "'Jost', sans-serif",
  fontSize: '0.875rem',
  outline: 'none',
  padding: '0.75rem 1rem',
  width: '100%',
  transition: 'border-color 0.15s',
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  const fetchCategories = () => {
    setLoading(true);
    fetch('/api/categories')
      .then(async (r) => {
        if (!r.ok) throw new Error('Failed to load categories');
        return r.json();
      })
      .then(setCategories)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create category');
      setForm({ name: '', slug: '', description: '' });
      setSuccess('Category created.');
      setTimeout(() => setSuccess(''), 3000);
      fetchCategories();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const th = 'text-[9px] tracking-[0.2em] uppercase px-5 py-3 text-left';
  const td = 'px-5 py-4';

  return (
    <div className="px-8 py-10" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="mb-10" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
        <div className="text-[9px] tracking-[0.25em] uppercase mb-2" style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}>
          Taxonomy
        </div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '2.5rem', fontWeight: 300, color: 'var(--text)' }}>
          Categories
        </h1>
      </div>

      {/* Add form */}
      <div className="p-8 mb-10" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
        <p className="text-[9px] tracking-[0.25em] uppercase mb-6" style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}>
          Add New Category
        </p>

        {error && (
          <div className="px-4 py-3 mb-4 text-xs" style={{ border: '1px solid var(--danger)', color: 'var(--danger)', fontFamily: "'Jost', sans-serif" }}>
            {error}
          </div>
        )}
        {success && (
          <div className="px-4 py-3 mb-4 text-xs" style={{ border: '1px solid var(--success)', color: 'var(--success)', fontFamily: "'Jost', sans-serif" }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Name
            </label>
            <input
              type="text"
              placeholder="Electronics"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>
          <div>
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Slug
            </label>
            <input
              type="text"
              placeholder="electronics"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              required
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>
          <div>
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Description
            </label>
            <input
              type="text"
              placeholder="Optional"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>
          <div className="md:col-span-3 mt-2">
            <button
              type="submit"
              disabled={submitting}
              className="py-3 px-8 text-[9px] tracking-[0.25em] uppercase transition-colors duration-150 disabled:opacity-40"
              style={{
                background: 'var(--gold)',
                color: 'var(--bg)',
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                border: 'none',
                cursor: submitting ? 'wait' : 'pointer',
              }}
              onMouseEnter={(e: any) => { if (!submitting) e.currentTarget.style.background = 'var(--gold-light)'; }}
              onMouseLeave={(e: any) => { if (!submitting) e.currentTarget.style.background = 'var(--gold)'; }}
            >
              {submitting ? 'Creating...' : 'Create Category'}
            </button>
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="overflow-hidden" style={{ border: '1px solid var(--border)' }}>
        <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
          <thead style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
            <tr>
              {['Name', 'Slug', 'Description', 'Status'].map((h) => (
                <th key={h} className={th} style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-5 py-12 text-center text-[9px] tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)', fontFamily: "'IBM Plex Mono', monospace" }}>
                  Loading...
                </td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-12 text-center text-xs" style={{ color: 'var(--text-muted)', fontFamily: "'Jost', sans-serif" }}>
                  No categories yet.
                </td>
              </tr>
            ) : (
              categories.map((cat, i) => (
                <tr key={cat._id} style={{ borderBottom: i < categories.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                  <td className={td}>
                    <span style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text)', fontSize: '0.875rem' }}>{cat.name}</span>
                  </td>
                  <td className={td}>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)', fontSize: '0.8125rem' }}>{cat.slug}</span>
                  </td>
                  <td className={td}>
                    <span style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontSize: '0.8125rem' }}>{cat.description || '—'}</span>
                  </td>
                  <td className={td}>
                    <span
                      className="text-[9px] tracking-[0.1em] uppercase px-2.5 py-1"
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        color: cat.isActive ? 'var(--success)' : 'var(--danger)',
                        border: `1px solid ${cat.isActive ? 'var(--success)' : 'var(--danger)'}`,
                        opacity: 0.85,
                      }}
                    >
                      {cat.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

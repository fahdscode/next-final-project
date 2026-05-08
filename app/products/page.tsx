'use client';

import React, { useState, useEffect } from 'react';
import ProductCard from '@/components/features/product/ProductCard';

export default function ProductListing() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({ q: '', category: '', minPrice: '', maxPrice: '' });

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const query = new URLSearchParams(filters).toString();
        const res = await fetch(`/api/products?${query}`);
        if (!res.ok) throw new Error(`Failed to load products (${res.status})`);
        const data = await res.json();
        setProducts(data);
      } catch (err: any) {
        setError(err.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [filters]);

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div
        className="px-6 md:px-16 pt-16 pb-12"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div
            className="text-[10px] tracking-[0.25em] uppercase mb-4"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            Collection — {new Date().getFullYear()}
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                fontWeight: 300,
                color: 'var(--text)',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              The Collection
            </h1>

            {/* Search */}
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Search..."
                className="text-sm px-4 py-2.5 w-56 transition-colors duration-200"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  fontFamily: "'Jost', sans-serif",
                  outline: 'none',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
                onChange={(e) => setFilters({ ...filters, q: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        {error ? (
          <div
            className="text-center py-24 text-sm"
            style={{ color: 'var(--danger)', fontFamily: "'Jost', sans-serif" }}
          >
            {error}
          </div>
        ) : loading ? (
          <>
            <div
              className="text-[10px] tracking-[0.2em] uppercase mb-10"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
            >
              Loading...
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex flex-col gap-4">
                  <div className="skeleton w-full" style={{ aspectRatio: '3/4' }} />
                  <div className="skeleton h-4 w-2/3" />
                  <div className="skeleton h-3 w-1/3" />
                  <div className="skeleton h-10 w-full" />
                </div>
              ))}
            </div>
          </>
        ) : products.length > 0 ? (
          <>
            <div
              className="text-[10px] tracking-[0.2em] uppercase mb-10"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
            >
              {products.length} Pieces
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
              {products.map((product: any) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div
            className="text-center py-24 text-sm"
            style={{ color: 'var(--text-muted)', fontFamily: "'Jost', sans-serif" }}
          >
            No products found.
          </div>
        )}
      </div>
    </div>
  );
}

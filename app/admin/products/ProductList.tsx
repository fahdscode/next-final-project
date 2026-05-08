'use client';

import React, { useState, useEffect } from 'react';

interface Product {
  _id: string;
  name: string;
  price: number;
  stock: number;
  category: { name: string };
  isActive: boolean;
  isFeatured: boolean;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/products')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to fetch products');
        return r.json();
      })
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const th = 'text-[9px] tracking-[0.2em] uppercase px-5 py-3 text-left';
  const td = 'px-5 py-4';

  if (loading) {
    return (
      <div className="py-12 text-center text-[9px] tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)', fontFamily: "'IBM Plex Mono', monospace" }}>
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center text-xs" style={{ color: 'var(--danger)', fontFamily: "'Jost', sans-serif" }}>
        {error}
      </div>
    );
  }

  return (
    <div className="overflow-hidden" style={{ border: '1px solid var(--border)' }}>
      <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
        <thead style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
          <tr>
            {['Product', 'Category', 'Price', 'Stock', 'Status', 'Featured'].map((h) => (
              <th
                key={h}
                className={th}
                style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="px-5 py-12 text-center text-xs"
                style={{ color: 'var(--text-muted)', fontFamily: "'Jost', sans-serif" }}
              >
                No products found.
              </td>
            </tr>
          ) : (
            products.map((product, i) => (
              <tr
                key={product._id}
                style={{
                  borderBottom: i < products.length - 1 ? '1px solid var(--border-light)' : 'none',
                }}
              >
                <td className={td}>
                  <span style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text)', fontSize: '0.875rem' }}>
                    {product.name}
                  </span>
                </td>
                <td className={td}>
                  <span style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                    {product.category?.name || '—'}
                  </span>
                </td>
                <td className={td}>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '0.8125rem' }}>
                    ${product.price.toFixed(2)}
                  </span>
                </td>
                <td className={td}>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                    {product.stock}
                  </span>
                </td>
                <td className={td}>
                  <span
                    className="text-[9px] tracking-[0.1em] uppercase px-2.5 py-1"
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      color: product.isActive ? 'var(--success)' : 'var(--danger)',
                      border: `1px solid ${product.isActive ? 'var(--success)' : 'var(--danger)'}`,
                      opacity: 0.85,
                    }}
                  >
                    {product.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className={td + ' text-center'}>
                  <span style={{ color: product.isFeatured ? 'var(--gold)' : 'var(--text-subtle)' }}>
                    {product.isFeatured ? '◈' : '◻'}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

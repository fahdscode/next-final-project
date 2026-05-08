'use client';

import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductList from './ProductList';

export default function AdminProductsPage() {
  const [showForm, setShowForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleProductCreated = () => {
    setShowForm(false);
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="px-8 py-10" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div
        className="flex items-end justify-between mb-10"
        style={{ borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}
      >
        <div>
          <div
            className="text-[9px] tracking-[0.25em] uppercase mb-2"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            Inventory
          </div>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '2.5rem',
              fontWeight: 300,
              color: 'var(--text)',
            }}
          >
            Products
          </h1>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="py-2.5 px-6 text-[9px] tracking-[0.2em] uppercase transition-all duration-150"
          style={{
            background: showForm ? 'transparent' : 'var(--gold)',
            color: showForm ? 'var(--text-muted)' : 'var(--bg)',
            border: `1px solid ${showForm ? 'var(--border)' : 'var(--gold)'}`,
            fontFamily: "'Jost', sans-serif",
            fontWeight: 500,
            cursor: 'pointer',
          }}
          onMouseEnter={(e: any) => {
            if (!showForm) e.currentTarget.style.background = 'var(--gold-light)';
          }}
          onMouseLeave={(e: any) => {
            if (!showForm) e.currentTarget.style.background = 'var(--gold)';
          }}
        >
          {showForm ? 'Cancel' : '+ Add Product'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="mb-10">
          <ProductForm onProductCreated={handleProductCreated} />
        </div>
      )}

      {/* List */}
      <div>
        <p
          className="text-[9px] tracking-[0.25em] uppercase mb-5"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Current Inventory
        </p>
        <ProductList key={refreshKey} />
      </div>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: { _id: string; name: string } | null;
  images: string[];
  isActive: boolean;
}

const PLACEHOLDER = 'https://via.placeholder.com/600x800/111111/5a5754?text=·';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useCartStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/products/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product._id,
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images?.[0] || PLACEHOLDER,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'var(--bg)' }}
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Loading...
        </span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-6"
        style={{ background: 'var(--bg)' }}
      >
        <p style={{ color: 'var(--danger)', fontFamily: "'Jost', sans-serif", fontSize: '0.875rem' }}>
          {error || 'Product not found'}
        </p>
        <button
          onClick={() => router.back()}
          className="text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 hover:text-[var(--gold)]"
          style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
        >
          ← Back
        </button>
      </div>
    );
  }

  const mainImage = product.images?.[0] || PLACEHOLDER;
  const canBuy = product.stock > 0;

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Breadcrumb bar */}
      <div
        className="px-6 md:px-16 py-5"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <button
          onClick={() => router.back()}
          className="text-[10px] tracking-[0.2em] uppercase flex items-center gap-2 transition-colors duration-200 hover:text-[var(--gold)]"
          style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
        >
          ← Collection
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* Image */}
          <div className="overflow-hidden" style={{ aspectRatio: '3/4' }}>
            <img
              src={mainImage}
              alt={product.name}
              onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center gap-8 py-4">
            {product.category && (
              <div
                className="text-[10px] tracking-[0.3em] uppercase"
                style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
              >
                {product.category.name}
              </div>
            )}

            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 300,
                color: 'var(--text)',
                lineHeight: 1.05,
              }}
            >
              {product.name}
            </h1>

            <div className="gold-rule w-20" />

            <div
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '1.875rem',
                color: 'var(--text)',
                letterSpacing: '-0.01em',
              }}
            >
              ${product.price.toFixed(2)}
            </div>

            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                color: 'var(--text-muted)',
                fontWeight: 300,
                lineHeight: 1.85,
                fontSize: '0.9375rem',
              }}
            >
              {product.description}
            </p>

            <div
              className="text-[10px] tracking-[0.2em] uppercase"
              style={{
                fontFamily: "'Jost', sans-serif",
                color: canBuy ? 'var(--success)' : 'var(--danger)',
              }}
            >
              {canBuy ? `${product.stock} In Stock` : 'Out of Stock'}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!canBuy}
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              className="py-4 text-[10px] tracking-[0.3em] uppercase transition-all duration-200"
              style={{
                background: added ? 'var(--gold)' : btnHovered && canBuy ? 'var(--gold)' : 'transparent',
                color: added ? 'var(--bg)' : btnHovered && canBuy ? 'var(--bg)' : canBuy ? 'var(--text)' : 'var(--text-subtle)',
                border: `1px solid ${added ? 'var(--gold)' : btnHovered && canBuy ? 'var(--gold)' : canBuy ? 'var(--text-muted)' : 'var(--border)'}`,
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                cursor: canBuy ? 'pointer' : 'not-allowed',
              }}
            >
              {added ? '✓ Added to Bag' : !canBuy ? 'Out of Stock' : 'Add to Bag'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    price: number;
    images?: string[];
    category: any;
  };
}

const PLACEHOLDER = 'https://via.placeholder.com/400x520/111111/5a5754?text=·';

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const mainImage = product.images?.[0] || PLACEHOLDER;
  const [added, setAdded] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: product._id,
      productId: product._id,
      name: product.name,
      price: product.price,
      image: mainImage,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="group flex flex-col" style={{ fontFamily: "'Jost', sans-serif" }}>
      {/* Image */}
      <Link href={`/products/${product._id}`} className="block relative overflow-hidden mb-4" style={{ aspectRatio: '3/4' }}>
        <img
          src={mainImage}
          alt={product.name}
          onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Category tag */}
        <div
          className="absolute top-3 left-3 text-[9px] tracking-[0.25em] uppercase px-2 py-1"
          style={{ background: 'rgba(8,8,8,0.85)', color: 'var(--text-muted)' }}
        >
          {product.category?.name || 'Collection'}
        </div>

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-end justify-center pb-5 transition-opacity duration-400"
          style={{
            background: 'linear-gradient(to top, rgba(8,8,8,0.75) 0%, transparent 55%)',
            opacity: 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '0')}
        >
          <span
            className="text-[9px] tracking-[0.35em] uppercase"
            style={{ color: 'var(--gold)' }}
          >
            View Details
          </span>
        </div>
      </Link>

      {/* Info */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3
          className="text-sm leading-snug font-light flex-1"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: 'var(--text)', fontSize: '1rem' }}
        >
          {product.name}
        </h3>
        <span
          className="text-sm shrink-0 tabular-nums"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '0.875rem' }}
        >
          ${product.price.toFixed(2)}
        </span>
      </div>

      <button
        onClick={handleAddToCart}
        onMouseEnter={() => setBtnHovered(true)}
        onMouseLeave={() => setBtnHovered(false)}
        className="w-full py-3 text-[9px] tracking-[0.25em] uppercase transition-all duration-200"
        style={{
          background: added ? 'var(--gold)' : btnHovered ? 'transparent' : 'transparent',
          color: added ? 'var(--bg)' : btnHovered ? 'var(--gold)' : 'var(--text-muted)',
          border: `1px solid ${added ? 'var(--gold)' : btnHovered ? 'var(--gold)' : 'var(--border)'}`,
          fontFamily: "'Jost', sans-serif",
          fontWeight: 500,
          cursor: 'pointer',
        }}
      >
        {added ? '✓ Added to Bag' : 'Add to Bag'}
      </button>
    </div>
  );
}

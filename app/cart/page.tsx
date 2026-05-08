'use client';

import React from 'react';
import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-10"
        style={{ background: 'var(--bg)' }}
      >
        <div
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '6rem',
            color: 'var(--text-subtle)',
            fontWeight: 300,
            lineHeight: 1,
          }}
        >
          ∅
        </div>
        <div className="text-center">
          <h2
            className="mb-3"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '2.25rem',
              fontWeight: 300,
              color: 'var(--text)',
            }}
          >
            Your Bag is Empty
          </h2>
          <p
            className="mb-10 text-sm"
            style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
          >
            Discover our collection and add something beautiful.
          </p>
          <Link
            href="/products"
            className="inline-block py-3.5 px-10 text-[10px] tracking-[0.3em] uppercase transition-all duration-200"
            style={{
              border: '1px solid var(--gold)',
              color: 'var(--gold)',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 500,
            }}
            onMouseEnter={(e: any) => {
              e.currentTarget.style.background = 'var(--gold)';
              e.currentTarget.style.color = 'var(--bg)';
            }}
            onMouseLeave={(e: any) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--gold)';
            }}
          >
            Explore Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div
        className="px-6 md:px-16 pt-16 pb-10"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div
            className="text-[10px] tracking-[0.25em] uppercase mb-3"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            Your Bag
          </div>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              fontWeight: 300,
              color: 'var(--text)',
              lineHeight: 1,
            }}
          >
            Shopping Bag
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Items */}
          <div className="lg:col-span-2">
            {/* Table head */}
            <div
              className="grid grid-cols-12 gap-4 pb-4 mb-1"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              {['Product', 'Qty', 'Price', ''].map((h, i) => (
                <div
                  key={i}
                  className={`text-[9px] tracking-[0.25em] uppercase ${i === 1 ? 'col-span-2 text-center' : i === 2 ? 'col-span-3 text-right' : i === 3 ? 'col-span-1' : 'col-span-6'}`}
                  style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
                >
                  {h}
                </div>
              ))}
            </div>

            {/* Rows */}
            {items.map((item) => (
              <div
                key={item.productId}
                className="grid grid-cols-12 gap-4 py-6 items-center"
                style={{ borderBottom: '1px solid var(--border-light)' }}
              >
                {/* Product */}
                <div className="col-span-6 flex items-center gap-4">
                  <div
                    className="shrink-0 overflow-hidden"
                    style={{ width: '56px', height: '72px', background: 'var(--surface)' }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p
                    className="text-sm leading-snug"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: 'var(--text)', fontSize: '1rem' }}
                  >
                    {item.name}
                  </p>
                </div>

                {/* Qty */}
                <div className="col-span-2 flex items-center justify-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className="w-6 text-center transition-colors duration-150 hover:text-[var(--gold)]"
                    style={{ color: 'var(--text-muted)', fontSize: '1.125rem', fontFamily: "'Jost', sans-serif" }}
                  >
                    −
                  </button>
                  <span
                    style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '0.8125rem' }}
                  >
                    {String(item.quantity).padStart(2, '0')}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="w-6 text-center transition-colors duration-150 hover:text-[var(--gold)]"
                    style={{ color: 'var(--text-muted)', fontSize: '1.125rem', fontFamily: "'Jost', sans-serif" }}
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <div className="col-span-3 text-right">
                  <span
                    style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '0.9375rem' }}
                  >
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>

                {/* Remove */}
                <div className="col-span-1 flex justify-end">
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="transition-colors duration-150 hover:text-[var(--danger)]"
                    style={{ color: 'var(--text-muted)', fontSize: '1.25rem', lineHeight: 1 }}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}

            <div className="mt-6">
              <button
                onClick={clearCart}
                className="text-[9px] tracking-[0.2em] uppercase transition-colors duration-150 hover:text-[var(--danger)]"
                style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
              >
                Clear Bag
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div
              className="p-8"
              style={{ border: '1px solid var(--border)' }}
            >
              <h2
                className="mb-8"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.625rem',
                  fontWeight: 300,
                  color: 'var(--text)',
                }}
              >
                Order Summary
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center">
                  <span
                    className="text-xs"
                    style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
                  >
                    Subtotal
                  </span>
                  <span
                    style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '0.9375rem' }}
                  >
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span
                    className="text-xs"
                    style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
                  >
                    Shipping
                  </span>
                  <span
                    className="text-[9px] tracking-[0.15em] uppercase"
                    style={{ fontFamily: "'Jost', sans-serif", color: 'var(--success)' }}
                  >
                    Complimentary
                  </span>
                </div>
              </div>

              <div
                className="flex justify-between items-center pt-6 mb-8"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                <span
                  className="text-xs tracking-[0.1em] uppercase"
                  style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text)' }}
                >
                  Total
                </span>
                <span
                  style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '1.375rem' }}
                >
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="block w-full py-4 text-[10px] tracking-[0.3em] uppercase text-center transition-colors duration-200"
                style={{
                  background: 'var(--gold)',
                  color: 'var(--bg)',
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 500,
                }}
                onMouseEnter={(e: any) => (e.currentTarget.style.background = 'var(--gold-light)')}
                onMouseLeave={(e: any) => (e.currentTarget.style.background = 'var(--gold)')}
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

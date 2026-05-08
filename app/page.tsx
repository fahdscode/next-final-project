import React from 'react';
import Link from 'next/link';
import ProductCard from '@/components/features/product/ProductCard';
import db from '@/lib/db';
import Product from '@/models/Product';

async function getFeaturedProducts() {
  try {
    await (db as any).connect();
    const products = await Product.find({ isActive: true }).limit(4).lean();
    return products.map((product: any) => ({
      ...product,
      _id: product._id.toString(),
      category: product.category
        ? {
            _id: product.category._id?.toString?.() || product.category._id,
            name: product.category.name,
          }
        : null,
      images: product.images || [],
    }));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div style={{ background: 'var(--bg)' }}>
      {/* ─── Hero ─── */}
      <section
        className="relative min-h-screen flex flex-col justify-end px-6 md:px-16 pb-20 pt-28 overflow-hidden"
      >
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            opacity: 0.35,
          }}
        />

        {/* Large background number */}
        <div
          className="absolute right-0 bottom-0 select-none pointer-events-none leading-none"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(14rem, 35vw, 36rem)',
            fontWeight: 300,
            color: 'var(--surface)',
            lineHeight: 0.85,
          }}
        >
          01
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div
            className="text-[10px] tracking-[0.25em] uppercase mb-8"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            001 — Curated Excellence
          </div>

          <h1
            className="mb-10"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(4rem, 13vw, 12rem)',
              fontWeight: 300,
              lineHeight: 0.88,
              color: 'var(--text)',
              letterSpacing: '-0.025em',
            }}
          >
            Premium
            <br />
            <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Collection</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p
              className="max-w-sm text-sm leading-relaxed"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
            >
              An unparalleled selection of products, curated for those who demand nothing less than the best.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-3 group text-[11px] tracking-[0.3em] uppercase transition-colors duration-200 hover:text-[var(--gold)]"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text)', fontWeight: 500 }}
            >
              Explore Collection
              <span style={{ color: 'var(--gold)' }}>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="mx-6 md:mx-16 gold-rule-center" />

      {/* ─── Featured Products ─── */}
      <section className="px-6 md:px-16 py-24 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div
              className="text-[10px] tracking-[0.25em] uppercase mb-3"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
            >
              002 — Featured
            </div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                fontWeight: 300,
                color: 'var(--text)',
                lineHeight: 1,
              }}
            >
              New Arrivals
            </h2>
          </div>
          <Link
            href="/products"
            className="text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 hover:text-[var(--gold)]"
            style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
          >
            View All →
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
            {featuredProducts.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-20 text-sm"
            style={{ color: 'var(--text-muted)', fontFamily: "'Jost', sans-serif" }}
          >
            No products available yet.
          </div>
        )}
      </section>

      {/* ─── Features strip ─── */}
      <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Swift Delivery',
                desc: 'Every order dispatched within 48 hours, tracked to your door.',
              },
              {
                num: '02',
                title: 'Secure Payment',
                desc: 'PayPal-protected transactions with end-to-end encryption.',
              },
              {
                num: '03',
                title: 'Expert Support',
                desc: 'Our team is available around the clock for any question.',
              },
            ].map((f, i) => (
              <div
                key={i}
                className="py-16 px-0 md:px-10"
                style={{ borderRight: i < 2 ? '1px solid var(--border)' : 'none' }}
              >
                <div
                  className="text-[10px] tracking-[0.25em] uppercase mb-5"
                  style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--gold)' }}
                >
                  {f.num}
                </div>
                <h3
                  className="mb-3"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '1.5rem',
                    fontWeight: 400,
                    color: 'var(--text)',
                  }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

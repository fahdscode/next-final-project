'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';

function SuccessContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCartStore();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    const mongoOrderId = sessionStorage.getItem('mongoOrderId');

    if (!token || !mongoOrderId) {
      setErrorMsg('Missing payment information. Please try again.');
      setStatus('error');
      return;
    }

    fetch('/api/paypal/capture-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderID: token, mongoOrderId }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.ok && data.success) {
          clearCart();
          sessionStorage.removeItem('mongoOrderId');
          setStatus('success');
        } else {
          setErrorMsg(data.error || 'Payment capture failed.');
          setStatus('error');
        }
      })
      .catch(() => {
        setErrorMsg('Network error while capturing payment.');
        setStatus('error');
      });
  }, [searchParams, clearCart]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <span
          className="text-[10px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Confirming Payment...
        </span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-10 px-6"
        style={{ background: 'var(--bg)' }}
      >
        <div
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '5rem',
            color: 'var(--danger)',
            fontWeight: 300,
            lineHeight: 1,
          }}
        >
          ×
        </div>
        <div className="text-center">
          <h1
            className="mb-3"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '2.5rem',
              fontWeight: 300,
              color: 'var(--text)',
            }}
          >
            Payment Failed
          </h1>
          <p
            className="mb-10 text-sm"
            style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
          >
            {errorMsg}
          </p>
          <Link
            href="/cart"
            className="inline-block py-3.5 px-10 text-[10px] tracking-[0.3em] uppercase transition-all duration-200"
            style={{
              border: '1px solid var(--gold)',
              color: 'var(--gold)',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 500,
            }}
            onMouseEnter={(e: any) => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = 'var(--bg)'; }}
            onMouseLeave={(e: any) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gold)'; }}
          >
            Back to Bag
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-12 px-6"
      style={{ background: 'var(--bg)' }}
    >
      <div
        className="flex items-center justify-center"
        style={{ width: '80px', height: '80px', border: '1px solid var(--gold)' }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <div className="text-center max-w-md">
        <div
          className="text-[10px] tracking-[0.25em] uppercase mb-4"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Order Confirmed
        </div>
        <h1
          className="mb-4"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            fontWeight: 300,
            color: 'var(--text)',
          }}
        >
          Thank You
        </h1>
        <p
          className="mb-10 text-sm leading-relaxed"
          style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)', fontWeight: 300 }}
        >
          Your payment was successful and your order is being processed. You will receive a confirmation shortly.
        </p>
        <Link
          href="/products"
          className="inline-block py-3.5 px-10 text-[10px] tracking-[0.3em] uppercase transition-all duration-200"
          style={{
            background: 'var(--gold)',
            color: 'var(--bg)',
            fontFamily: "'Jost', sans-serif",
            fontWeight: 500,
          }}
          onMouseEnter={(e: any) => (e.currentTarget.style.background = 'var(--gold-light)')}
          onMouseLeave={(e: any) => (e.currentTarget.style.background = 'var(--gold)')}
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <span
          className="text-[10px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Confirming Payment...
        </span>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}

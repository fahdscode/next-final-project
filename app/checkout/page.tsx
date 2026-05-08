'use client';

import React, { useState, useEffect } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { items, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me', { method: 'POST' })
      .then((res) => {
        if (!res.ok) router.replace('/login');
        else setAuthChecked(true);
      })
      .catch(() => router.replace('/login'));
  }, [router]);

  const handlePayPalPayment = async () => {
    setLoading(true);
    try {
      const orderResponse = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          totalAmount: totalPrice,
          shippingAddress: { street: '123 Main St', city: 'New York', country: 'USA', zipCode: '10001' },
        }),
      });

      const orderData = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(orderData.error || 'Order creation failed');

      const paypalResponse = await fetch('/api/paypal/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: orderData.orderId }),
      });

      const paypalData = await paypalResponse.json();
      if (!paypalResponse.ok) throw new Error(paypalData.error || 'PayPal order creation failed');

      sessionStorage.setItem('mongoOrderId', orderData.orderId);

      const approveLink = paypalData.links?.find((l: any) => l.rel === 'approve');
      if (!approveLink?.href) throw new Error('PayPal approval link not found');
      window.location.href = approveLink.href;
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!authChecked) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'var(--bg)' }}
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
        >
          Verifying...
        </span>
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
        <div className="max-w-3xl mx-auto">
          <div
            className="text-[10px] tracking-[0.25em] uppercase mb-3"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
          >
            Final Step
          </div>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 300,
              color: 'var(--text)',
              lineHeight: 1,
            }}
          >
            Checkout
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Order summary */}
          <div>
            <h2
              className="mb-8 text-[10px] tracking-[0.25em] uppercase"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
            >
              Your Items
            </h2>
            <div className="space-y-4 mb-8">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-4"
                  style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem' }}
                >
                  <div
                    className="shrink-0 overflow-hidden"
                    style={{ width: '48px', height: '60px', background: 'var(--surface)' }}
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm truncate"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: 'var(--text)', fontSize: '0.9375rem' }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
                    >
                      ×{item.quantity}
                    </p>
                  </div>
                  <span
                    style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '0.875rem' }}
                  >
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="flex justify-between items-center pt-4"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <span
                className="text-xs tracking-[0.1em] uppercase"
                style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text)' }}
              >
                Total
              </span>
              <span
                style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '1.25rem' }}
              >
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Payment */}
          <div>
            <h2
              className="mb-8 text-[10px] tracking-[0.25em] uppercase"
              style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}
            >
              Payment
            </h2>

            {/* PayPal option */}
            <div
              className="p-5 mb-8 flex items-center gap-4"
              style={{ border: '1px solid var(--gold)', background: 'rgba(200,169,110,0.04)' }}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: 'var(--gold)', boxShadow: '0 0 0 3px rgba(200,169,110,0.2)' }}
              />
              <div>
                <p
                  className="text-sm font-medium"
                  style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text)' }}
                >
                  PayPal
                </p>
                <p
                  className="text-[10px] tracking-[0.1em] uppercase mt-0.5"
                  style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--gold)' }}
                >
                  Sandbox Mode
                </p>
              </div>
            </div>

            <div
              className="mb-8 p-4 text-xs leading-relaxed"
              style={{
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
              }}
            >
              You will be redirected to PayPal to complete your payment securely. Return here once confirmed.
            </div>

            <button
              onClick={handlePayPalPayment}
              disabled={loading}
              className="w-full py-4 text-[10px] tracking-[0.3em] uppercase transition-all duration-200 disabled:opacity-40"
              style={{
                background: loading ? 'var(--gold-dim)' : 'var(--gold)',
                color: 'var(--bg)',
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                border: 'none',
                cursor: loading ? 'wait' : 'pointer',
              }}
              onMouseEnter={(e: any) => { if (!loading) e.currentTarget.style.background = 'var(--gold-light)'; }}
              onMouseLeave={(e: any) => { if (!loading) e.currentTarget.style.background = 'var(--gold)'; }}
            >
              {loading ? 'Processing...' : `Pay $${totalPrice.toFixed(2)} with PayPal`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

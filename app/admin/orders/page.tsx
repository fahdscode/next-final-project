'use client';

import React, { useState, useEffect } from 'react';

interface Order {
  _id: string;
  user: { name: string; email: string } | null;
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  itemCount: number;
  createdAt: string;
}

const paymentColor: Record<string, string> = {
  pending: 'var(--gold)',
  completed: 'var(--success)',
  failed: 'var(--danger)',
  refunded: 'var(--text-muted)',
};

const orderColor: Record<string, string> = {
  processing: 'var(--gold)',
  shipped: '#7B9FE0',
  delivered: 'var(--success)',
  cancelled: 'var(--danger)',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/orders')
      .then(async (r) => {
        if (!r.ok) throw new Error('Failed to load orders');
        return r.json();
      })
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const th = 'text-[9px] tracking-[0.2em] uppercase px-5 py-3 text-left';
  const td = 'px-5 py-4';

  return (
    <div className="px-8 py-10" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="mb-10" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
        <div className="text-[9px] tracking-[0.25em] uppercase mb-2" style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}>
          Transactions
        </div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '2.5rem', fontWeight: 300, color: 'var(--text)' }}>
          Orders
        </h1>
      </div>

      {error && (
        <div className="px-4 py-3 mb-6 text-xs" style={{ border: '1px solid var(--danger)', color: 'var(--danger)', fontFamily: "'Jost', sans-serif" }}>
          {error}
        </div>
      )}

      <div className="overflow-x-auto" style={{ border: '1px solid var(--border)' }}>
        <table className="w-full text-left" style={{ borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
            <tr>
              {['Order ID', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date'].map((h) => (
                <th key={h} className={th} style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-[9px] tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)', fontFamily: "'IBM Plex Mono', monospace" }}>
                  Loading...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-xs" style={{ color: 'var(--text-muted)', fontFamily: "'Jost', sans-serif" }}>
                  No orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order, i) => (
                <tr key={order._id} style={{ borderBottom: i < orders.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                  <td className={td}>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                      ...{order._id.slice(-8)}
                    </span>
                  </td>
                  <td className={td}>
                    {order.user ? (
                      <div>
                        <p style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text)', fontSize: '0.875rem' }}>{order.user.name}</p>
                        <p style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)', fontSize: '0.75rem' }}>{order.user.email}</p>
                      </div>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>—</span>
                    )}
                  </td>
                  <td className={td}>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                      {order.itemCount}
                    </span>
                  </td>
                  <td className={td}>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text)', fontSize: '0.9375rem' }}>
                      ${order.totalAmount.toFixed(2)}
                    </span>
                  </td>
                  <td className={td}>
                    <span
                      className="text-[9px] tracking-[0.1em] uppercase px-2.5 py-1"
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        color: paymentColor[order.paymentStatus] || 'var(--text-muted)',
                        border: `1px solid ${paymentColor[order.paymentStatus] || 'var(--border)'}`,
                        opacity: 0.85,
                      }}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className={td}>
                    <span
                      className="text-[9px] tracking-[0.1em] uppercase px-2.5 py-1"
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        color: orderColor[order.orderStatus] || 'var(--text-muted)',
                        border: `1px solid ${orderColor[order.orderStatus] || 'var(--border)'}`,
                        opacity: 0.85,
                      }}
                    >
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className={td}>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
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

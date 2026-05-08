'use client';

import React, { useState, useEffect } from 'react';
import { productValidation } from '@/validators/product.validator';

interface Category {
  _id: string;
  name: string;
}

const inputStyle = {
  background: 'var(--surface-2)',
  border: '1px solid var(--border)',
  color: 'var(--text)',
  fontFamily: "'Jost', sans-serif",
  fontSize: '0.875rem',
  outline: 'none',
  width: '100%',
  padding: '0.75rem 1rem',
  transition: 'border-color 0.15s',
};

export default function ProductForm({ onProductCreated }: { onProductCreated: () => void }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    images: '',
    isFeatured: false,
    isActive: true,
  });

  useEffect(() => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then(setCategories)
      .catch(console.error);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setLoading(true);

    const payload = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      images: formData.images.split(',').map((img) => img.trim()).filter(Boolean),
    };

    const { error: ve } = productValidation.create.validate(payload);
    if (ve) {
      setError(ve.details[0].message);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || 'Failed to create product');
      }
      setSuccess(true);
      setFormData({ name: '', description: '', price: '', stock: '', category: '', images: '', isFeatured: false, isActive: true });
      onProductCreated();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
      <h2
        className="mb-8 text-[9px] tracking-[0.25em] uppercase"
        style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'var(--text-muted)' }}
      >
        Add New Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name */}
          <div>
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Wireless Headphones"
              required
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              style={{ ...inputStyle, cursor: 'pointer' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <option value="" style={{ background: 'var(--surface)' }}>Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id} style={{ background: 'var(--surface)' }}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Price (USD)
            </label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              required
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Stock Quantity
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              required
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the product..."
              required
              rows={3}
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>

          {/* Images */}
          <div className="md:col-span-2">
            <label className="block text-[9px] tracking-[0.15em] uppercase mb-2" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
              Images (comma-separated URLs)
            </label>
            <input
              type="text"
              name="images"
              value={formData.images}
              onChange={handleChange}
              placeholder="https://example.com/img1.jpg, https://..."
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-6">
            {[
              { name: 'isFeatured', label: 'Featured', checked: formData.isFeatured },
              { name: 'isActive', label: 'Active', checked: formData.isActive },
            ].map((toggle) => (
              <label key={toggle.name} className="flex items-center gap-3 cursor-pointer group">
                <div
                  className="relative"
                  style={{ width: '32px', height: '18px', background: toggle.checked ? 'var(--gold)' : 'var(--border)', transition: 'background 0.15s' }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '2px',
                      left: toggle.checked ? '16px' : '2px',
                      width: '14px',
                      height: '14px',
                      background: toggle.checked ? 'var(--bg)' : 'var(--text-muted)',
                      transition: 'left 0.15s',
                    }}
                  />
                  <input
                    type="checkbox"
                    name={toggle.name}
                    checked={toggle.checked}
                    onChange={handleChange}
                    className="sr-only"
                  />
                </div>
                <span className="text-[9px] tracking-[0.15em] uppercase" style={{ fontFamily: "'Jost', sans-serif", color: 'var(--text-muted)' }}>
                  {toggle.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <div className="px-4 py-3 text-xs" style={{ border: '1px solid var(--danger)', color: 'var(--danger)', fontFamily: "'Jost', sans-serif" }}>
            {error}
          </div>
        )}

        {success && (
          <div className="px-4 py-3 text-xs" style={{ border: '1px solid var(--success)', color: 'var(--success)', fontFamily: "'Jost', sans-serif" }}>
            Product created successfully.
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="py-3 px-8 text-[9px] tracking-[0.25em] uppercase transition-colors duration-150 disabled:opacity-40"
          style={{
            background: 'var(--gold)',
            color: 'var(--bg)',
            fontFamily: "'Jost', sans-serif",
            fontWeight: 500,
            border: 'none',
            cursor: loading ? 'wait' : 'pointer',
          }}
          onMouseEnter={(e: any) => { if (!loading) e.currentTarget.style.background = 'var(--gold-light)'; }}
          onMouseLeave={(e: any) => { if (!loading) e.currentTarget.style.background = 'var(--gold)'; }}
        >
          {loading ? 'Creating...' : 'Create Product'}
        </button>
      </form>
    </div>
  );
}

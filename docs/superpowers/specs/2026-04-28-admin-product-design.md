---
name: Admin and Product Pages Implementation
description: Design specification for the unified admin dashboard and simplified product detail pages.
type: design
date: 2026-04-28
---

# Design Spec: Admin Dashboard & Product Pages

## Context
The project currently has a functioning backend (Mongoose models and API routes) but lacks a comprehensive admin interface and complete product views. The goal is to implement a "Fast-Track" admin suite to manage the store and a simple, high-conversion product detail page.

## 1. Architecture & Layout

### Admin Dashboard (`/admin`)
- **Layout:** Persistent sidebar navigation + main content area.
- **Navigation:**
    - `Dashboard Overview`: Summary statistics (Total Orders, Revenue, Users).
    - `Product Management`: CRUD for products.
    - `Category Management`: CRUD for categories.
    - `Order Management`: Order tracking and status updates.
    - `User Management`: User roles and account status.
- **Security:** All routes protected by `src/lib/admin-guard.ts`.

### Product Pages
- **Product List (`/products`):** Grid of `ProductCard` components with basic sorting.
- **Product Detail (`/products/[id]`):** Simple two-column layout.
    - Left: Product image.
    - Right: Name, price, description, quantity selector, and "Add to Cart" button.

## 2. Components & Data Handling

### Admin CRUD Components
- **Resource Table:** Reusable table with:
    - Column-based display.
    - Edit/Delete actions.
    - Search/filter functionality.
- **Management Form:**
    - **Products:** Name, description, price, and Cloudinary image upload.
    - **Categories:** Category name.
    - **Users:** Email, role, status.
    - **Orders:** Order status dropdown.

### Product Detail Components
- **Image Gallery:** Primary image display.
- **Purchase Section:** Quantity counter $\to$ `useCartStore` (Zustand).

### Error Handling & Feedback
- **Loading:** Skeleton screens for tables and product details.
- **Feedback:** Toast notifications for successful API operations.
- **Errors:** Standardized handling for 403 (Forbidden) and 404 (Not Found) responses.

## 3. Data Flow
- **Frontend $\to$ API:** Next.js client components $\to$ `fetch()` $\to$ `/api/...` routes.
- **State Management:**
    - `zustand`: Global cart state.
    - Local state: Form handling and pagination.

## 4. Verification Plan
- [ ] Verify admin routes are inaccessible to non-admin users.
- [ ] Test Product CRUD (Create, Read, Update, Delete) in admin panel.
- [ ] Verify category management correctly updates product listings.
- [ ] Test "Add to Cart" from product detail page.
- [ ] Verify order status updates in admin panel.

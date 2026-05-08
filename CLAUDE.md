# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server
npm run build    # production build
npm run lint     # ESLint
```

No test suite is configured.

## Stack

- **Next.js 16.2.4** with App Router — read `node_modules/next/dist/docs/` before writing Next.js code; APIs may differ from training data
- **React 19**, **TypeScript** (strict), **Tailwind CSS v4**
- **MongoDB** via Mongoose 9, **Cloudinary** for image storage, **Zustand** for client state, **Joi** for validation, **PayPal** REST API for payments

## Project Layout

```
app/                     # Next.js App Router
  api/                   # Route Handlers (server-only)
    auth/                # login, register, me
    products/            # CRUD + [id]
    categories/
    orders/
    paypal/              # create-order, capture-order
    admin/               # admin-only: users, newsletter
  admin/                 # Admin UI (layout + pages)
  products/, cart/,
  checkout/, login/,
  register/
src/
  components/
    common/              # Navbar, Footer
    features/product/    # ProductCard
  lib/
    db.ts                # Mongoose singleton connection
    auth.ts              # hashPassword, comparePassword, generateToken, verifyToken
    admin-guard.ts       # adminAuth() — returns NextResponse or null
    cloudinary.ts        # pre-configured Cloudinary v2 client
  middleware.ts          # validates auth-token cookie on non-API routes
  models/                # User, Product, Category, Order, Newsletter
  store/                 # useCartStore (persisted), usePayPalStore
  validators/            # Joi schemas: user, product, marketing
```

**Path alias**: `@/*` → `./src/*` (note: `app/` is NOT under `src/`, so import models as `@/models/Product`, but pages live at `app/`).

## Auth Pattern

- Auth is stored in an `httpOnly` cookie named `auth-token` (JWT, 7-day expiry).
- `verifyToken()` returns `{ userId, role }` or `null`.
- Admin-only API routes call `adminAuth(req)` at the top; if it returns a `NextResponse`, return that immediately. If it returns `null`, access is granted.

```ts
const authError = await adminAuth(req);
if (authError) return authError;
```

- The middleware (`src/middleware.ts`) runs on all non-API, non-static routes and clears invalid tokens but does **not** redirect — page-level guards handle redirects.

## API Route Conventions

- Import `db` from `@/lib/db` to ensure the Mongoose connection is initialised (singleton, connects once on import).
- When a model references another via `populate()`, also import the referenced model file (e.g., `import '@/models/Category'`) so Mongoose registers it.
- Serialize ObjectIds to strings before returning JSON — Mongoose documents are not plain objects.

## Environment Variables

| Variable                | Purpose                   |
| ----------------------- | ------------------------- |
| `MONGODB_URI`           | MongoDB connection string |
| `JWT_SECRET`            | JWT signing secret        |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary config         |
| `CLOUDINARY_API_KEY`    | Cloudinary config         |
| `CLOUDINARY_API_SECRET` | Cloudinary config         |
| `PAYPAL_CLIENT_ID`      | PayPal API                |
| `PAYPAL_CLIENT_SECRET`  | PayPal API                |

## Git Configuration

- Never commit with your own identity
- Always use the repo's configured git user for all commits
- Do not add "Co-authored-by: Claude" to any commit messages
- Do not modify git author settings

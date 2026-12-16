# PizzaHub — Pizza Ordering & Delivery Platform

PizzaHub is a role-based pizza ordering platform. Customers browse menus and place orders, vendors (restaurants) publish menu items and manage orders, and admins moderate users, menu items and transactions.

- **Live site:** <https://pizzahub-client-teal.vercel.app>
- **Client repo:** https://github.com/Kazidelwarhossain/pizzahub-client
- **Server repo:** https://github.com/Kazidelwarhossain/pizzahub-server

## Features
- **Customer:** browse, search, filter and sort menu; order with delivery date and address; track and cancel pending orders; order status timeline; dashboard stats
- **Vendor:** add/update/delete menu items with ImgBB image upload; availability toggle; accept/reject orders; Free (3 active items) and Premium (unlimited, badge, featured placement) plans via Stripe
- **Admin:** user management (search, filter, block/unblock); approve/reject/delete menu items; read-only transactions; stats and charts
- Email/password and Google authentication, profile settings, dark/light mode, Framer Motion animations, loading skeletons, toast notifications, custom 404

## Tech Stack
- **Client:** Next.js (App Router), ShadCN UI, Tailwind CSS, Framer Motion, Better Auth, Recharts, Sonner, React Icons
- **Server:** Express.js, MongoDB (native driver), jose (JWT verification), Stripe, CORS, dotenv
- **Services:** Stripe Checkout + webhooks, ImgBB, Google OAuth, Vercel

## Challenge Requirements
**1. Advanced search and sorting** — `GET /menu?search=&category=&location=&sort=&page=&limit=`. The server builds a MongoDB aggregation: `$match` (approved items, case-insensitive escaped regex for name/location, category) → `$sort` (`price_asc`, `price_desc` or newest) → `$skip`/`$limit` (pagination) → `$lookup` (vendor info).

**2. JWT verification** — Better Auth issues a JWT (JWKS endpoint `/api/auth/jwks`). The client sends it as `Authorization: Bearer <token>`. The Express `verifyToken` middleware verifies the signature with `jose`, loads the user from MongoDB, rejects blocked users (403) and attaches `req.user`. `requireRole(...)` then enforces the role (403). Missing/invalid/expired tokens return 401. Ownership is verified before every update/delete.

**3. Professional appearance** — consistent heading/button styles, equal-height cards, responsive layouts, dashboards with sidebar and charts, dark mode.

## Stripe Flow
Vendor clicks *Upgrade to Premium* → server creates a Checkout Session (vendor id taken from the JWT, never from the client) → Stripe Checkout → success/cancel pages. Premium is activated **only** after the signed webhook (`checkout.session.completed`) is verified; `invoice.paid` renews and `customer.subscription.deleted` downgrades. Transactions are stored in the `transactions` collection.

## Environment Variables
**Client (`.env.local`):** `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_API_URL`, `IMGBB_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`

**Server (`.env`):** `MONGODB_URI`, `AUTH_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`

## Installation & Run Locally
```bash
# server
git clone <server-repo-url>
cd pizzahub-server
npm install
# create .env with the variables above
node index.js        # runs on http://localhost:8000

# client
git clone <client-repo-url>
cd pizzahub-client
npm install
# create .env.local with the variables above
npm run dev          # runs on http://localhost:3000
```

## Test Instructions
- Stripe test card: `4242 4242 4242 4242`, any future expiry (e.g. 12/34), any CVC, any postal code
- Admin accounts cannot be created from public sign-up; they are assigned securely with a one-time server script.
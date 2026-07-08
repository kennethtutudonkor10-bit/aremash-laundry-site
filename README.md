# Aremash Laundry : Enterprise Platform

The public site has been refactored from a single landing page into a
state-driven, enterprise-grade web application built on the original stack:
**Semantic HTML5, utility-first Tailwind CSS, and robust vanilla JavaScript.**
No framework and no build step are required.

## Front-end architecture

| File | Role |
|------|------|
| `index.html` | Semantic HTML5 shell, sticky glassmorphism navigation, and the four view mount points. Tailwind is configured inline with the exact Aremash palette. |
| `app.js` | The vanilla state controller. A single lifecycle state machine toggles cleanly between the Marketing, Authentication, Customer Dashboard, and Admin Console views. |
| `images/` | Site imagery referenced by the platform (self-contained, relative paths). |
| `index.legacy-react.html` | The previous React build, preserved as a backup. |

### Portals (state-driven views)

1. **Global Navigation Bar** : sticky, high-density glassmorphism. Renders a
   Guest state (Home, Pricing, About Us, Sign In) or an Authenticated state
   (Dashboard, Schedule Pickup, notification bell, profile avatar dropdown).
   A slide-out drawer covers small viewports.
2. **Authentication View** : centered split-screen card with tabbed Sign In /
   Create Account, floating-label inputs, an SVG password visibility toggle,
   Remember Me, Forgot Password, Google and Facebook placeholders, and inline
   validation.
3. **Customer Dashboard** : subscription summary, available tokens, a live
   five-phase order state machine (Order Confirmed, Courier Dispatched,
   In-Facility Processing, Out for Delivery, Completed Delivery), and an
   order history table with invoice download links.
4. **Admin Console** : operations metrics grid and a live processing queue
   manager whose dropdowns advance each order across the lifecycle.

### Design tokens

- Aremash Blue `#2B6CB0` : structural headers, primary CTAs, active states.
- Aremash Teal `#319795` : notifications, sub-badges, eco-fleet statuses.
- Aremash Gold `#D69E2E` : Elite plans and VIP components only.
- Base canvas `#FAFCFD` with true-black text on white cards.

Icons are inline professional SVGs (no emojis). Tailwind is loaded via the
Play CDN so the site runs with no compilation step; swap in a compiled build
for high-traffic production if a CDN dependency is not desired.

### Demo credentials

`customer@aremash.com` / `password123` (pre-filled on the sign-in form).

---

# Aremash Laundry Site v16 : Cloudflare Worker + Supabase (backend)

## What's New in v16
- Full Cloudflare Worker with API routes (no longer static-only)
- Supabase database integration — all orders, subscriptions, bookings are saved
- Paystack payment processing built into the Worker
- Admin API endpoints to fetch data for the dashboard

## Project Structure
```
aremash-laundry-site-v16/
├── src/
│   └── worker.js         ← Main Worker (API routes + Supabase)
├── assets/               ← Built JS and CSS
├── images/               ← Site images
├── index.html            ← Main React app
└── wrangler.toml         ← Cloudflare Worker config
```

## API Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | /api/initialize-payment | Start Paystack payment |
| POST | /api/verify-payment | Verify payment + save to Supabase |
| POST | /api/save-booking | Save pickup booking to Supabase |
| GET  | /api/orders | Get all orders (admin) |
| GET  | /api/subscriptions | Get all subscriptions (admin) |
| GET  | /api/bookings | Get all bookings (admin) |

## Deploy Steps

### Step 1 — Install Wrangler
```bash
npm install -g wrangler
wrangler login
```

### Step 2 — Deploy
```bash
cd aremash-laundry-site-v16
wrangler deploy
```

### Step 3 — Add Environment Variables in Cloudflare Dashboard
Go to: Workers & Pages → aremash-laundry-site-v16 → Settings → Variables and Secrets

Add these (click Encrypt for secret keys):
- `PAYSTACK_SECRET_KEY`  → your Paystack secret key (sk_live_...)
- `SUPABASE_URL`         → https://jysprabkzxqetxwbnzys.supabase.co
- `SUPABASE_SERVICE_KEY` → your Supabase service_role key

### Step 4 — Create Supabase Tables
Run this SQL in Supabase → SQL Editor:

```sql
create table orders (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  customer_name text,
  customer_email text,
  customer_phone text,
  pickup_address text,
  order_summary text,
  total_amount numeric,
  paystack_reference text,
  payment_status text default 'pending'
);

create table subscriptions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  customer_name text,
  customer_email text,
  customer_phone text,
  plan_name text,
  plan_price numeric,
  paystack_reference text,
  payment_status text default 'active'
);

create table bookings (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  customer_name text,
  customer_phone text,
  pickup_address text,
  service_type text,
  pickup_date text,
  pickup_time text,
  notes text,
  status text default 'pending'
);
```

## Supabase Tables Summary
| Table | Filled When |
|-------|-------------|
| orders | Customer pays for standalone items via Paystack |
| subscriptions | Customer pays for a monthly plan via Paystack |
| bookings | Customer submits a pickup booking form |

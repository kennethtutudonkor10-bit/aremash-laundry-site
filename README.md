# Aremash Laundry Site v16 — Cloudflare Worker + Supabase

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

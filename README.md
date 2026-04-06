# InsurLeads — Insurance Lead Marketplace Platform

A full-featured lead-selling marketplace and CRM dashboard for insurance agents, built with Next.js, Fluent UI v9, Supabase, and Stripe.

## Tech Stack

- **Frontend:** Next.js 16 (App Router, React 19)
- **UI:** Microsoft Fluent UI v9 + Tailwind CSS
- **Backend:** Supabase (Auth, Database, Row Level Security)
- **Payments:** Stripe Checkout + Webhooks
- **Charts:** Recharts
- **State:** Zustand
- **Hosting:** Vercel-ready

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your credentials:

```bash
cp .env.local.example .env.local
```

Required variables:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_...`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_test_...`) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `NEXT_PUBLIC_APP_URL` | Your app URL (e.g. `http://localhost:3000`) |

### 3. Set up the database

Run the SQL schema in your Supabase SQL editor:

```
supabase/schema.sql
```

This creates all tables, indexes, RLS policies, and triggers.

### 4. Configure Supabase Auth

In your Supabase dashboard:
- Enable email/password auth
- Add your app URL to the redirect allow list
- Configure email templates as needed

### 5. Configure Stripe Webhooks

Point your Stripe webhook to:

```
https://your-domain.com/api/stripe/webhook
```

Events to listen for:
- `checkout.session.completed`
- `checkout.session.expired`

### 6. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── (public)/          # Public pages (pricing, contact, terms, privacy)
│   ├── (auth)/            # Auth pages (login, signup, reset-password)
│   ├── (dashboard)/       # Agent portal (dashboard, leads, orders, billing, settings)
│   ├── (admin)/           # Admin portal (overview, orders, leads, agents, integrations, analytics)
│   ├── api/               # API routes (auth, leads, stripe)
│   ├── layout.tsx         # Root layout with Fluent UI Provider
│   └── page.tsx           # Landing page
├── components/
│   ├── auth/              # Auth provider, shared auth styles
│   ├── layout/            # Header, footer, sidebar
│   └── ui/                # Reusable components (StatCard, StatusBadge, etc.)
├── lib/
│   ├── supabase/          # Supabase client (browser, server, middleware)
│   └── stripe.ts          # Stripe config and pricing
├── store/                 # Zustand state management
└── types/                 # TypeScript type definitions
```

## Routes

### Public
| Route | Page |
|---|---|
| `/` | Landing page |
| `/pricing` | Pricing page |
| `/contact` | Contact form |
| `/terms` | Terms of service |
| `/privacy` | Privacy policy |

### Auth
| Route | Page |
|---|---|
| `/login` | Sign in |
| `/signup` | Create account |
| `/reset-password` | Password recovery |

### Agent Dashboard
| Route | Page |
|---|---|
| `/dashboard` | Agent overview |
| `/leads` | Lead management |
| `/orders` | Order history |
| `/billing` | Payment history |
| `/settings` | Profile & password |

### Admin Dashboard
| Route | Page |
|---|---|
| `/admin` | Admin overview |
| `/admin/orders` | Order management & fulfillment |
| `/admin/leads` | Lead inventory & CSV import |
| `/admin/agents` | Agent management |
| `/admin/integrations` | Integration management |
| `/admin/analytics` | Revenue & performance charts |

### API
| Route | Method | Purpose |
|---|---|---|
| `/api/auth/callback` | GET | Supabase auth callback |
| `/api/leads` | GET/POST | Lead CRUD |
| `/api/stripe/checkout` | POST | Create Stripe checkout session |
| `/api/stripe/webhook` | POST | Handle Stripe webhooks |

## Database Schema

7 tables with full RLS:
- **users** — Extends Supabase auth with role, profile data
- **leads** — Lead inventory with type, source, status tracking
- **orders** — Purchase orders linked to agents and Stripe
- **lead_assignments** — Junction table for lead-to-agent assignments
- **integrations** — External data source configurations
- **sync_logs** — Integration sync history
- **audit_logs** — User action audit trail

## User Roles

- **Agent** — Buy leads, manage assigned leads, view orders
- **Admin** — Full system access, order fulfillment, lead management
- **Team Member** — Configurable limited admin permissions (future)

## Lead Fulfillment Flow (MVP)

1. Agent selects lead type and quantity on pricing page
2. Stripe checkout session created
3. On payment success, order status → `processing`
4. Admin reviews order, assigns available leads from inventory
5. Order status → `fulfilled`, leads marked as `sold`

## Deployment

Deploy to Vercel:

```bash
vercel
```

Set all environment variables in the Vercel dashboard.

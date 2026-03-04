# RIMSS Working Sample (Front-end, Next.js)

This is a minimal **working sample** for the RIMSS case study.

## Features

- App Router (Next.js 14): Home, Search with filters, Product Detail (PDP), Cart, Checkout (mocked).
- **Plugin-based** Offers module (pluggable, themeable placeholder).
- Mock APIs using **Next.js Route Handlers** reading from `public/data/products.json`.
- **Debounced** search, client-side caching (simple), and responsive styles.
- **Unit tests** for business logic (cart totals & product filtering).

## Getting Started

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Scripts

- `npm run dev` – run locally
- `npm run build && npm start` – production build
- `npm test` – run unit tests (Jest)

## Structure

```
src/
  app/
    api/
      products/route.ts      # filter/search API
    cart/page.tsx            # cart page
    checkout/page.tsx        # mock checkout
    product/[id]/page.tsx    # product details
    search/page.tsx          # search with filters
    layout.tsx, page.tsx     # shell & home
  components/
    OffersPlugin/
  lib/                       # business logic
  plugins/                   # plugin registry
  test/                      # test setup & specs
public/data/products.json    # sample catalog
```

---

## Stripe Integration (Payment Element)

This sample now supports **Stripe Payments** using **Payment Intents** + **Payment Element**.

### Setup

1. Copy `.env.example` to `.env.local` and set your keys:
   ```bash
   cp .env.example .env.local
   # Edit .env.local and set STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   ```
2. Install deps and run:
   ```bash
   npm install
   npm run dev
   ```
3. Go to **/checkout**, the form will create a PaymentIntent from your cart and render the Stripe Payment Element.

### Testing

Use Stripe **test cards** (e.g., `4242 4242 4242 4242`, any future expiry, any CVC) in **test mode**.

### How it works

- **Server**: `POST /api/create-payment-intent` computes the amount from the server-side product catalog and creates a **PaymentIntent** with `automatic_payment_methods.enabled=true`.
- **Client**: The checkout page loads **Stripe Elements** and calls `stripe.confirmPayment(...)` to complete the payment.

## Webhooks

This app exposes a webhook handler at `/api/webhooks` that accepts Stripe webhook events (mirrors the backend handler in the `rimss-be` repo).

- **Env vars**: set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` in your `.env.local`.
- **Endpoint**: `POST /api/webhooks` — Stripe should send the raw body and `stripe-signature` header.

If you don't have a webhook secret during development you can enable an insecure dev mode:

- Set `STRIPE_WEBHOOK_INSECURE_DEV=true` in `.env.local` and leave `STRIPE_WEBHOOK_SECRET` empty.
- When enabled the endpoint accepts unsigned JSON payloads containing a top-level `type` field (e.g. `payment_intent.succeeded`).

Example unsigned test POST (development only):

```bash
curl -X POST http://localhost:3000/api/webhooks \
  -H "Content-Type: application/json" \
  -d '{ "type": "payment_intent.succeeded", "data": { "object": { "id": "pi_test_123" } } }'
```

Use the Stripe CLI `stripe listen` forwarding in normal testing when you have `STRIPE_WEBHOOK_SECRET` configured.

To test locally with the Stripe CLI forward events to your running dev server:

```bash
# forward all events
stripe listen --forward-to localhost:3000/api/webhooks
```

The webhook handler currently logs `payment_intent.succeeded` and `payment_intent.payment_failed` events and returns `{ received: true }`.

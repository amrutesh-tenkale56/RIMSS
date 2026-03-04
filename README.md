# RIMSS Project

A basic full-stack sample e-commerce project with:
- `frontend`: Next.js (TypeScript) web app
- `backend`: Express.js API with SQLite and Stripe payment integration

## Project Structure

- `frontend/` - customer-facing web application
- `backend/` - APIs for products, cart, orders, and payments

## Prerequisites

- Node.js 18+
- npm

## Run Locally

### 1) Start backend

```bash
cd backend
npm install
npm run start
```

Backend runs on `http://localhost:3001` by default.

### 2) Start frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`.

## Basic Environment Variables

### backend/.env

```env
PORT=3001
CLIENT_URL=http://localhost:3000
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
PAYMENT_CURRENCY=usd
```

### frontend/.env.local

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## Useful Scripts

### Backend

- `npm run start` - start API server
- `npm run dev` - start with nodemon

### Frontend

- `npm run dev` - start development server
- `npm run build` - production build
- `npm run start` - run production build
- `npm run test` - run tests

## Basic Health Check

After starting backend:

- `GET http://localhost:3001/api/health`

Expected response includes status `healthy`.

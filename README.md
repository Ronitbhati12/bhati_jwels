# Bhati Jewels

Bhati Jewels is a luxury jewellery storefront concept built with Next.js, React, and TypeScript. The project combines a cinematic landing page, a browsable product catalog, product detail pages, cart and checkout flows, and a Gemini-powered concierge chat experience with a mock fallback for local demos.

## Highlights

- Editorial-style landing page with GSAP and Framer Motion animations
- Product listing and product detail routes for featured jewellery collections
- Cart logic with quantity updates and a checkout prototype flow
- AI concierge chat endpoint powered by Gemini when `GEMINI_API_KEY` is available
- Styled placeholder pages for wishlist, customer care, and legal sections so navigation is complete

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion and GSAP
- Lucide React
- Google Generative AI SDK

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Add your Gemini API key to `.env.local` if you want live concierge responses.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | No | Enables live Gemini responses for `/api/chat`. When omitted, the app uses polished mock responses so the UI still works. |

## Available Scripts

- `npm run dev` - Start the development server
- `npm run lint` - Run ESLint
- `npm run build` - Create a production build
- `npm run start` - Run the production server

## Routes

- `/` - Landing page
- `/about` - Brand story page
- `/products` - Product catalog with category and collection filters
- `/products/[id]` - Individual product detail page
- `/cart` - Shopping bag
- `/checkout` - Mock checkout flow
- `/api/chat` - Concierge chat API
- `/wishlist`, `/contact`, `/shipping`, `/care`, `/faq`, `/book-appointment`, `/privacy`, `/terms` - Styled placeholder pages

## Project Structure

```text
app/
  api/chat/           Concierge API route
  products/           Catalog and product detail pages
  cart/               Shopping cart page
  checkout/           Checkout prototype
components/           Reusable UI and storefront components
lib/                  Shared helpers and product data
public/               Product imagery and static assets
```

## Notes

- This project is currently a polished storefront prototype. Wishlist, search, and checkout are UI-first experiences and do not persist to a backend yet.
- Product and collection data are mocked locally in `lib/products.ts`.
- The AI concierge is safe to demo without secrets because it automatically falls back to curated mock answers.

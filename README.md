# Oak & Ember — Next.js store

A mobile-friendly e-commerce store with a cart and Stripe Checkout.

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in your Stripe key
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Description |
| --- | --- |
| `STRIPE_SECRET_KEY` | Your Stripe secret key (`sk_test_...` for testing). Server-side only. |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, used for Stripe success/cancel redirects. |

Test checkout with card `4242 4242 4242 4242`, any future expiry and any CVC.

## Customizing

Everything lives in **`store-config.json`**:

- `brand` – name, tagline, logo emoji, page title/description
- `colors` – the whole color palette (becomes CSS variables)
- `store` – currency, number locale, countries allowed for shipping
- `text` – every label and message on the site
- `products` – `id`, `name`, `description`, `price` (in major units, e.g. `28` = $28.00), `emoji`, `background`, and an optional `image` URL/path

Prices are read from this file on the server when creating the Stripe session, so the client can't tamper with them.

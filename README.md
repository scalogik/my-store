# DermaStamp - one-page store

A fast, mobile-first, high-conversion one-pager (Next.js) for the DermaStamp scalp microneedling stamp.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit everything in `store-config.json`

| Key | What it controls |
| --- | --- |
| `brand` | Name, tagline, SEO title/description |
| `colors` | The whole palette (exposed as CSS variables) |
| `store` | Currency, free-shipping threshold, shipping rate/countries, support email, guarantee days |
| `product` | Name, specs table, "what's in the box" |
| `offers` | The 1 / 2 / 3-pack bundles: price, compare-at price, badge. `defaultOffer` is pre-selected |
| `text` | Every headline, paragraph, FAQ, review, button label and cart message |

Reviews, specs, prices and the support email are **placeholders**. Replace them with real data and real customer reviews before launch. Keep health claims compliant for your market.

## Page structure

Announcement bar, sticky header, hero, trust bar, problem/solution, how it works, benefits, product spotlight, order (bundles), reviews, guarantee, FAQ, final CTA, footer with disclaimer, sticky mobile buy bar and a slide-out cart with a free-shipping progress bar.

The product visual is an SVG (`components/StampVisual.js`) until real photos are added.

## Plugging in Stripe later

Until a key is set, the Checkout button shows a friendly "Checkout isn't live yet" message.

1. `cp .env.example .env.local`
2. Set `STRIPE_SECRET_KEY` (`sk_test_...`) and `NEXT_PUBLIC_SITE_URL`.
3. Restart the dev server.

The server route `app/api/checkout/route.js` reads prices from `store-config.json`, so the browser can never change them. It applies free shipping over the threshold and a flat rate below it.

import Stripe from "stripe";
import config, { getProduct } from "@/lib/config";

export const runtime = "nodejs";

export async function POST(request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return Response.json(
      { error: "STRIPE_SECRET_KEY is not set. Add it to .env.local." },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const requested = Array.isArray(body?.items) ? body.items : [];

  // Prices always come from store-config.json on the server — never from the client.
  const lineItems = [];
  for (const item of requested) {
    const product = getProduct(item?.id);
    const quantity = Math.floor(Number(item?.quantity));
    if (!product || !Number.isFinite(quantity) || quantity < 1 || quantity > 99) continue;

    lineItems.push({
      quantity,
      price_data: {
        currency: config.store.currency,
        unit_amount: Math.round(product.price * 100),
        product_data: {
          name: product.name,
          description: product.description,
          // Stripe only accepts publicly reachable absolute URLs for images.
          ...(product.image && /^https:\/\//.test(product.image)
            ? { images: [product.image] }
            : {}),
        },
      },
    });
  }

  if (lineItems.length === 0) {
    return Response.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin).replace(/\/$/, "");

  try {
    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/?canceled=1`,
      ...(config.store.shippingCountries?.length
        ? {
            shipping_address_collection: {
              allowed_countries: config.store.shippingCountries,
            },
          }
        : {}),
    });

    return Response.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    return Response.json(
      { error: err?.message || "Could not create checkout session." },
      { status: 500 }
    );
  }
}

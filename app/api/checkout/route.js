import Stripe from "stripe";
import config, { getOffer } from "@/lib/config";

export const runtime = "nodejs";

export async function POST(request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  // Stripe is plugged in later: until a real key is set, respond gracefully.
  if (!secretKey || secretKey.includes("replace_me")) {
    return Response.json(
      { error: "Stripe is not configured yet. Set STRIPE_SECRET_KEY in .env.local.", code: "not_configured" },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const requested = Array.isArray(body?.items) ? body.items : [];

  // Prices always come from store-config.json on the server, never from the client.
  const lineItems = [];
  let subtotal = 0;
  for (const item of requested) {
    const offer = getOffer(item?.id);
    const quantity = Math.floor(Number(item?.quantity));
    if (!offer || !Number.isFinite(quantity) || quantity < 1 || quantity > 99) continue;

    subtotal += offer.price * quantity;
    lineItems.push({
      quantity,
      price_data: {
        currency: config.store.currency,
        unit_amount: Math.round(offer.price * 100),
        product_data: {
          name: `${config.product.name} - ${offer.label}`,
          description: offer.description,
        },
      },
    });
  }

  if (lineItems.length === 0) {
    return Response.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin).replace(/\/$/, "");
  const freeShipping = subtotal >= config.store.freeShippingThreshold;

  try {
    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/?canceled=1`,
      shipping_address_collection: { allowed_countries: config.store.shippingCountries },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: freeShipping ? "Free shipping" : "Standard shipping",
            fixed_amount: {
              amount: freeShipping ? 0 : Math.round(config.store.shippingFlatRate * 100),
              currency: config.store.currency,
            },
          },
        },
      ],
    });

    return Response.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    return Response.json({ error: err?.message || "Could not create checkout session." }, { status: 500 });
  }
}

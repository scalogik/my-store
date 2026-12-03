import config from "@/store-config.json";

export default config;

export function getOffer(id) {
  return config.offers.find((o) => o.id === id);
}

export function formatPrice(amount) {
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  return new Intl.NumberFormat(config.store.locale, {
    style: "currency",
    currency: config.store.currency.toUpperCase(),
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

// Replaces {placeholders} in config strings.
export function fill(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}

export function savingsPercent(offer) {
  if (!offer.compareAtPrice || offer.compareAtPrice <= offer.price) return 0;
  return Math.round((1 - offer.price / offer.compareAtPrice) * 100);
}

export function lowestOfferPrice() {
  return Math.min(...config.offers.map((o) => o.price));
}

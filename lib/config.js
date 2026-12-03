import config from "@/store-config.json";

export default config;

export function getProduct(id) {
  return config.products.find((p) => p.id === id);
}

export function formatPrice(amount) {
  return new Intl.NumberFormat(config.store.locale, {
    style: "currency",
    currency: config.store.currency.toUpperCase(),
  }).format(amount);
}

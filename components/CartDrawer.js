"use client";

import { useEffect, useState } from "react";
import config, { formatPrice } from "@/lib/config";
import { useCart } from "./CartProvider";
import ProductImage from "./ProductImage";

export default function CartDrawer() {
  const { lines, subtotal, isOpen, closeCart, setQuantity, removeItem } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const t = config.text.cart;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  async function handleCheckout() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((l) => ({ id: l.id, quantity: l.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch (err) {
      console.error(err);
      setError(t.error);
      setLoading(false);
    }
  }

  return (
    <>
      <div
        className={`overlay ${isOpen ? "overlay-open" : ""}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`drawer ${isOpen ? "drawer-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
        aria-hidden={!isOpen}
      >
        <div className="drawer-header">
          <h2>{t.title}</h2>
          <button type="button" className="icon-button" onClick={closeCart} aria-label={t.closeLabel}>
            ✕
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>{t.empty}</p>
            <button type="button" className="btn btn-outline" onClick={closeCart}>
              {t.continueShopping}
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer-items">
              {lines.map(({ id, quantity, product }) => (
                <li key={id} className="line">
                  <ProductImage product={product} size="small" />
                  <div className="line-info">
                    <div className="line-name">{product.name}</div>
                    <div className="line-price">{formatPrice(product.price)}</div>
                    <div className="qty">
                      <button type="button" onClick={() => setQuantity(id, quantity - 1)} aria-label={t.decrease}>
                        −
                      </button>
                      <span aria-live="polite">{quantity}</span>
                      <button type="button" onClick={() => setQuantity(id, quantity + 1)} aria-label={t.increase}>
                        +
                      </button>
                      <button type="button" className="link-button" onClick={() => removeItem(id)}>
                        {t.remove}
                      </button>
                    </div>
                  </div>
                  <div className="line-total">{formatPrice(product.price * quantity)}</div>
                </li>
              ))}
            </ul>

            <div className="drawer-footer">
              <div className="subtotal">
                <span>{t.subtotal}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="note">{t.shippingNote}</p>
              {error && <p className="error" role="alert">{error}</p>}
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={handleCheckout}
                disabled={loading}
              >
                {loading ? t.checkingOut : t.checkoutButton}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

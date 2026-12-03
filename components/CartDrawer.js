"use client";

import { useEffect, useRef, useState } from "react";
import config, { fill, formatPrice } from "@/lib/config";
import { useCart } from "./CartProvider";
import Icon from "./Icon";

export default function CartDrawer() {
  const { lines, subtotal, isOpen, closeCart, setQuantity, removeItem } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const closeRef = useRef(null);
  const t = config.text.cart;
  const threshold = config.store.freeShippingThreshold;
  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.min(100, (subtotal / threshold) * 100);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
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
        body: JSON.stringify({ items: lines.map((l) => ({ id: l.id, quantity: l.quantity })) }),
      });
      const data = await res.json();
      if (res.status === 503 && data.code === "not_configured") {
        setError(t.notConfigured);
        setLoading(false);
        return;
      }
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
      <div className={`overlay ${isOpen ? "overlay-open" : ""}`} onClick={closeCart} aria-hidden="true" />
      <aside
        className={`drawer ${isOpen ? "drawer-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="drawer-header">
          <h2>{t.title}</h2>
          <button ref={closeRef} type="button" className="icon-button" onClick={closeCart} aria-label={t.closeLabel}>
            <Icon name="close" size={20} />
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
            <div className="ship-progress">
              <p>
                {remaining > 0
                  ? fill(t.freeShippingAway, { amount: formatPrice(remaining) })
                  : t.freeShippingUnlocked}
              </p>
              <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="drawer-items">
              {lines.map(({ id, quantity, offer }) => (
                <li key={id} className="line">
                  <div className="line-thumb" aria-hidden="true">
                    <span>×{offer.units}</span>
                  </div>
                  <div className="line-info">
                    <div className="line-name">{offer.label}</div>
                    <div className="line-price">{formatPrice(offer.price)}</div>
                    <div className="qty">
                      <button type="button" onClick={() => setQuantity(id, quantity - 1)} aria-label={t.decrease}>
                        <Icon name="minus" size={14} />
                      </button>
                      <span aria-live="polite">{quantity}</span>
                      <button type="button" onClick={() => setQuantity(id, quantity + 1)} aria-label={t.increase}>
                        <Icon name="plus" size={14} />
                      </button>
                      <button type="button" className="link-button" onClick={() => removeItem(id)}>
                        {t.remove}
                      </button>
                    </div>
                  </div>
                  <div className="line-total">{formatPrice(offer.price * quantity)}</div>
                </li>
              ))}
            </ul>

            <div className="drawer-footer">
              <div className="subtotal">
                <span>{t.subtotal}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="note">{t.shippingNote}</p>
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <button type="button" className="btn btn-primary btn-lg btn-block" onClick={handleCheckout} disabled={loading}>
                {loading ? t.checkingOut : t.checkoutButton}
                {!loading && <Icon name="arrow" size={18} />}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

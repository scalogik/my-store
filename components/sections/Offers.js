"use client";

import { useEffect, useState } from "react";
import config, { fill, formatPrice, savingsPercent } from "@/lib/config";
import { useCart } from "@/components/CartProvider";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import StampVisual from "@/components/StampVisual";

export default function Offers() {
  const t = config.text.offers;
  const { addItem, openCart } = useCart();
  const [selected, setSelected] = useState(config.defaultOffer);
  const [justAdded, setJustAdded] = useState(false);
  const offer = config.offers.find((o) => o.id === selected);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [justAdded]);

  function handleAdd() {
    addItem(offer.id);
    setJustAdded(true);
    openCart();
  }

  return (
    <section id="order" className="section order">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow-light">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <p className="section-sub">{t.subtitle}</p>
        </Reveal>

        <div className="order-grid">
          <div className="order-visual" aria-hidden="true">
            <StampVisual className="order-stamp" />
          </div>

          <div className="order-panel">
            <div className="offer-list" role="radiogroup" aria-label={t.title}>
              {config.offers.map((o) => {
                const active = o.id === selected;
                const save = savingsPercent(o);
                return (
                  <label key={o.id} className={`offer ${active ? "offer-active" : ""}`}>
                    <input
                      type="radio"
                      name="offer"
                      value={o.id}
                      checked={active}
                      onChange={() => setSelected(o.id)}
                    />
                    <span className="offer-radio" aria-hidden="true" />
                    <span className="offer-main">
                      <span className="offer-title">
                        {o.label}
                        {o.badge && <span className="offer-badge">{o.badge}</span>}
                      </span>
                      <span className="offer-desc">
                        {o.description} · {fill(t.perUnit, { price: formatPrice(o.price / o.units) })}
                      </span>
                    </span>
                    <span className="offer-price">
                      <strong>{formatPrice(o.price)}</strong>
                      {o.compareAtPrice > o.price && (
                        <span className="offer-compare">
                          <s>{formatPrice(o.compareAtPrice)}</s>
                          {save > 0 && <em>{fill(t.save, { percent: save })}</em>}
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>

            <button type="button" className="btn btn-accent btn-lg btn-block" onClick={handleAdd}>
              {justAdded ? t.added : `${t.addToCart} · ${formatPrice(offer.price)}`}
              <Icon name={justAdded ? "check" : "bag"} size={20} />
            </button>

            <ul className="order-included">
              {t.included.map((item) => (
                <li key={item}>
                  <Icon name="check" size={16} strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import config, { fill, formatPrice, lowestOfferPrice } from "@/lib/config";

// Mobile-only bar that appears after the hero and hides while the order section is on screen.
export default function StickyBuyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let heroGone = false;
    let orderInView = false;
    const update = () => setVisible(heroGone && !orderInView);

    const hero = document.getElementById("top");
    const order = document.getElementById("order");
    const observers = [];

    if (hero) {
      const o = new IntersectionObserver(([e]) => {
        heroGone = !e.isIntersecting;
        update();
      });
      o.observe(hero);
      observers.push(o);
    }
    if (order) {
      const o = new IntersectionObserver(([e]) => {
        orderInView = e.isIntersecting;
        update();
      });
      o.observe(order);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const t = config.text.sticky;
  return (
    <div className={`sticky-bar ${visible ? "sticky-bar-visible" : ""}`} inert={!visible}>
      <div className="sticky-info">
        <strong>{config.product.shortName}</strong>
        <span>{fill(t.from, { price: formatPrice(lowestOfferPrice()) })}</span>
      </div>
      <a href="#order" className="btn btn-accent">
        {t.cta}
      </a>
    </div>
  );
}

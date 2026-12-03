"use client";

import { useEffect, useState } from "react";
import config, { formatPrice } from "@/lib/config";
import { useCart } from "./CartProvider";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const { addItem, openCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 1200);
    return () => clearTimeout(t);
  }, [justAdded]);

  function handleAdd() {
    addItem(product.id);
    setJustAdded(true);
    openCart();
  }

  return (
    <article className="card">
      <ProductImage product={product} />
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-desc">{product.description}</p>
        <div className="card-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <button type="button" className="btn btn-primary" onClick={handleAdd}>
            {justAdded ? config.text.added : config.text.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
}

"use client";

import Link from "next/link";
import config from "@/lib/config";
import { useCart } from "./CartProvider";

export default function Header() {
  const { count, openCart } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span aria-hidden="true">{config.brand.logoEmoji}</span>
          <span>{config.brand.name}</span>
        </Link>
        <button
          type="button"
          className="cart-button"
          onClick={openCart}
          aria-label={`${config.text.cart.openLabel} (${count})`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          {count > 0 && <span className="cart-badge">{count}</span>}
        </button>
      </div>
    </header>
  );
}

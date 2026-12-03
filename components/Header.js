"use client";

import { useEffect, useState } from "react";
import config from "@/lib/config";
import { useCart } from "./CartProvider";
import Logo from "./Logo";
import Icon from "./Icon";

export default function Header() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = config.text;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="container header-inner">
        <Logo />

        <nav className="nav-desktop" aria-label="Primary">
          {t.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#order" className="btn btn-primary btn-sm header-cta">
            {t.headerCta}
          </a>
          <button
            type="button"
            className="icon-button cart-button"
            onClick={openCart}
            aria-label={`${t.cart.openLabel} (${count})`}
          >
            <Icon name="bag" />
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>
          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={t.menuLabel}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className={`nav-mobile ${menuOpen ? "nav-mobile-open" : ""}`} aria-label="Mobile" inert={!menuOpen}>
        {t.nav.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#order" className="btn btn-primary btn-block" onClick={() => setMenuOpen(false)}>
          {t.headerCta}
        </a>
      </nav>
    </header>
  );
}

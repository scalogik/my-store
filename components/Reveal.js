"use client";

import { useEffect, useRef, useState } from "react";

// Fades content in once it scrolls into view. Content is visible by default if JS/IntersectionObserver is unavailable.
export default function Reveal({ children, as: Tag = "div", className = "", delay = 0 }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setState("shown");
      return;
    }
    setState("hidden");
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          o.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${state === "hidden" ? "reveal-hidden" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

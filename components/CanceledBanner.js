"use client";

import { useEffect, useState } from "react";
import config from "@/lib/config";

// Read client-side so the home page can stay statically rendered.
export default function CanceledBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(new URLSearchParams(window.location.search).has("canceled"));
  }, []);

  if (!show) return null;
  return (
    <div className="banner" role="status">
      {config.text.canceled}
    </div>
  );
}

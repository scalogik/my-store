import Link from "next/link";
import config from "@/lib/config";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`logo ${light ? "logo-light" : ""}`} aria-label={`${config.brand.name} home`}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill={light ? "var(--color-accent)" : "var(--color-primary)"} />
        {[9, 16, 23].flatMap((x) =>
          [10, 17].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" fill={light ? "var(--color-dark)" : "var(--color-accent)"} />
          ))
        )}
        <rect x="6" y="21" width="20" height="4" rx="2" fill={light ? "var(--color-dark)" : "#fff"} />
      </svg>
      <span>{config.brand.name}</span>
    </Link>
  );
}

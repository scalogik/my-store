const STAR =
  "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z";

export default function Stars({ value = 5, size = 18 }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = Math.max(0, Math.min(1, value - (n - 1)));
        return (
          <svg key={n} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id={`star-${n}-${Math.round(fill * 100)}`}>
                <stop offset={`${fill * 100}%`} stopColor="var(--color-star)" />
                <stop offset={`${fill * 100}%`} stopColor="var(--color-border)" />
              </linearGradient>
            </defs>
            <path d={STAR} fill={`url(#star-${n}-${Math.round(fill * 100)})`} />
          </svg>
        );
      })}
    </span>
  );
}

import config from "@/lib/config";
import Reveal from "@/components/Reveal";
import Stars from "@/components/Stars";

export default function Reviews() {
  const t = config.text.reviews;
  const avg = config.text.hero.ratingValue;
  return (
    <section id="reviews" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <div className="rating-row center-row">
            <Stars value={avg} size={22} />
            <strong>{avg}/5</strong>
          </div>
        </Reveal>

        <div className="card-grid reviews-grid">
          {t.items.map((r, i) => (
            <Reveal as="figure" key={r.name} className="review" delay={(i % 3) * 80}>
              <Stars value={r.rating} size={16} />
              <h3>{r.title}</h3>
              <blockquote>{r.body}</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">
                  {r.name[0]}
                </span>
                <span>
                  {r.name} <em>{t.badgeLabel}</em>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

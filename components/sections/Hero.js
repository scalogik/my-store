import config, { fill, formatPrice, lowestOfferPrice } from "@/lib/config";
import Icon from "@/components/Icon";
import Stars from "@/components/Stars";
import StampVisual from "@/components/StampVisual";

export default function Hero() {
  const t = config.text.hero;
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.subtitle}</p>

          <ul className="check-list">
            {t.bullets.map((b) => (
              <li key={b}>
                <Icon name="check" size={18} strokeWidth={3} />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="hero-cta">
            <a href="#order" className="btn btn-primary btn-lg">
              {t.primaryCta} · {formatPrice(lowestOfferPrice())}
              <Icon name="arrow" size={18} />
            </a>
            <a href="#how-it-works" className="btn btn-ghost btn-lg">
              {t.secondaryCta}
            </a>
          </div>

          <div className="rating-row">
            <Stars value={t.ratingValue} />
            <span>{fill(t.ratingLabel, { rating: t.ratingValue })}</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="false">
          <div className="hero-card">
            <StampVisual className="hero-stamp" />
          </div>
          <div className="float-chip float-chip-a">
            <Icon name="shield" size={18} />
            {t.floatGuarantee}
          </div>
          <div className="float-chip float-chip-b">
            <Icon name="truck" size={18} />
            {t.floatShipping}
          </div>
        </div>
      </div>
    </section>
  );
}

import config from "@/lib/config";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";

export default function Guarantee() {
  const t = config.text.guarantee;
  return (
    <section className="section section-soft">
      <div className="container">
        <Reveal className="guarantee">
          <span className="guarantee-badge" aria-hidden="true">
            <strong>{config.store.guaranteeDays}</strong>
            <span>days</span>
          </span>
          <div>
            <h2>{t.title}</h2>
            <p>{t.text}</p>
          </div>
          <a href="#order" className="btn btn-primary btn-lg">
            {t.cta}
            <Icon name="arrow" size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

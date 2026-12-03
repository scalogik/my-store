import config from "@/lib/config";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import StampVisual from "@/components/StampVisual";

export default function Spotlight() {
  const t = config.text.spotlight;
  const p = config.product;
  return (
    <section className="section section-soft">
      <div className="container spotlight">
        <Reveal className="spotlight-visual">
          <StampVisual className="spotlight-stamp" />
        </Reveal>

        <Reveal className="spotlight-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>

          <h3 className="mini-title">{t.specsTitle}</h3>
          <dl className="specs">
            {p.specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mini-title">{t.boxTitle}</h3>
          <ul className="check-list">
            {p.inTheBox.map((item) => (
              <li key={item}>
                <Icon name="check" size={18} strokeWidth={3} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

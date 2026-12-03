import config from "@/lib/config";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";

export default function Benefits() {
  const t = config.text.benefits;
  return (
    <section id="benefits" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
        </Reveal>

        <div className="card-grid benefit-grid">
          {t.items.map((item, i) => (
            <Reveal key={item.title} className="info-card" delay={(i % 3) * 80}>
              <span className="info-icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

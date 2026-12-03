import config from "@/lib/config";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";

export default function Problem() {
  const p = config.text.problem;
  const s = config.text.solution;
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2>{p.title}</h2>
        </Reveal>

        <div className="card-grid three">
          {p.points.map((point, i) => (
            <Reveal key={point.title} className="info-card" delay={i * 80}>
              <span className="info-icon">
                <Icon name={point.icon} />
              </span>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="solution">
          <p className="eyebrow eyebrow-light">{s.eyebrow}</p>
          <h2>{s.title}</h2>
          <p>{s.text}</p>
          <a href="#order" className="btn btn-accent btn-lg">
            {s.cta}
            <Icon name="arrow" size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

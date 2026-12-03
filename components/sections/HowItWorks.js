import config from "@/lib/config";
import Reveal from "@/components/Reveal";

export default function HowItWorks() {
  const t = config.text.steps;
  return (
    <section id="how-it-works" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
        </Reveal>

        <ol className="steps">
          {t.items.map((step, i) => (
            <Reveal as="li" key={step.title} className="step" delay={i * 90}>
              <span className="step-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
        <p className="fine-print center">{t.note}</p>
      </div>
    </section>
  );
}

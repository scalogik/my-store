import config from "@/lib/config";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";

// Native <details> keeps the accordion accessible and works without JavaScript.
export default function Faq() {
  const t = config.text.faq;
  return (
    <section id="faq" className="section">
      <div className="container container-narrow">
        <Reveal className="section-head">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
        </Reveal>

        <div className="faq">
          {t.items.map((item) => (
            <details key={item.q}>
              <summary>
                <span>{item.q}</span>
                <Icon name="chevron" size={20} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

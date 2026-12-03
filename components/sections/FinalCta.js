import config from "@/lib/config";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";

export default function FinalCta() {
  const t = config.text.finalCta;
  return (
    <section className="final-cta">
      <Reveal className="container">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
        <a href="#order" className="btn btn-accent btn-lg">
          {t.cta}
          <Icon name="arrow" size={18} />
        </a>
      </Reveal>
    </section>
  );
}

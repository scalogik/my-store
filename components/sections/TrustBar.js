import config from "@/lib/config";
import Icon from "@/components/Icon";

export default function TrustBar() {
  return (
    <section className="trust" aria-label="Why shop with us">
      <ul className="container trust-grid">
        {config.text.trust.map((item) => (
          <li key={item.title}>
            <span className="trust-icon">
              <Icon name={item.icon} size={22} />
            </span>
            <div>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

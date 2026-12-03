import config, { fill } from "@/lib/config";
import Logo from "./Logo";

export default function Footer() {
  const t = config.text;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p>{config.brand.tagline}</p>
          </div>
          <nav aria-label="Footer" className="footer-nav">
            {t.nav.map((item) => (
              <a key={item.href} href={`/${item.href}`}>
                {item.label}
              </a>
            ))}
            <a href={`mailto:${config.store.supportEmail}`}>
              {t.footer.contactLabel}: {config.store.supportEmail}
            </a>
          </nav>
        </div>
        <p className="disclaimer">{t.footer.disclaimer}</p>
        <p className="copyright">
          {fill(t.footer.copyright, { year: new Date().getFullYear(), brand: config.brand.name })}
        </p>
      </div>
    </footer>
  );
}

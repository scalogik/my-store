import Link from "next/link";
import config from "@/lib/config";
import ClearCart from "@/components/ClearCart";

export const metadata = { title: config.text.success.title };

export default function SuccessPage() {
  const t = config.text.success;
  return (
    <section className="container section success">
      <ClearCart />
      <div className="success-icon" aria-hidden="true">✓</div>
      <h1>{t.title}</h1>
      <p>{t.message}</p>
      <Link href="/" className="btn btn-primary btn-lg">
        {t.buttonLabel}
      </Link>
    </section>
  );
}

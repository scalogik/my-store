import config from "@/lib/config";
import ProductCard from "@/components/ProductCard";

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const canceled = params?.canceled;

  return (
    <>
      {canceled && (
        <div className="banner" role="status">
          {config.text.canceled}
        </div>
      )}

      <section className="hero">
        <div className="container">
          <h1>{config.text.hero.title}</h1>
          <p>{config.text.hero.subtitle}</p>
          <a href="#products" className="btn btn-primary btn-lg">
            {config.text.hero.buttonLabel}
          </a>
        </div>
      </section>

      <section id="products" className="container section">
        <h2 className="section-title">{config.text.productsHeading}</h2>
        <div className="grid">
          {config.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}

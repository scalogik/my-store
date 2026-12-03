/* eslint-disable @next/next/no-img-element */
export default function ProductImage({ product, size = "large" }) {
  return (
    <div
      className={`product-image product-image-${size}`}
      style={{ background: product.background }}
    >
      {product.image ? (
        <img src={product.image} alt={product.name} loading="lazy" />
      ) : (
        <span role="img" aria-label={product.name}>
          {product.emoji}
        </span>
      )}
    </div>
  );
}

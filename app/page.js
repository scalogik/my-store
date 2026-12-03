import config from "@/lib/config";
import CanceledBanner from "@/components/CanceledBanner";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/HowItWorks";
import Benefits from "@/components/sections/Benefits";
import Spotlight from "@/components/sections/Spotlight";
import Offers from "@/components/sections/Offers";
import Reviews from "@/components/sections/Reviews";
import Guarantee from "@/components/sections/Guarantee";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

// Structured data helps search engines show price, availability and rating.
function productJsonLd() {
  const prices = config.offers.map((o) => o.price);
  const reviews = config.text.reviews.items;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: config.product.name,
    description: config.brand.metaDescription,
    brand: { "@type": "Brand", name: config.brand.name },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: config.text.hero.ratingValue,
      reviewCount: reviews.length,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: config.store.currency.toUpperCase(),
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: config.offers.length,
      availability: "https://schema.org/InStock",
    },
  };
}

export default function Home() {
  return (
    <>
      <CanceledBanner />
      <Hero />
      <TrustBar />
      <Problem />
      <HowItWorks />
      <Benefits />
      <Spotlight />
      <Offers />
      <Reviews />
      <Guarantee />
      <Faq />
      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}

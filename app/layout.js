import { Inter, Fraunces } from "next/font/google";
import config from "@/lib/config";
import { CartProvider } from "@/components/CartProvider";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import StickyBuyBar from "@/components/StickyBuyBar";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/drawer.css";
import "./styles/sections.css";
import "./styles/cards.css";
import "./styles/content.css";
import "./styles/order.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata = {
  title: config.brand.metaTitle,
  description: config.brand.metaDescription,
  openGraph: {
    title: config.brand.metaTitle,
    description: config.brand.metaDescription,
    type: "website",
    siteName: config.brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: config.brand.metaTitle,
    description: config.brand.metaDescription,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: config.colors.background,
};

// Map every color in store-config.json to a CSS variable (e.g. primaryHover -> --color-primary-hover).
const cssVars = Object.fromEntries(
  Object.entries(config.colors).map(([key, value]) => [
    `--color-${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`,
    value,
  ])
);

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`} style={cssVars}>
      <body>
        <CartProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <StickyBuyBar />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}

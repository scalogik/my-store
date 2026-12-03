import config from "@/lib/config";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import "./globals.css";
import "./cart.css";

export const metadata = {
  title: config.brand.metaTitle,
  description: config.brand.metaDescription,
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: config.colors.background,
};

// Map every color in store-config.json to a CSS variable (e.g. --color-primary).
const cssVars = Object.fromEntries(
  Object.entries(config.colors).map(([key, value]) => [
    `--color-${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`,
    value,
  ])
);

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={cssVars}>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <footer className="footer">
            <div className="container">
              {config.text.footer.replace("{year}", new Date().getFullYear())}
            </div>
          </footer>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}

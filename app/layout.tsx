import { Hind, Patrick_Hand_SC } from "next/font/google";
import "./globals.scss";
import Navigation from "@/app/_components/Navigation/Navigation";
import Footer from "@/app/_components/Footer/Footer";
import Newsletter from "@/app/_components/Newsletter/Newsletter";
import { SITE_NAME, SITE_URL } from "@/app/_data/site";
import { BASE_PATH } from "@/app/utils/assetPath";

// Fraunces and Caveat were dropped: they draw ū/Ū/Ė incorrectly
const hind = Hind({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"] });
export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    types: { "application/rss+xml": [{ url: "/rss.xml", title: SITE_NAME }] },
  },
  // Keep the GitHub Pages preview out of search results until the real site launches
  ...(BASE_PATH && { robots: { index: false, follow: false } }),
};

const patrickHand = Patrick_Hand_SC({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-lettering" });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="lt" className={patrickHand.variable}>
      <body className={hind.className}>
        <Navigation />
        {children}
        <Footer>
          <Newsletter />
        </Footer>
      </body>
    </html>
  );
}

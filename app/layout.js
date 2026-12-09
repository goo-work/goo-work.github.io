import "highlight.js/styles/atom-one-dark.css";
import "./globals.css";
import "./observatory.css";
import "./game-world.css";
import "./transit.css";
import { DesignProvider } from "@/components/DesignProvider";
import { getSite } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const site = getSite();

export const metadata = {
  title: {
    default: site.title,
    template: `%s · ${site.title}`,
  },
  description: site.description,
  metadataBase: new URL(site.baseUrl || "http://localhost:3000"),
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    siteName: site.title,
    locale: "ko_KR",
    images: ["/images/intro-landscape.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang={site.language || "ko"} data-design="4" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          본문 바로가기
        </a>
        <DesignProvider>
        <Header site={site} />
        <main id="main" className="wrap">
          {children}
        </main>
        <Footer site={site} />
        </DesignProvider>
      </body>
    </html>
  );
}

import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { business, mapsSearchUrl } from "../config/business";
import ErrorBoundary from "./ErrorBoundary";
import Footer from "./Footer";
import Navbar from "./Navbar";
import WhatsAppButton from "./WhatsAppButton";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LocalBusinessSchema() {
  useEffect(() => {
    const data = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: business.legalName,
      description: business.description,
          telephone: business.phoneTel,
          email: business.email || undefined,
          image: business.siteUrl ? `${business.siteUrl}/images/hero.jpg` : undefined,
          url: business.siteUrl || undefined,
          address: {
            "@type": "PostalAddress",
            streetAddress: business.streetAddress || business.addressLines[0],
            addressLocality: business.city,
            addressRegion: business.region,
            addressCountry: business.country,
          },
      areaServed: business.city,
      hasMap: mapsSearchUrl(),
    };

    let script = document.getElementById("local-business-schema");
    if (!script) {
      script = document.createElement("script");
      script.id = "local-business-schema";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }, []);

  return null;
}

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <ErrorBoundary resetKey={pathname}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
      <LocalBusinessSchema />
    </>
  );
}

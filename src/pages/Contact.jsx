import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "../components/ContactForm";
import { PageHero } from "../components/Hero";
import Reveal from "../components/Reveal";
import SampleNote from "../components/SampleNote";
import Seo from "../components/Seo";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { business, mapsEmbedUrl, mapsSearchUrl, pageMeta } from "../config/business";
import { generalEnquiry, whatsappUrl } from "../utils/whatsapp";

export default function Contact() {
  const meta = pageMeta("contact");

  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <PageHero
        eyebrow="Contact"
        title="Shop se baat kijiye"
        lede="Call kijiye, WhatsApp kijiye, ya form bhariye. Form server par kuch save nahi karta — seedha WhatsApp kholta hai."
      >
        <SampleNote>The phone number, email, address, and hours below are placeholders.</SampleNote>
      </PageHero>

      <section className="section">
        <div className="container contact-layout">
          <Reveal>
            <ul className="contact-list">
              <li>
                <Phone size={18} aria-hidden="true" />
                <div>
                  <span>{business.people.join(" · ")}</span>
                  <a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <WhatsAppIcon size={18} />
                <div>
                  <span>WhatsApp</span>
                  <a href={whatsappUrl(generalEnquiry())} target="_blank" rel="noopener noreferrer">
                    {business.phoneDisplay}
                  </a>
                </div>
              </li>
              {business.email ? (
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <span>Email</span>
                    <a href={`mailto:${business.email}`}>{business.email}</a>
                  </div>
                </li>
              ) : null}
              <li>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <span>Shop address</span>
                  <address>
                    {business.addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </div>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                <div>
                  <span>Hours</span>
                  {business.hours.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </li>
            </ul>
            <a className="btn btn--ghost contact-map-link" href={mapsSearchUrl()} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} />
              Open in Google Maps
            </a>
          </Reveal>
          <Reveal className="panel" delay={100}>
            <h2>Send a message</h2>
            <ContactForm />
          </Reveal>
        </div>

        <div className="container map-block">
          <iframe
            title={`Map for ${business.addressLines[0]}, ${business.city}`}
            src={mapsEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

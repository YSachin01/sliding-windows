import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { business } from "../config/business";
import { generalEnquiry, whatsappUrl } from "../utils/whatsapp";
import SmartImage from "./SmartImage";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__hindi">घर, दुकान और बालकनी के लिए</p>
          <p className="eyebrow">All types windows, Domal, glass partition and glazing</p>
          <h1>Sliding windows and doors, made to your opening</h1>
          <p className="hero__lead">
            {business.name} site pe measure karta hai, workshop mein frame banata hai, aur glass fit karke
            chhodta hai. Ghar, shopfront aur balcony. Call ya WhatsApp par free quotation maangiye.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--gold" to="/quote">
              Free quotation
            </Link>
            <a
              className="btn btn--ghost"
              href={whatsappUrl(generalEnquiry())}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              WhatsApp the shop
            </a>
            <a className="btn btn--call" href={`tel:${business.phoneTel}`}>
              <Phone size={18} />
              Call now
            </a>
          </div>
          <ul className="hero__chips">
            <li>All types of windows</li>
            <li>Domal</li>
            <li>Glass partition</li>
            <li>Glazing</li>
          </ul>
        </div>
        <SmartImage
          className="hero__photo"
          src="/images/hero.jpg"
          alt="Sample photo of aluminium sliding windows on an Indian apartment balcony"
          priority
        />
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((copy) => (
            <p key={copy}>
              <span>{business.blessing}</span>
              <span>All types windows</span>
              <span>Domal</span>
              <span>Glass partition</span>
              <span>Glazing</span>
              <span>Sliding doors</span>
              <span>UPVC</span>
              <span>Virar East</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, lede, children }) {
  return (
    <header className="page-hero">
      <div className="container page-hero__content">
        <p className="eyebrow">{eyebrow || business.tagline}</p>
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
        {children}
      </div>
    </header>
  );
}

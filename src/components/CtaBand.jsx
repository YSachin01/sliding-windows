import { Link } from "react-router-dom";
import { cta } from "../config/business";
import { generalEnquiry, whatsappUrl } from "../utils/whatsapp";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CtaBand() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <Reveal className="container cta-band__inner">
        <p className="eyebrow">{cta.eyebrow}</p>
        <h2 id="cta-title">{cta.title}</h2>
        <p className="lede">{cta.text}</p>
        <div className="hero__actions">
          <Link className="btn btn--gold" to="/quote">
            Free quotation
          </Link>
          <a className="btn btn--ghost" href={whatsappUrl(generalEnquiry())} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp the shop
          </a>
        </div>
      </Reveal>
    </section>
  );
}

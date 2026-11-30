import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { business, mapsSearchUrl, navLinks } from "../config/business";
import { generalEnquiry, whatsappUrl } from "../utils/whatsapp";
import LogoMark from "./LogoMark";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link className="nav__brand" to="/" aria-label={`${business.name} home`}>
            <LogoMark />
            <span>
              <span className="nav__word">{business.name}</span>
              <span className="nav__tag">{business.tagline}</span>
            </span>
          </Link>
          <p className="footer__intro">{business.shortDescription}</p>
        </div>

        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/quote">Get a Free Quote</Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2>Visit</h2>
          <address>
            {business.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <ul className="footer__hours">
            {business.hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <a className="text-link" href={mapsSearchUrl()} target="_blank" rel="noopener noreferrer">
            <MapPin size={16} />
            Google Maps
          </a>
        </div>

        <div>
          <h2>Contact</h2>
          <ul className="footer__contact">
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a>
            </li>
            <li>
              <WhatsAppIcon size={16} />
              <a href={whatsappUrl(generalEnquiry())} target="_blank" rel="noopener noreferrer">
                WhatsApp {business.phoneDisplay}
              </a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__base">
        {business.demoMode ? (
          <p className="footer__note">
            Yeh ek sample website hai local Indian aluminium dukaan ke liye. Naam, phone, pata, photos aur
            reviews badal kar apni dukaan ka bana lijiye.
          </p>
        ) : null}
        <p className="footer__copy">
          © {year} {business.name}. Aluminium windows and sliding systems in {business.city}.
        </p>
      </div>
    </footer>
  );
}

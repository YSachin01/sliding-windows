import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { business, navLinks } from "../config/business";
import { generalEnquiry, whatsappUrl } from "../utils/whatsapp";
import LogoMark from "./LogoMark";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "is-scrolled" : ""}`}>
      <div className="nav__surface">
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__note">एल्युमिनियम स्लाइडिंग विंडो · घर और दुकान</p>
          <div className="topbar__links">
            <a href={`tel:${business.phoneTel}`}>Call {business.phoneDisplay}</a>
            <a href={whatsappUrl(generalEnquiry())} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="container nav__bar">
        <Link className="nav__brand" to="/" aria-label={`${business.name} home`}>
          <LogoMark />
          <span>
            <span className="nav__word">{business.name}</span>
            <span className="nav__tag">{business.tagline}</span>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className="nav__link">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__tools">
          <a className="nav__phone" href={`tel:${business.phoneTel}`} aria-label={`Call ${business.phoneDisplay}`}>
            <Phone size={18} />
          </a>
          <Link className="btn btn--gold nav__cta" to="/quote">
            Free quotation
          </Link>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
            <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      </div>

      {open ? (
        <div className="nav__panel" id="mobile-nav">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <Link className="btn btn--gold nav__panel-cta" to="/quote" onClick={() => setOpen(false)}>
            Free quotation
          </Link>
        </div>
      ) : null}
    </header>
  );
}

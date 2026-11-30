import { useId } from "react";
import { business } from "../config/business";

function PeacockFeather() {
  return (
    <svg className="brand__feather" viewBox="0 0 36 46" aria-hidden="true">
      <path d="M18 44c-1-10-2-18 0-30" fill="none" stroke="#2f7a45" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 30c3 3 5 4 6 5M24 30c-3 3-5 4-6 5" fill="none" stroke="#3e9a52" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="18" cy="16" rx="9" ry="12" fill="#1e8a52" />
      <ellipse cx="18" cy="16" rx="6.2" ry="8.4" fill="#1a73b8" />
      <ellipse cx="18" cy="16" rx="3.4" ry="4.6" fill="#0d4f86" />
      <circle cx="18" cy="16" r="1.7" fill="#f2c14e" />
      <path d="M18 28c2 2 3 4 3 7" fill="none" stroke="#2f7a45" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function Bansuri() {
  const rawId = useId().replace(/:/g, "");
  const gradientId = `bansuri-${rawId}`;

  return (
    <svg className="brand__flute" viewBox="0 0 128 16" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#f0d090" />
          <stop offset="0.45" stopColor="#d3923c" />
          <stop offset="1" stopColor="#a56a2a" />
        </linearGradient>
      </defs>
      <path d="M7 8c-2 3-3 6-2.2 7M7 8c0 3.2-.2 6 .6 7M7 8c2 3 2.4 6 1.6 7" fill="none" stroke="#c0392b" strokeWidth="1.1" strokeLinecap="round" />
      <rect x="10" y="5" width="100" height="6" rx="3" fill={`url(#${gradientId})`} />
      <rect x="108" y="3.4" width="12" height="9.2" rx="2" fill="#8d5724" />
      <g fill="#5c3416">
        <circle cx="28" cy="8" r="1.15" />
        <circle cx="40" cy="8" r="1.15" />
        <circle cx="52" cy="8" r="1.15" />
        <circle cx="64" cy="8" r="1.15" />
        <circle cx="76" cy="8" r="1.15" />
        <circle cx="88" cy="8" r="1.15" />
      </g>
    </svg>
  );
}

export default function BrandLockup() {
  return (
    <span className="brand">
      <span className="brand__hari">
        <PeacockFeather />
        <span className="brand__hari-text">
          <span className="brand__word">Hari</span>
          <Bansuri />
        </span>
      </span>
      <span className="brand__rest">
        <span className="nav__word">Aluminum Work Shop</span>
        <span className="nav__tag">{business.tagline}</span>
      </span>
    </span>
  );
}

export default function LogoMark({ size = 36 }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M24 2.5v43M2.5 24h43" stroke="currentColor" strokeWidth="1.15" />
      <rect x="8" y="8" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.75" />
    </svg>
  );
}

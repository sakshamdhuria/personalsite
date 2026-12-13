import photo from "../assets/ui/polaroid.webp";

export default function NameBadge() {
  return (
    <svg className="name-badge" viewBox="0 0 88 148" preserveAspectRatio="none" aria-hidden="true">
      <rect width="88" height="148" rx="7" fill="#bf804a"/>
      <rect x="2" y="2" width="84" height="143" rx="6" fill="#ffebc7" stroke="#fff4dd"/>
      <rect x="31" y="6" width="26" height="6" rx="3" fill="#27152a"/>
      <rect x="40" width="8" height="10" rx="2" fill="#dd9b45"/>
      <image x="9" y="17" width="70" height="70" href={photo} />
      <g fill="#212244" fontFamily="DM Sans, sans-serif" fontWeight="600" fontSize="18" textAnchor="middle">
        <text x="44" y="106" textLength="72" lengthAdjust="spacingAndGlyphs">Saksham</text>
        <text x="44" y="126" textLength="56" lengthAdjust="spacingAndGlyphs">Dhuria</text>
      </g>
      <path fill="#414081" d="M9 134h70v5H9z"/>
    </svg>
  );
}

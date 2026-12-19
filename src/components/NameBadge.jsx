import photo from "../assets/ui/polaroid.webp";

export default function NameBadge() {
  return (
    <svg className="name-badge" aria-hidden="true">
      {/* Fit the frame to the illustrated lanyard, but scale the photo independently. */}
      <svg viewBox="0 0 88 148" preserveAspectRatio="none">
        <rect width="88" height="148" rx="7" fill="#bf804a"/>
        <rect x="2" y="2" width="84" height="143" rx="6" fill="#ffebc7" stroke="#fff4dd"/>
        <rect x="31" y="6" width="26" height="6" rx="3" fill="#27152a"/>
        <rect x="40" width="8" height="10" rx="2" fill="#dd9b45"/>
        <g fill="#212244" fontFamily="DM Sans, sans-serif" fontWeight="600" fontSize="18" textAnchor="middle">
          <text x="44" y="106" textLength="72" lengthAdjust="spacingAndGlyphs">Saksham</text>
          <text x="44" y="126" textLength="56" lengthAdjust="spacingAndGlyphs">Dhuria</text>
        </g>
        <path fill="#414081" d="M9 134h70v5H9z"/>
      </svg>
      <image x="10%" y="11.5%" width="80%" height="47.3%" preserveAspectRatio="xMidYMid meet" href={photo} />
    </svg>
  );
}

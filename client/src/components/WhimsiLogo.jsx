export default function WhimsiLogo({ size = 40, animated = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={animated ? 'whimsi-emblem' : undefined}
      aria-hidden="true"
    >
      {/* Aura halo */}
      <circle cx="40" cy="40" r="36" fill="#FFF4C7" stroke="#1D1829" strokeWidth="3" />
      <circle cx="40" cy="40" r="31" stroke="#5B8C5A" strokeWidth="2" strokeDasharray="3 4" />

      {/* Botanical vines & thorns sprouting from the cart */}
      <path d="M22 22 C18 12, 26 8, 30 14" stroke="#2F4F3E" strokeWidth="3" strokeLinecap="square" />
      <path d="M56 22 C62 11, 52 7, 48 14" stroke="#2F4F3E" strokeWidth="3" strokeLinecap="square" />
      <rect x="19" y="13" width="6" height="6" fill="#5B8C5A" stroke="#1D1829" strokeWidth="1.5" />
      <rect x="54" y="12" width="6" height="6" fill="#8CB369" stroke="#1D1829" strokeWidth="1.5" />

      {/* Strange blooming flowers */}
      <g className="emblem-float">
        <rect x="13" y="15" width="5" height="5" fill="#FF6B8B" stroke="#1D1829" strokeWidth="1.5" />
        <rect x="61" y="16" width="5" height="5" fill="#F7D060" stroke="#1D1829" strokeWidth="1.5" />
        <rect x="37" y="6" width="6" height="6" fill="#FF6B8B" stroke="#1D1829" strokeWidth="1.5" />
      </g>

      {/* Cart handle */}
      <path d="M10 24 H18 V44" stroke="#1D1829" strokeWidth="4" strokeLinecap="square" />
      <rect x="8" y="21" width="6" height="5" fill="#1638B3" stroke="#1D1829" strokeWidth="2" />

      {/* Living strawberry-ribbed cart body */}
      <rect x="18" y="26" width="46" height="26" rx="4" fill="#E64848" stroke="#1D1829" strokeWidth="3" />
      {/* Ribbed moss & cream highlights */}
      <rect x="21" y="29" width="40" height="4" fill="#FF6B8B" opacity="0.6" />
      <rect x="23" y="45" width="3" height="3" fill="#FFF4C7" />
      <rect x="54" y="45" width="3" height="3" fill="#FFF4C7" />
      <rect x="38" y="48" width="4" height="2" fill="#FFF4C7" />

      {/* Uncanny Third Eye (crown) */}
      <g className="emblem-third-eye">
        <ellipse cx="41" cy="21" rx="7" ry="6" fill="#FFF4C7" stroke="#1D1829" strokeWidth="2.5" />
        <circle cx="41" cy="21" r="2.8" fill="#1638B3" />
        <circle cx="42" cy="20" r="1" fill="#FFFFFF" />
      </g>

      {/* Left & Right Pearl Eyes */}
      <rect x="24" y="31" width="11" height="10" rx="2" fill="#FFFFFF" stroke="#1D1829" strokeWidth="2.5" />
      <rect x="28" y="34" width="4" height="5" fill="#1D1829" />
      <rect x="29" y="35" width="1.5" height="1.5" fill="#8CD8F8" />

      <rect x="46" y="31" width="11" height="10" rx="2" fill="#FFFFFF" stroke="#1D1829" strokeWidth="2.5" />
      <rect x="49" y="34" width="4" height="5" fill="#1D1829" />
      <rect x="50" y="35" width="1.5" height="1.5" fill="#8CD8F8" />

      {/* Blush & tiny fanged grin */}
      <rect x="22" y="42" width="5" height="3" fill="#F7D060" opacity="0.85" />
      <rect x="54" y="42" width="5" height="3" fill="#F7D060" opacity="0.85" />
      <path d="M35 43 Q38 46 41 43 Q44 46 47 43" stroke="#1D1829" strokeWidth="2.2" fill="none" />
      <polygon points="36,44 38,44 37,47" fill="#FFFFFF" stroke="#1D1829" strokeWidth="0.8" />
      <polygon points="44,44 46,44 45,47" fill="#FFFFFF" stroke="#1D1829" strokeWidth="0.8" />

      {/* Tentacle/Coral Pixel Wheels */}
      <g className="emblem-wheels">
        <circle cx="26" cy="59" r="6" fill="#2B9EB3" stroke="#1D1829" strokeWidth="3" />
        <circle cx="26" cy="59" r="2" fill="#FFF4C7" />
        <circle cx="54" cy="59" r="6" fill="#2B9EB3" stroke="#1D1829" strokeWidth="3" />
        <circle cx="54" cy="59" r="2" fill="#FFF4C7" />
      </g>
    </svg>
  );
}

/** A Balaka box on the scale with its price, packing checklist and customs form. */
export function HelpArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 380" className={className} role="img" aria-label="A Balaka Express box on a scale, with a packing checklist and a customs form">
      <rect width="520" height="380" fill="#e6f0e8" />
      <path d="M0 0H150L62 380H0Z" fill="#0c5f24" />
      <path d="M172 0H186L98 380H84Z" fill="#da171d" />
      <rect y="334" width="520" height="46" fill="#052b13" />

      {/* Checklist */}
      <g transform="rotate(-5 105 190)">
        <rect x="36" y="92" width="136" height="186" fill="#fff" />
        <rect x="74" y="80" width="60" height="22" fill="#052b13" />
        {[124, 162, 200, 238].map((y, i) => (
          <g key={y}>
            <rect x="52" y={y} width="22" height="22" fill={i < 3 ? "#0c5f24" : "#fff"} stroke="#0c5f24" strokeWidth="2.5" />
            {i < 3 && <path d={`M57 ${y + 11}l4.5 5 8-10`} fill="none" stroke="#fff" strokeWidth="3" />}
            <rect x="86" y={y + 4} width={[66, 52, 60, 44][i]} height="5" fill="#052b13" />
            <rect x="86" y={y + 14} width={[44, 60, 38, 56][i]} height="4" fill="#b9cfbf" />
          </g>
        ))}
      </g>

      {/* Scale */}
      <rect x="196" y="282" width="226" height="14" fill="#052b13" />
      <path d="M216 296H402L418 334H200Z" fill="#0c5f24" />
      <rect x="262" y="302" width="94" height="25" fill="#fff" />
      <text x="309" y="321" textAnchor="middle" fontSize="18" fontWeight="800" fill="#052b13">12.0 kg</text>

      {/* Box */}
      <path d="M214 134H404V282H214Z" fill="#e0b27a" />
      <path d="M214 134H404V152H214Z" fill="#cf9f66" />
      <path d="M294 134H324V282H294Z" fill="#c18f55" />
      <path d="M294 134H324V178L316.500 171 309 178 301.500 171 294 178Z" fill="#da171d" />
      <rect x="230" y="192" width="158" height="64" fill="#fff" />
      <image href="/brand/logo.svg" x="240" y="197" width="138" height="54" />

      {/* Customs form */}
      <g transform="rotate(6 450 150)">
        <rect x="398" y="62" width="96" height="124" fill="#fff" />
        <rect x="398" y="62" width="96" height="24" fill="#da171d" />
        <text x="446" y="79" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">CUSTOMS</text>
        {[100, 114, 128].map((y, i) => (
          <rect key={y} x="410" y={y} width={[72, 54, 64][i]} height="5" fill="#b9cfbf" />
        ))}
        <circle cx="468" cy="160" r="15" fill="none" stroke="#0c5f24" strokeWidth="3" />
        <path d="M461 160l5 6 9-11" fill="none" stroke="#0c5f24" strokeWidth="3" />
      </g>
    </svg>
  );
}

/** Flat illustrations of the things customers ship. Logo colours, no text. */
const G = "#0c5f24", D = "#062b13", R = "#da171d", K = "#e0b27a", KD = "#c18f55", W = "#fff", M = "#bcd6c2";

const art = {
  documents: (
    <>
      <g className="art-b"><path d="M58 34h66l22 22v90H58z" fill={M} /></g>
      <g className="art-a">
        <path d="M40 48h66l22 22v92H40z" fill={W} stroke={G} strokeWidth="4" strokeLinejoin="round" />
        <path d="M106 48v22h22" fill={M} stroke={G} strokeWidth="4" strokeLinejoin="round" />
        <path d="M54 88h58M54 102h58M54 116h36" stroke={G} strokeWidth="5" strokeLinecap="round" />
        <circle cx="106" cy="138" r="13" fill={R} /><path d="m100 138 4 5 8-9" stroke={W} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </g>
    </>
  ),
  electronics: (
    <>
      <g className="art-b">
        <rect x="26" y="52" width="112" height="76" rx="7" fill={D} /><rect x="34" y="60" width="96" height="60" fill={G} />
        <path d="M34 120 78 60h30L64 120z" fill={W} opacity=".13" />
        <path d="M12 130h140l-9 14H21z" fill={M} /><path d="M66 130h32l-3 5H69z" fill={G} />
      </g>
      <g className="art-a"><rect x="128" y="72" width="44" height="84" rx="8" fill={R} /><rect x="133" y="80" width="34" height="64" rx="2" fill={W} /><circle cx="150" cy="150" r="3" fill={W} /></g>
    </>
  ),
  clothes: (
    <>
      <g className="art-a"><path d="M66 46 34 64l10 34 16-6v62h72V92l16 6 10-34-32-18c-6 14-38 14-60 0z" fill={G} /><path d="M66 46c6 22 54 22 60 0l-9-4c-6 12-36 12-42 0z" fill={M} /><path d="M60 128h72v10H60z" fill={R} /></g>
    </>
  ),
  watches: (
    <>
      <g className="art-b"><path d="M116 74h34v-14h-34zM108 78h50l8 14v62h-66V92z" fill={M} /><rect x="112" y="104" width="42" height="30" fill={W} /><rect x="124" y="46" width="18" height="16" rx="3" fill={R} /></g>
      <g className="art-a"><path d="M50 40h36l4 32H46zM46 128h44l-4 34H50z" fill={D} /><circle cx="68" cy="100" r="36" fill={G} /><circle cx="68" cy="100" r="27" fill={W} /><path d="M68 82v18l12 8" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </>
  ),
  books: (
    <>
      <g className="art-a"><rect x="34" y="124" width="128" height="26" rx="4" fill={G} /><path d="M46 130h116v14H46z" fill={W} /><rect x="44" y="96" width="112" height="26" rx="4" fill={R} /><path d="M44 102h100v14H44z" fill={W} /></g>
      <g className="art-b"><path d="m54 88 92-26 7 22-92 26z" fill={D} /><path d="m64 88 83-23 4 13-83 23z" fill={W} /></g>
    </>
  ),
  samples: (
    <>
      <g className="art-a"><path d="M34 82h92v78H34z" fill={K} /><path d="M70 82h20v78H70z" fill={KD} /><path d="m34 82 14-24h64l14 24z" fill={KD} /></g>
      <g className="art-b"><path d="M112 106h58v54h-58z" fill={K} /><path d="M134 106h14v54h-14z" fill={R} /><path d="M118 146h10M154 146h10" stroke={KD} strokeWidth="4" /></g>
    </>
  ),
  travel: (
    <>
      <g className="art-b"><path d="M78 40h34v26h-8V48H86v18h-8z" fill={D} /><rect x="46" y="64" width="98" height="92" rx="10" fill={G} /><path d="M66 64h8v92h-8zM116 64h8v92h-8z" fill={M} opacity=".6" /><circle cx="66" cy="160" r="7" fill={D} /><circle cx="124" cy="160" r="7" fill={D} /></g>
      <g className="art-a"><rect x="110" y="92" width="52" height="68" rx="5" fill={R} /><circle cx="136" cy="120" r="13" fill="none" stroke={W} strokeWidth="4" /><path d="M123 120h26M122 146h28" stroke={W} strokeWidth="4" /></g>
    </>
  ),
} as const;

export type ItemArtName = keyof typeof art;

export function ItemArt({ name, className = "" }: { name: ItemArtName; className?: string }) {
  return (
    <svg viewBox="0 0 190 190" className={className} aria-hidden>
      <ellipse cx="96" cy="166" rx="74" ry="7" fill={D} opacity=".1" />
      {art[name]}
    </svg>
  );
}

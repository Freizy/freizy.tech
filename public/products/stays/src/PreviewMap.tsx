import { useId, useState, type ReactNode } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { useDemo } from './demo';
import { campuses, money, unit, type Stay } from './stays';

// An offline neighbourhood illustration; listing directions use the Maps link in Details.
function MapArtwork() {
  const { campus } = useDemo();
  const city = campuses[campus];
  const roads = useId();
  return (
    <svg className="map-art" viewBox="0 0 340 660" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id={roads} patternUnits="userSpaceOnUse" width="84" height="112" patternTransform="rotate(26)">
          <path d="M0 11H84M0 35H65L72 40H84M0 88H56V62H84M12 0V112M28 0V34M55 0V87M60 90V112M77 0V62M12 51H45V88M30 88V112" fill="none" stroke="#8797ab" opacity=".4" strokeWidth=".6" />
        </pattern>
      </defs>
      <rect width="340" height="660" fill="#34465d" />
      <rect width="340" height="660" fill={`url(#${roads})`} />
      <path fill="#2c6855" d="M0 312L0 0H340V465L316 413L308 328L264 308L226 220L216 239L195 226L163 249L137 321L94 338L80 307L60 333L44 347Z" />
      <path fill="#11645c" d="M0 0H309L301 66L225 102L216 65L178 103L147 129L98 187L65 179L44 275L22 292L0 243ZM340 187L275 214L248 181L267 148L319 98L340 84Z" />
      <path fill="#257158" d="M6 141L47 74L72 82L72 127L120 75L175 52L156 0H211L196 43L168 83L95 138L36 240L24 245L45 170Z" />
      <path d="M28 0L83 141L75 198L100 243L59 333L67 407L98 416M256 0L230 44L254 101L213 166L232 249L255 257L273 186L330 132M0 220L57 163L115 147L121 183L158 192L184 164L309 191L340 231M115 147L96 84L118 39" stroke="#70a186" strokeWidth=".8" fill="none" opacity=".65" />
      <path fill="#2b6956" d="M115 373L150 328L196 307L209 328L168 389L130 422L107 415L124 384ZM27 395L48 401L18 452L6 430ZM182 419L214 397L242 398L248 411L222 425L187 459L173 445Z" />
      {(city === 'Accra' || city === 'Cape Coast') && <path d="M0 599L32 600L135 563L295 544L340 508V660H0Z" fill="#1e4279" />}
      <g fill="none" stroke="#93a3ba" strokeLinejoin="round">
        <path strokeWidth="2" d="M269 0L243 28L216 47L187 119L189 177L169 205L178 235L197 285L184 345L176 407L187 481L185 533L152 570L41 594L0 617M0 355L52 376L82 424L134 448L196 436L235 416L314 405L340 382" />
        <path strokeWidth="1.5" d="M0 546L82 488L109 467L173 454L215 440L260 423L340 408M93 330L98 389L108 459L156 533L218 521L258 475L265 419L248 370L340 316M340 313L276 275L236 214L223 151L257 105L322 0" />
        <path d="M14 292L68 351L131 374L188 352L251 297L310 366L340 363M2 433L72 441L174 400L222 378L256 321L234 282L114 354L39 355M45 578L28 535L54 489L39 429L19 382L74 393L109 364L106 336L178 267L232 266M9 120L135 70L162 8L167 116L116 197L25 255L0 247M311 540L283 442L336 463M66 504L93 526L142 491L178 506L244 493L269 456L340 483" />
      </g>
      <g textAnchor="middle" fill="#e2eaf3" stroke="#253346" strokeWidth="2.3" style={{ paintOrder: 'stroke' }} fontSize="11" fontWeight="600">
        {city === 'Accra' ? (
          <>
            <text x="190" y="140" fontSize="15">Aburi</text>
            <text x="134" y="187">Akwapem South</text>
            <text x="47" y="311">Haatso</text>
            <text x="198" y="244" fontSize="14">Madina</text>
            <text x="294" y="280" fontSize="14">Adenta</text>
            <text x="154" y="316" fontSize="15">Legon</text>
            <text x="249" y="403">East Legon</text>
            <text x="86" y="410">Achimota</text>
            <text x="199" y="491">Kotoka</text>
            <text x="310" y="508">Teshie</text>
          </>
        ) : <text x="166" y="237" fontSize="20">{campus}</text>}
        <text x="146" y="543" fontSize="22">{city}</text>
      </g>
    </svg>
  );
}

export function PreviewMap({ children }: { children: ReactNode }) {
  const { nearby, showListing } = useDemo();
  const [verified, setVerified] = useState<boolean | null>(null);
  const [active, setActive] = useState<Stay | null>(null);
  const shown = nearby.filter(stay => verified === null || verified === stay.verified);

  return (
    <div className="map-view">
      <MapArtwork />
      {children}
      <div className="map-key">
        {[true, false].map(value => (
          <button type="button" key={String(value)} aria-pressed={verified === value} onClick={() => {
            setActive(null);
            setVerified(current => current === value ? null : value);
          }}>{value ? 'Verified' : 'Unverified'}</button>
        ))}
        <span>{shown.length} on map</span>
      </div>
      {shown.map(stay => (
        <button type="button" key={stay.name} className={`map-pin ${stay.verified ? '' : 'unverified'}`}
          aria-label={`Show ${stay.name} on map`} aria-pressed={active === stay}
          style={{ left: `${stay.point[0]}%`, top: `${stay.point[1]}%` }}
          onClick={() => setActive(prev => prev === stay ? null : stay)}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="7.3" r="6.3" /><rect x="10.8" y="15" width="2.4" height="8" rx="1.2" />
          </svg>
        </button>
      ))}
      {!shown.length && <button type="button" className="reset-map" onClick={() => setVerified(null)}>No matches. Show all places</button>}
      {active && (
        <div className="map-info">
          <button type="button" onClick={() => showListing(active)}>
            <img src={active.photos[0]} alt="" />
            <span><b>{active.name}</b>{money(active.price)} / {unit(active)}</span>
            <ChevronRight />
          </button>
          <button type="button" onClick={() => setActive(null)} aria-label="Close map result"><X /></button>
        </div>
      )}
    </div>
  );
}
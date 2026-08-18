// Shared "BP" monogram seal, reused on the lock screen, nav, watermark, and footer.
export function GateSeal(props) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" {...props}>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <path id="archTop" d="M 28,100 A 72,72 0 0 1 172,100" fill="none" />
      <text fontFamily="var(--sans)" fontSize="11" letterSpacing="3.5">
        <textPath href="#archTop" startOffset="50%" textAnchor="middle">
          BY PROVIDENCE
        </textPath>
      </text>
      <path
        d="M100,66 L103,78 L115,80 L103,82 L100,94 L97,82 L85,80 L97,78 Z"
        fill="currentColor"
      />
      <text className="monogram" x="74" y="140" fontSize="88" textAnchor="middle" fontWeight="500">
        B
      </text>
      <text className="monogram" x="126" y="140" fontSize="88" textAnchor="middle" fontWeight="500">
        P
      </text>
      <text
        x="100"
        y="163"
        fontFamily="var(--sans)"
        fontSize="9.5"
        letterSpacing="3"
        textAnchor="middle"
      >
        NEW YORK · MMXXVI
      </text>
    </svg>
  );
}

export function SimpleSeal(props) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" {...props}>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text className="monogram" x="74" y="140" fontSize="88" textAnchor="middle" fontWeight="500">
        B
      </text>
      <text className="monogram" x="126" y="140" fontSize="88" textAnchor="middle" fontWeight="500">
        P
      </text>
    </svg>
  );
}

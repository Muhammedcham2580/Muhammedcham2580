export default function HeroArt() {
  return (
    <svg viewBox="0 0 480 420" className="hero-svg" aria-hidden="true">
      <circle cx="240" cy="210" r="190" fill="#fff3d6" />
      {/* sun */}
      <g className="sun">
        <circle cx="380" cy="90" r="34" fill="#ffc93c" />
        <g stroke="#ffc93c" strokeWidth="6" strokeLinecap="round">
          <line x1="380" y1="36" x2="380" y2="22" />
          <line x1="380" y1="144" x2="380" y2="158" />
          <line x1="326" y1="90" x2="312" y2="90" />
          <line x1="434" y1="90" x2="448" y2="90" />
          <line x1="342" y1="52" x2="332" y2="42" />
          <line x1="418" y1="128" x2="428" y2="138" />
          <line x1="418" y1="52" x2="428" y2="42" />
          <line x1="342" y1="128" x2="332" y2="138" />
        </g>
      </g>
      {/* cloud */}
      <g className="cloud" fill="#fff">
        <ellipse cx="110" cy="96" rx="40" ry="20" />
        <ellipse cx="140" cy="84" rx="28" ry="22" />
        <ellipse cx="86" cy="88" rx="22" ry="16" />
      </g>
      {/* ground */}
      <path d="M40 330 Q240 280 440 330 L440 360 Q240 400 40 360Z" fill="#3fb68b" />
      {/* school house */}
      <rect x="150" y="190" width="180" height="140" rx="8" fill="#ffffff" stroke="#1f3a5f" strokeWidth="4" />
      <path d="M136 198 L240 120 L344 198Z" fill="#ff6b5b" stroke="#1f3a5f" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="240" cy="168" r="14" fill="#ffc93c" stroke="#1f3a5f" strokeWidth="3" />
      <rect x="215" y="262" width="50" height="68" rx="25" fill="#5b8def" stroke="#1f3a5f" strokeWidth="4" />
      <rect x="168" y="215" width="38" height="34" rx="6" fill="#bfe3ff" stroke="#1f3a5f" strokeWidth="4" />
      <rect x="274" y="215" width="38" height="34" rx="6" fill="#bfe3ff" stroke="#1f3a5f" strokeWidth="4" />
      {/* ABC blocks */}
      <g fontFamily="var(--font-head), Arial" fontWeight="700" fontSize="26" textAnchor="middle">
        <rect x="60" y="286" width="44" height="44" rx="8" fill="#ff6b5b" />
        <text x="82" y="317" fill="#fff">A</text>
        <rect x="108" y="286" width="44" height="44" rx="8" fill="#5b8def" />
        <text x="130" y="317" fill="#fff">B</text>
        <rect x="84" y="240" width="44" height="44" rx="8" fill="#ffc93c" />
        <text x="106" y="271" fill="#1f3a5f">C</text>
      </g>
      {/* tree */}
      <rect x="378" y="260" width="12" height="70" rx="4" fill="#8a5a3b" />
      <circle cx="384" cy="244" r="34" fill="#3fb68b" />
      <circle cx="364" cy="262" r="20" fill="#36a07a" />
      {/* balloon */}
      <g className="balloon">
        <path d="M64 200 Q70 230 60 260" stroke="#1f3a5f" strokeWidth="2" fill="none" />
        <ellipse cx="64" cy="180" rx="20" ry="24" fill="#b07cf0" />
      </g>
    </svg>
  );
}

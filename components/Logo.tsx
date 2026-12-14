export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={`logo${light ? " logo-light" : ""}`} aria-label="FABU Memorial Daycare home">
      <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="14" fill="#ff6b5b" />
        <circle cx="36" cy="12" r="6" fill="#ffc93c" />
        <path d="M12 36V20l12-8 12 8v16" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="20" y="26" width="8" height="10" rx="2" fill="#fff" />
      </svg>
      <span className="logo-text">
        <strong>FABU</strong>
        <small>Memorial Daycare</small>
      </span>
    </a>
  );
}

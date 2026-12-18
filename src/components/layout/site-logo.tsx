import Link from "next/link";

export default function SiteLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="SenSa Beauty and Spa home">
      <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22" stroke="#c9a227" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="18.5" stroke="#c9a227" strokeWidth="0.75" opacity="0.6" />
        <path d="M31 15c-2-2.4-5-3.4-8-2.6C19.4 13.3 17 16 17.4 19.4c.4 3.7 3.8 5 7.2 6 3 .9 5.4 1.8 5.6 4 .2 2.7-2.4 4.6-5.6 4.6-3 0-5.8-1.4-7.6-3.8" stroke="#c1272d" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M33 10c1.8.2 3.2 1.4 3.8 3.2-1.9.3-3.6-.4-4.7-1.9.2-.5.5-.9.9-1.3Z" fill="#c9a227" />
      </svg>
      <span className="leading-none">
        <span className={`type-script-sm block ${dark ? "text-ink" : "text-cream"}`}>SenSa</span>
        <span className="type-overline block text-gold">Beauty &amp; Spa</span>
      </span>
    </Link>
  );
}

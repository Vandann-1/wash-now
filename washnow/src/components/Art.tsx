import Image from "next/image";
import { photos } from "@/data/content";

type Kind = keyof typeof photos;

const alt: Record<Kind, string> = {
  hero: "Car being foam washed in a parking space",
  exterior: "Exterior foam wash on a car",
  interior: "Car interior being cleaned",
};

/** Shows the owner's photo when one is set, otherwise an original illustration. */
export function Art({ kind, className = "", priority = false }: { kind: Kind; className?: string; priority?: boolean }) {
  const src = photos[kind];
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image src={src} alt={alt[kind]} fill priority={priority} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      ) : kind === "interior" ? <Interior label={alt[kind]} /> : <Exterior label={alt[kind]} foam={kind === "hero"} />}
    </div>
  );
}

function Exterior({ label, foam }: { label: string; foam: boolean }) {
  const bubbles = [[150,212,26],[183,196,18],[212,208,22],[128,238,17],[244,196,13],[170,232,20],[205,236,14],[300,150,10],[322,136,15],[346,150,9],[108,262,10]];
  return (
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" className="size-full" role="img" aria-label={label}>
      <rect width="600" height="440" fill="#dfe8da" />
      <rect y="318" width="600" height="122" fill="#52645a" />
      {/* painted parking bay */}
      <path d="M70 440 118 340H482L530 440" fill="none" stroke="#f3f5f0" strokeWidth="9" />
      <ellipse cx="300" cy="345" rx="225" ry="17" fill="#17251e" opacity=".35" />
      {/* body */}
      <path d="M78 300c-8-42 2-70 38-80l66-14 50-58c11-13 26-20 44-20h92c24 0 43 9 58 27l42 52 45 10c24 6 35 22 35 45v38c0 9-6 15-15 15H93c-8 0-13-6-15-15Z" fill="#17251e" />
      <path d="m207 204 41-48c7-8 16-12 27-12h35v60Z" fill="#cfe7ee" />
      <path d="M326 144h41c17 0 30 6 40 19l33 41H326Z" fill="#cfe7ee" />
      <path d="m223 204 45-55M344 196l30-38" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8" />
      <path d="M318 214v90M214 214c-9 26-9 62 0 90" stroke="#52645a" strokeWidth="3" fill="none" />
      <path d="M270 232h26M392 232h26" stroke="#b6e66c" strokeWidth="7" strokeLinecap="round" />
      <path d="M522 244h-30c0 17 13 25 30 24Z" fill="#b6e66c" />
      <path d="M80 244h24c0 13-9 21-22 21Z" fill="#e8705a" />
      {[170, 432].map((x) => (
        <g key={x}>
          <circle cx={x} cy="308" r="49" fill="#dfe8da" opacity=".25" />
          <circle cx={x} cy="310" r="41" fill="#0c1410" />
          <circle cx={x} cy="310" r="22" fill="#e9eee7" />
          <circle cx={x} cy="310" r="7" fill="#52645a" />
        </g>
      ))}
      {bubbles.map(([x, y, r], i) => (
        <g key={i} opacity={foam || i < 7 ? 1 : 0}>
          <circle cx={x} cy={y} r={r} fill="#fff" />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.22} fill="#cfe7ee" />
        </g>
      ))}
      {/* bucket */}
      <path d="M505 330h62l-8 62h-46Z" fill="#b6e66c" />
      <path d="M509 331c3-34 51-34 54 0" fill="none" stroke="#17251e" strokeWidth="5" />
      <circle cx="523" cy="328" r="11" fill="#fff" /><circle cx="540" cy="323" r="14" fill="#fff" /><circle cx="555" cy="329" r="9" fill="#fff" />
    </svg>
  );
}

function Interior({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" className="size-full" role="img" aria-label={label}>
      <rect width="600" height="440" fill="#dfe8da" />
      <path d="M40 40h520l40 190H0Z" fill="#cfe7ee" />
      <path d="m120 70-50 130M165 70l-30 80" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
      <path d="M0 230c120-42 480-42 600 0v210H0Z" fill="#17251e" />
      <path d="M0 262c130-30 470-30 600 0" stroke="#52645a" strokeWidth="6" fill="none" />
      <rect x="330" y="270" width="130" height="78" rx="12" fill="#52645a" />
      <path d="M348 298h62M348 320h92" stroke="#b6e66c" strokeWidth="7" strokeLinecap="round" />
      {[486, 530].map((x) => <rect key={x} x={x} y="278" width="30" height="58" rx="10" fill="#52645a" />)}
      <circle cx="170" cy="360" r="112" fill="none" stroke="#0c1410" strokeWidth="30" />
      <path d="M62 360h216M170 360v110" stroke="#0c1410" strokeWidth="24" />
      <circle cx="170" cy="360" r="34" fill="#52645a" />
      {/* microfibre cloth */}
      <path d="M370 204c34-24 96-20 120 4 12 14-2 42-24 44-30 3-60 20-92 6-24-11-24-39-4-54Z" fill="#b6e66c" />
      <path d="M388 216c28-12 60-12 84 2M392 238c22-6 46-2 62-8" stroke="#52645a" strokeWidth="3" fill="none" />
      {[[520,190,15],[548,218,8],[338,196,9]].map(([x,y,r]) => (
        <path key={x} d={`M${x} ${y-r}q2 ${r-2} ${r} ${r}q-${r-2} 2-${r} ${r}q-2-${r-2}-${r}-${r}q${r-2}-2 ${r}-${r}Z`} fill="#fff" />
      ))}
    </svg>
  );
}

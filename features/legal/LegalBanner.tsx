/** QR-like squares, the same on every render. They fade out towards the title in the middle. */
const COLUMNS = 64;
const ROWS = 18;
const isFilled = (index: number) => {
  const wave = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return wave - Math.floor(wave) < 0.4;
};
const SQUARES = Array.from({ length: COLUMNS * ROWS }, (_, index) => index)
  .filter(isFilled)
  .map(
    (index) =>
      `M${(index % COLUMNS) * 20 + 4} ${Math.floor(index / COLUMNS) * 20 + 4}h12v12h-12z`,
  )
  .join("");

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0"/></filter><rect width="220" height="220" filter="url(#n)"/></svg>',
)}")`;

const GRADIENT = [
  "radial-gradient(75% 130% at 0% 12%, #00c4cc 0%, rgb(0 196 204 / 0.55) 28%, rgb(0 196 204 / 0.15) 58%, transparent 85%)",
  "radial-gradient(70% 120% at 102% 105%, #13b3bf 0%, rgb(19 179 191 / 0.5) 30%, rgb(19 179 191 / 0.12) 60%, transparent 85%)",
  "radial-gradient(70% 110% at 70% -10%, #2560a8 0%, rgb(37 96 168 / 0.4) 45%, transparent 90%)",
  "linear-gradient(160deg, #17406b, #102c52)",
].join(",");

type LegalBannerProps = { title: string; updated?: string };

const LegalBanner = ({ title, updated }: LegalBannerProps) => (
  <header
    className="relative isolate flex min-h-64 flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl px-6 py-16 text-center text-white md:min-h-[26rem] md:gap-6 md:rounded-[2.5rem]"
    style={{ backgroundImage: GRADIENT }}
  >
    <div
      aria-hidden
      className="absolute inset-0 -z-10 opacity-35 mix-blend-soft-light"
      style={{ backgroundImage: GRAIN }}
    />
    <svg
      aria-hidden
      viewBox={`0 0 ${COLUMNS * 20} ${ROWS * 20}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 -z-10 size-full opacity-20 [mask-image:linear-gradient(90deg,#000,transparent_32%,transparent_68%,#000)]"
    >
      <path d={SQUARES} fill="currentColor" />
    </svg>
    <h1 className="max-w-4xl text-[clamp(1.375rem,7vw,2.25rem)] leading-tight font-medium text-balance md:text-6xl">
      {title}
    </h1>
    {updated && <p className="text-base text-white/90 md:text-lg">{updated}</p>}
  </header>
);

export default LegalBanner;

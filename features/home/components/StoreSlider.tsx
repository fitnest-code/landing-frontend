import RemoteImage from "@/components/common/RemoteImage";
import { cn } from "@/lib/utils";

export type StoreSlide = {
  key: string;
  name: string;
  subtitle: string;
  badge?: string;
  image: string;
  href: string;
  external: boolean;
};

// One set of cards must be wider than the strip, or the loop would show a gap.
const MIN_CARDS = 12;
const SECONDS_PER_CARD = 6;

/** Same idea as GymSlider, but dark poster cards like the payment ones, moving the other way. */
const StoreSlider = ({ stores }: { stores: StoreSlide[] }) => {
  const set = Array.from({ length: Math.ceil(MIN_CARDS / (stores.length || 1)) }, () => stores).flat();
  const cards = [...set, ...set];

  return (
    <div className="mx-[calc(50%-50vw)] -my-4 overflow-hidden mask-[linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] py-4 motion-reduce:overflow-x-auto motion-reduce:mask-none">
      <ul
        className="flex w-max animate-marquee [animation-direction:reverse] hover:[animation-play-state:paused] has-[:focus-visible]:[animation-play-state:paused]"
        style={{ animationDuration: `${set.length * SECONDS_PER_CARD}s` }}
      >
        {cards.map((store, index) => {
          // Copies stay clickable, but keyboard and screen readers meet each store once.
          const isCopy = index >= stores.length;
          return (
            <li
              key={index}
              aria-hidden={isCopy || undefined}
              className={cn("w-72 shrink-0 pr-5 md:w-80", isCopy && "motion-reduce:hidden")}
            >
              <a
                href={store.href}
                target={store.external ? "_blank" : undefined}
                rel={store.external ? "noopener noreferrer" : undefined}
                tabIndex={isCopy ? -1 : undefined}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#06263c] text-center text-white transition-[translate,box-shadow] duration-300 hover:shadow-[0_16px_32px_rgba(2,22,42,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan motion-safe:hover:-translate-y-1.5"
              >
                <div className="relative aspect-square overflow-hidden mask-b-from-70%">
                  <RemoteImage
                    src={store.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                    sizes="304px"
                  />
                </div>
                {store.badge && (
                  <span className="absolute top-4 right-4 rounded-full bg-cyan px-3 py-1 text-sm font-semibold text-brand">
                    {store.badge}
                  </span>
                )}
                <div className="relative -mt-4 px-6 pb-6">
                  <p className="truncate text-2xl leading-tight">{store.name}</p>
                  <p className="mt-1 truncate text-sm text-white/85">{store.subtitle}</p>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default StoreSlider;

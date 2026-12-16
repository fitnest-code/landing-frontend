import Image from "next/image";
import Container from "@/components/common/Container";
import { NumberTicker } from "@/components/animation";
import { getLandingStatsServer } from "@/lib/api/landing";
import { getMessages } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";

const COLUMNS = [
  { photos: ["pic1.jpg", "first.png", "coach-about-hero.webp"], className: "" },
  { photos: ["mesqZaliSecHeroImg.jpg", "third.png", "hallCaruselImg1.jpg"], className: "[animation-direction:reverse]" },
  { photos: ["startChanging.jpg", "woman-coach-placeholder.webp", "wellness.png"], className: "max-sm:hidden" },
];

const AboutHeroSection = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.about;
  const landingStats = await getLandingStatsServer(locale);
  const stats = [
    { value: landingStats?.gymCount, label: t.gymsLabel },
    { value: landingStats?.packageCount, label: t.packagesLabel },
    { value: 3, label: t.languagesLabel },
    { value: 11, label: t.teamLabel },
  ].filter((stat) => stat.value);

  return (
    <>
      <section className="px-3 pt-3 md:px-5">
        <div className="relative grid overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#011729,#0a2a47_55%,#14426a)] text-white lg:min-h-[clamp(520px,44vw,720px)] lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-6 p-6 py-12 md:p-12 xl:pl-16">
            <h1 className="text-[2rem] leading-[1.15] font-medium text-balance md:text-5xl xl:text-6xl">
              {/* The line break in the text is meant for a full-width title. */}
              {t.title.replace("\n", " ")}
            </h1>
            <p className="max-w-lg text-base leading-7 text-pretty text-white/80 md:text-lg">{t.description}</p>
          </div>
          <div aria-hidden className="relative h-80 sm:h-96 lg:h-auto">
            <div className="absolute inset-0 grid grid-cols-2 gap-3 overflow-hidden px-3 mask-y-from-85% sm:grid-cols-3 lg:gap-4 lg:px-0 lg:pr-4">
              {COLUMNS.map(({ photos, className }, index) => (
                <div key={index} className={cn("flex h-max flex-col animate-marquee-up", className)}>
                  {/* Twice, so the loop has no seam. */}
                  {[...photos, ...photos].map((photo, position) => (
                    <div key={position} className="pb-3 lg:pb-4">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white/10">
                        <Image
                          src={`/images/${photo}`}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 17vw, (min-width: 640px) 33vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Container className="pt-10 md:pt-14">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-base text-desc-2 dark:text-title">{stat.label}</dt>
              <dd className="text-5xl font-medium text-heading md:text-6xl">
                <NumberTicker value={Number(stat.value)} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </>
  );
};

export default AboutHeroSection;

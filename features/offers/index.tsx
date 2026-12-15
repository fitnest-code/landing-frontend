import Container from "@/components/common/Container";
import { getMessages } from "@/lib/i18n/server";
import { getSubscriptionPackagesServerCached } from "@/features/offers/api/subscription-packages";
import OffersHero from "@/features/offers/components/OffersHero";
import OffersActivateBanner from "@/features/offers/components/OffersActivateBanner";
import PlanFaq from "@/features/offers/components/PlanFaq";
import PlanPicker, {
  type PlanDuration,
} from "@/features/offers/components/PlanPicker";
import Reveal from "@/features/home/components/Reveal";

type OffersPageProps = {
  searchParams: Promise<{
    type?: string | string[];
    month?: string | string[];
  }>;
};

const toDuration = (value?: string): PlanDuration => {
  const month = Number(value);
  if (month === 3 || month === 6 || month === 12) return month;
  return 1;
};

const OffersPage = async ({ searchParams }: OffersPageProps) => {
  const search = await searchParams;
  const selectedMonth = Array.isArray(search.month)
    ? search.month[0]
    : search.month;
  const { locale } = await getMessages();

  let packages: Awaited<
    ReturnType<typeof getSubscriptionPackagesServerCached>
  >["items"] = [];
  try {
    packages = (await getSubscriptionPackagesServerCached(locale)).items;
  } catch {
    packages = [];
  }

  return (
    <div className="relative isolate text-ink">
      {/* Fine dots that start behind the navbar and fade out before the cards, kept clear of the text. */}
      <div
        aria-hidden
        className="absolute inset-x-0 -top-[var(--fn-navbar-height,5.5rem)] -z-10 h-[560px] bg-[radial-gradient(currentColor_1px,transparent_1.5px)] bg-[length:14px_14px] bg-top text-brand/20 mask-[radial-gradient(ellipse_45%_50%_at_50%_55%,transparent_40%,black),linear-gradient(black_35%,transparent)] mask-intersect dark:text-white/15"
      />
      <Reveal variant="scale">
      <section className="pt-12 md:pt-20">
        <Container className="flex flex-col gap-12 md:gap-16">
          <OffersHero />
          <PlanPicker
            packages={packages}
            initialDuration={toDuration(selectedMonth)}
          />
        </Container>
      </section>
      </Reveal>
      <Container className="flex flex-col gap-[68px] py-16 md:py-20">
        <PlanFaq />
        <OffersActivateBanner />
      </Container>
    </div>
  );
};

export default OffersPage;

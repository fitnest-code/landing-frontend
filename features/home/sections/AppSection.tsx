import { getMessages } from "@/lib/i18n/server";
import FocusZoom from "@/components/animation/FocusZoom";
import Container from "@/components/common/Container";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants/app-links";
import { getLandingStats } from "@/lib/api/landing-server";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import { AppFeatures, AppPhone } from "../components/AppShowcase";
import SectionHeading from "../components/SectionHeading";

const ASSETS = "/images/home/fitnest-app";

const AppSection = async () => {
  const { messages } = await getMessages();
  const t = messages.home;
  const stats = await getLandingStats();
  const appFeatures = t.appFeatures.map((feature) => ({
    ...feature,
    desc: withGymCount(feature.desc, stats?.gymCount),
  }));

  return (
    <section className="bg-page">
      <FocusZoom
        background={
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,#e9fbfc_10%,#8ee9ec_60%,#1fcfd3)] dark:bg-[linear-gradient(160deg,#04293d_10%,#04495a_60%,#078a93)]">
            {/* Soft light falling from the top, like a studio lamp. */}
            <div className="absolute -inset-x-1/4 -top-1/2 -bottom-1/4 -z-10 rotate-[24deg] bg-[linear-gradient(90deg,transparent_18%,rgb(255_255_255/0.75)_27%,transparent_34%,transparent_42%,rgb(255_255_255/0.9)_52%,transparent_60%,rgb(255_255_255/0.5)_67%,transparent_74%)] blur-2xl dark:opacity-15" />
          </div>
        }
      >
        <Container className="flex flex-col relative items-center gap-7 pb-12 md:pb-16 lg:short:pb-8">
          <AppPhone />

          <SectionHeading
            centered
            title={t.appHeading}
            titleClassName="relative z-10 text-brand-navy dark:text-white md:text-6xl md:leading-[1.1] xl:text-7xl xl:leading-[1.1] lg:short:text-5xl"
          />

          <AppFeatures features={appFeatures} />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              <img
                src={`${ASSETS}/light/app-store.svg`}
                alt="Download on the App Store"
                width={144}
                height={48}
                className="h-11 w-auto md:h-12"
              />
            </a>
            <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
              <img
                src={`${ASSETS}/light/google-play.svg`}
                alt="Get it on Google Play"
                width={162}
                height={48}
                className="h-11 w-auto md:h-12"
              />
            </a>
          </div>
        </Container>
      </FocusZoom>
    </section>
  );
};

export default AppSection;

import Image from "next/image";
import { Reveal } from "@/components/animation";
import { getMessages } from "@/lib/i18n/server";
import StoreBadges from "./StoreBadges";

/** Invites to install the app: a code to scan on a computer, the store buttons on a phone. */
const AppDownload = async () => {
  const { messages } = await getMessages();
  const t = messages.home;

  return (
    <section className="relative isolate grid items-center overflow-hidden rounded-3xl bg-(image:--fn-panel) text-heading xl:grid-cols-[1.3fr_1fr]">
      {/* A soft glow behind the logo. */}
      <div
        aria-hidden
        className="absolute right-0 bottom-0 -z-10 size-[42rem] translate-x-1/4 translate-y-1/4 rounded-full bg-[radial-gradient(circle,rgb(0_219_219/0.4),transparent_65%)]"
      />
      <div className="flex flex-col gap-8 p-6 pt-10 md:gap-10 md:p-12 lg:p-16">
        <div className="flex flex-col gap-4">
          <h2 className="text-[2rem] leading-[1.15] font-medium text-balance md:text-5xl">{t.downloadTitle}</h2>
          <p className="max-w-md text-base leading-7 text-pretty text-ink/75 dark:text-white/80 md:text-lg">{t.downloadDescription}</p>
        </div>
        {/* Scanning is for people on a computer; on a phone only the store buttons are left. */}
        <div className="flex w-full max-w-xl items-center gap-7 md:rounded-3xl md:border md:border-white md:bg-white/60 dark:md:border-white/15 dark:md:bg-white/[0.07] md:p-5">
          <div className="hidden size-44 shrink-0 rounded-2xl bg-white p-4 md:block">
            {/* Enlarged, to leave out the frame drawn around the code. */}
            <div className="overflow-hidden">
              <Image src="/icons/payment-options/qr.svg" alt="" width={144} height={144} className="size-full scale-[1.2]" />
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col md:gap-5">
            <p className="hidden flex-col gap-1 border-b border-ink/10 pb-5 text-base leading-6 text-ink/75 dark:border-white/15 dark:text-white/80 md:flex">
              <span className="text-2xl font-medium text-heading">{t.qrDownloadTitle}</span>
              {t.qrDownloadSubtitle}
            </p>
            <StoreBadges dark />
          </div>
        </div>
      </div>
      <Reveal variant="scale" className="flex justify-center px-6 pb-12 xl:py-12 xl:pr-16">
        <Image
          src="/images/fitnest-3d.webp"
          alt=""
          width={974}
          height={977}
          unoptimized
          className="h-auto w-52 drop-shadow-[0_30px_40px_rgb(1_23_41/0.3)] md:w-72 xl:w-full xl:max-w-[24rem]"
        />
      </Reveal>
    </section>
  );
};

export default AppDownload;

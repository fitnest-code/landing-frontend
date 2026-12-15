import Image from "next/image";
import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import Container from "@/components/common/Container";
import { cn } from "@/lib/utils";
import CtaLink from "../components/CtaLink";
import SectionHeading from "../components/SectionHeading";

const CARD = "rounded-3xl bg-black/[0.04] p-6 dark:bg-white/5";
// The body stands right of the middle in the picture; this position centres it.
const VISUAL = "object-cover object-[91.6%_50%]";

const BmiPreviewSection = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;

  const measures = [
    { label: t.heightLabel, value: "178", unit: "cm", icon: "person" },
    { label: t.weightLabel, value: "65", unit: "kg", icon: "scale" },
  ];
  const scale = [
    { label: t.bmiLow, dot: "bg-[#68B9FF]", active: false },
    { label: t.bmiNormal, dot: "bg-[#0FAD17] ring-4 ring-[#0FAD17]/25", active: true },
    { label: t.bmiOver, dot: "bg-[#FF9D02]", active: false },
    { label: t.bmiObese, dot: "bg-[#CC0D0D]", active: false },
  ];

  return (
    <section className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading centered title={t.bmiHeading} />
          <CtaLink href={addLocaleToPathname("/bmi", locale)}>{t.bmiCta}</CtaLink>
        </div>

        <div className="mx-auto grid w-full max-w-5xl items-center gap-5 lg:grid-cols-[1fr_28rem_1fr]">
          <div className="relative mx-auto aspect-square w-full max-w-md mask-[radial-gradient(closest-side,black_88%,transparent)] lg:order-2">
            <Image src="/images/home/bmi-visual.webp" alt="" fill sizes="1024px" className={cn(VISUAL, "dark:hidden")} />
            <Image
              src="/images/home/bmi-visual-dark.webp"
              alt=""
              fill
              sizes="1024px"
              className={cn(VISUAL, "hidden dark:block")}
            />
          </div>

          <div className="grid grid-cols-2 gap-5 lg:order-1 lg:grid-cols-1">
            {measures.map((item) => (
              <div key={item.label} className={cn(CARD, "flex flex-col items-center gap-2 text-center")}>
                <Image src={`/icons/home/${item.icon}.svg`} alt="" width={40} height={40} className="size-10" />
                <p className="text-sm text-title">{item.label}</p>
                <p className="text-2xl text-heading">
                  {item.value} <span className="text-sm text-title">{item.unit}</span>
                </p>
              </div>
            ))}
          </div>

          <ul className={cn(CARD, "grid grid-cols-2 gap-5 lg:order-3 lg:grid-cols-1 lg:gap-6")}>
            {scale.map((item) => (
              <li
                key={item.label}
                className={cn("flex items-center gap-4", item.active ? "font-medium text-heading" : "text-title")}
              >
                <span aria-hidden className={cn("size-3 shrink-0 rounded-full", item.dot)} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};

export default BmiPreviewSection;

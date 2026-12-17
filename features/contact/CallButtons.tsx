import { PhoneIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { toTelHref, WHATSAPP_CONTACT_HREF } from "@/lib/constants/app-links";
import type { Messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

const BUTTON =
  "flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan";

type CallButtonsProps = { phone: string; t: Messages["contact"]; className?: string };

const CallButtons = ({ phone, t, className }: CallButtonsProps) => (
  <div className={cn("flex flex-col gap-3", className)}>
    <a href={toTelHref(phone)} className={cn(BUTTON, "bg-cyan text-brand hover:bg-[#5cebeb] dark:hover:bg-white")}>
      <PhoneIcon aria-hidden size={20} />
      {t.callNow}
    </a>
    <a
      href={WHATSAPP_CONTACT_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(BUTTON, "border border-ink/15 bg-white/70 hover:border-cyan hover:bg-white dark:border-white/30 dark:bg-white/10 dark:hover:bg-white/20")}
    >
      <WhatsappLogoIcon aria-hidden size={20} />
      WhatsApp
    </a>
  </div>
);

export default CallButtons;

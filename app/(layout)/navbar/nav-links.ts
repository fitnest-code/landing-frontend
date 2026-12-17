import {
  BarbellIcon,
  BuildingsIcon,
  ChatCircleDotsIcon,
  CreditCardIcon,
  HandshakeIcon,
  IdentificationCardIcon,
  InfoIcon,
  QuestionIcon,
  ScalesIcon,
  StorefrontIcon,
  type Icon,
} from "@phosphor-icons/react";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";

export type NavLink = { href: string; label: string; hint?: string; Icon: Icon };

/** The header's links, the same for the desktop and the phone menu. */
export const useNavLinks = () => {
  const { t, locale } = useI18n();
  const to = (path: string) => addLocaleToPathname(path, locale);

  return {
    centers: [
      { href: to("/fitness-centers"), label: t.nav.halls, hint: t.nav.hallsHint, Icon: BarbellIcon },
      { href: to("/fit-market"), label: t.footer.fitStore, hint: t.nav.fitStoreHint, Icon: StorefrontIcon },
    ],
    plans: { href: to("/offers"), label: t.nav.plans, Icon: IdentificationCardIcon },
    bmi: { href: to("/bmi"), label: t.nav.bmi, Icon: ScalesIcon },
    payment: { href: to("/payment-options"), label: t.nav.payment, Icon: CreditCardIcon },
    becomePartner: { href: to("/partner"), label: t.footer.becomePartner, Icon: HandshakeIcon },
    corporate: { href: to("/corporate"), label: t.nav.corporate, Icon: BuildingsIcon },
    faq: { href: to("/faq"), label: t.nav.faq, Icon: QuestionIcon },
    company: [
      { href: to("/about"), label: t.footer.about, hint: t.nav.aboutHint, Icon: InfoIcon },
      { href: to("/contact"), label: t.footer.contact, hint: t.nav.contactHint, Icon: ChatCircleDotsIcon },
    ],
  } satisfies Record<string, NavLink | NavLink[]>;
};

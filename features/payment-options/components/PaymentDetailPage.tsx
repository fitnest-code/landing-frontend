import type { ReactNode } from "react";
import PaymentBanner from "@/features/home/sections/PaymentBanner";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { methodTexts, PAYMENT_METHODS, type PaymentMethodId } from "../methods";
import PaymentDetailHero from "./PaymentDetailHero";

/** What every payment method's page shares: its banner on top, the other methods at the end. */
const PaymentDetailPage = async ({ id, children }: { id: PaymentMethodId; children: ReactNode }) => {
  const { messages, locale } = await getMessages();
  const t = messages.paymentOptions;
  const method = PAYMENT_METHODS.find((item) => item.id === id)!;

  return (
    <div className="bg-page text-ink">
      <PaymentDetailHero
        image={method.picture}
        background={method.heroBackground}
        {...methodTexts(t, id)}
        back={{ href: addLocaleToPathname("/payment-options", locale), label: t[`${id}Detail`].back }}
        facts={
          id === "coin"
            ? undefined
            : [
                { value: t.zeroPercent, label: t.commission },
                { value: t.upTo12Months, label: t.installment },
              ]
        }
      />
      {children}
      <PaymentBanner title={t.otherTitle} exclude={id} />
    </div>
  );
};

export default PaymentDetailPage;

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition } from "react";
import StatusScreen, { statusMainAction, statusOtherAction } from "@/components/common/StatusScreen";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";

/** A page that could not load, for example while a service restarts. */
export default function PageError({ reset }: { reset: () => void }) {
  const { t, locale } = useI18n();
  const router = useRouter();

  return (
    <StatusScreen title={t.status.errorTitle} text={t.status.errorText}>
      <button
        type="button"
        // The data comes from the server, so it has to be asked again before the page is drawn.
        onClick={() =>
          startTransition(() => {
            router.refresh();
            reset();
          })
        }
        className={statusMainAction}
      >
        {t.status.retry}
      </button>
      <Link href={addLocaleToPathname("/", locale)} className={statusOtherAction}>
        {t.status.home}
      </Link>
    </StatusScreen>
  );
}

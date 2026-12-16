import Link from "next/link";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import StatusScreen, { statusMainAction, statusOtherAction } from "./StatusScreen";

const NotFoundScreen = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.status;

  return (
    <StatusScreen code404 title={t.notFoundTitle} text={t.notFoundText}>
      <Link href={addLocaleToPathname("/", locale)} className={statusMainAction}>
        {t.home}
      </Link>
      <Link href={addLocaleToPathname("/fitness-centers", locale)} className={statusOtherAction}>
        {t.gyms}
      </Link>
    </StatusScreen>
  );
};

export default NotFoundScreen;

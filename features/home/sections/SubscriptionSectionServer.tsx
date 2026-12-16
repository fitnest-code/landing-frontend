import SubscriptionSection from "./SubscriptionSection";
import { getLandingPackages } from "@/lib/api/landing-server";
import { getMessages } from "@/lib/i18n/server";

const SubscriptionSectionServer = async () => {
  const { locale } = await getMessages();
  return <SubscriptionSection packages={await getLandingPackages(locale)} />;
};

export default SubscriptionSectionServer;

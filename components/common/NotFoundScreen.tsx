import { getMessages } from "@/lib/i18n/server";
import GlassNumber from "./GlassNumber";

const NotFoundScreen = async () => {
  const { messages } = await getMessages();

  return (
    // The colour runs up behind the menu, so the space the layout keeps for it is taken back here.
    <section className="fn-status-screen -mt-[var(--fn-navbar-height,5.5rem)] flex min-h-svh flex-col items-center justify-center overflow-x-clip bg-(--behind) px-5 pt-[var(--fn-navbar-height,5.5rem)] [--behind:var(--color-cyan)] [--digits:var(--color-brand)] dark:[--behind:var(--color-brand-navy)] dark:[--digits:var(--color-cyan)]">
      <h1 className="sr-only">404. {messages.status.notFoundTitle}</h1>
      <GlassNumber />
    </section>
  );
};

export default NotFoundScreen;

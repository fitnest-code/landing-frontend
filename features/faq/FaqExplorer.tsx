"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import Container from "@/components/common/Container";
import QuestionList from "@/components/common/QuestionList";
import RemoteImage from "@/components/common/RemoteImage";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import { searchFaqs, type FaqGroup } from "./groups";

/** For categories without a picture of their own, in their order: subscriptions, support, then pictures that suit any topic. */
const PHOTOS = [
  "/images/faq/subscriptions.webp",
  "/images/faq/support.webp",
  "/images/faq/dumbbells.webp",
  "/images/faq/treadmill.webp",
  "/images/faq/pool.webp",
  "/images/faq/kettlebell.webp",
];

const BELOW_HEADER = "scroll-mt-[calc(var(--fn-navbar-height,5.5rem)+1.5rem)]";

type FaqExplorerProps = { groups: FaqGroup[]; title: string; description: ReactNode };

/** Search and a photo for each category on top, the questions of every category below. */
const FaqExplorer = ({ groups, title, description }: FaqExplorerProps) => {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(groups[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);
  const shown = searchFaqs(groups, query);
  const shownIds = shown.map(({ id }) => id).join();
  const countOf = (group: FaqGroup) => t.faq.count.replace("{n}", String(group.items.length));

  // The list on the left follows the category that is being read.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting);
        if (entered) setActiveId(entered.target.id);
      },
      { rootMargin: "-25% 0px -70%" },
    );
    listRef.current?.querySelectorAll("section").forEach((section) => watcher.observe(section));
    return () => watcher.disconnect();
  }, [shownIds]);

  return (
    <>
      <section className="px-(--fn-edge) pt-3">
        <div className="flex flex-col items-center gap-8 overflow-hidden rounded-3xl bg-(image:--fn-panel) pt-14 text-center text-heading md:gap-10 md:pt-20">
          <div className="flex flex-col items-center gap-4 px-5">
            <h1 className="max-w-3xl text-[2rem] leading-[1.2] font-medium text-balance md:text-5xl">{title}</h1>
            <p className="max-w-xl text-base leading-7 text-balance text-ink/75 dark:text-white/80 md:text-lg">{description}</p>
          </div>

          {groups.length > 0 && (
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                listRef.current?.scrollIntoView();
              }}
              className="w-full max-w-2xl px-5"
            >
              <div className="flex h-16 items-center gap-3 rounded-2xl bg-white p-2 pl-5 text-heading dark:bg-white/10 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-cyan">
                <MagnifyingGlassIcon aria-hidden size={22} className="shrink-0" />
                <input
                  type="search"
                  value={query}
                  maxLength={80}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.faq.searchPlaceholder}
                  aria-label={t.faq.searchPlaceholder}
                  className="h-full w-full min-w-0 bg-transparent text-base outline-none placeholder:text-ink/60"
                />
                <button type="submit" className="h-full shrink-0 cursor-pointer rounded-xl bg-cyan px-5 text-base font-medium text-brand transition-colors hover:bg-[#5cebeb] dark:hover:bg-white focus-visible:outline-2 focus-visible:outline-brand sm:px-7">
                  {t.faq.search}
                </button>
              </div>
            </form>
          )}

          {groups.length > 1 ? (
            <nav aria-label={t.faq.categories} className="w-full overflow-x-auto px-3 pb-3 [scrollbar-width:none] md:px-4 md:pb-4">
              <ul className="flex snap-x gap-3 md:gap-4">
                {groups.map((group, index) => (
                  <li key={group.id} className="min-w-44 flex-1 snap-start md:min-w-52">
                    <a
                      href={`#${group.id}`}
                      // A category can be hidden by the search: show everything again first.
                      onClick={() => setQuery("")}
                      className="relative isolate flex h-56 flex-col justify-end overflow-hidden rounded-2xl bg-brand-navy p-4 text-left text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cyan md:h-72 md:p-5"
                    >
                      <RemoteImage
                        src={group.imageUrl ?? PHOTOS[index % PHOTOS.length]}
                        alt=""
                        fill
                        sizes={groups.length < 4 ? "(min-width: 48rem) 50vw, 70vw" : "(min-width: 48rem) 25vw, 45vw"}
                        className="-z-20 object-cover object-[50%_30%]"
                      />
                      <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-brand-navy/95 via-brand-navy/35 to-transparent" />
                      <span className="text-lg leading-snug font-medium md:text-xl">{group.name}</span>
                      <span className="pt-1 text-sm text-white/80">{countOf(group)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <div aria-hidden className="h-6 md:h-10" />
          )}
        </div>
      </section>

      <Container className="py-section">
        <div ref={listRef} className={cn(BELOW_HEADER, "grid gap-10 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-16", groups.length < 2 && "lg:grid-cols-1")}>
          {groups.length > 1 && (
            <nav aria-label={t.faq.categories} className="max-lg:hidden">
              <ul className="sticky top-[calc(var(--fn-navbar-height,5.5rem)+1.5rem)] flex flex-col gap-1 rounded-2xl bg-black/[0.04] p-1.5 dark:bg-white/5">
                {shown.map((group) => (
                  <li key={group.id}>
                    <a
                      href={`#${group.id}`}
                      aria-current={group.id === activeId || undefined}
                      className={cn(
                        "flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-base font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-cyan",
                        group.id === activeId ? "bg-brand text-white dark:bg-cyan dark:text-brand" : "text-heading hover:bg-white dark:hover:bg-white/10",
                      )}
                    >
                      {group.name}
                      <span className="text-sm opacity-70">{group.items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="flex min-w-0 flex-col gap-14" aria-live="polite">
            {shown.map((group, index) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className={BELOW_HEADER}>
                <h2 id={`${group.id}-title`} className="pb-2 text-2xl leading-tight font-medium text-heading md:text-3xl">
                  {group.name}
                </h2>
                {/* Other questions are another list: its first answer is open again. */}
                <QuestionList key={group.items.map(({ id }) => id).join()} items={group.items} openFirst={index === 0} />
              </section>
            ))}
            {shown.length === 0 && (
              <p className="py-10 text-center text-base text-title">{groups.length > 0 ? t.faq.emptySearch : t.faq.empty}</p>
            )}
          </div>
        </div>
      </Container>
    </>
  );
};

export default FaqExplorer;

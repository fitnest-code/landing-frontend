"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { PAGE_SIZE, readListSearch, type ListSearch, type ListView } from "./list-search";

const TYPING_PAUSE_MS = 350;

type Changes = Partial<Record<keyof ListSearch, string>>;

/** The values of the address with some of them changed; an empty one is left out. */
const withChanges = (pathname: string, params: URLSearchParams, changes: Changes) => {
  const next = new URLSearchParams(params);
  for (const [name, value] of Object.entries(changes)) {
    if (value) next.set(name, value);
    else next.delete(name);
  }
  return next.size ? `${pathname}?${next}` : pathname;
};

const pageValue = (page: number) => (page > 1 ? String(page) : "");

/** Filters, page and view of a list live in the address, so "back", reload and a shared link show the same cards. */
export const useListSearch = () => {
  const params = useSearchParams();
  const pathname = usePathname();
  const search = readListSearch(params);
  /** The line above the cards; a new page starts from it. */
  const topRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState(search.q);
  const typing = useRef<number>(undefined);

  // Only the address changes; the page itself is not requested again.
  const hrefNow = (changes: Changes) => withChanges(pathname, new URLSearchParams(window.location.search), changes);
  const replace = (changes: Changes) => window.history.replaceState(null, "", hrefNow(changes));

  useEffect(() => {
    const followHistory = () => {
      window.clearTimeout(typing.current);
      setText(readListSearch(new URLSearchParams(window.location.search)).q);
    };
    window.addEventListener("popstate", followHistory);
    return () => {
      window.removeEventListener("popstate", followHistory);
      window.clearTimeout(typing.current);
    };
  }, []);

  return {
    search,
    topRef,
    /** What is in the search box now; the list follows after a short pause. */
    text,
    setText: (value: string) => {
      setText(value);
      window.clearTimeout(typing.current);
      typing.current = window.setTimeout(() => replace({ q: value.trim(), page: "" }), TYPING_PAUSE_MS);
    },
    /** After a filter the old page number means nothing. */
    setFilters: (changes: Changes) => replace({ ...changes, page: "" }),
    pageHref: (page: number) => withChanges(pathname, params, { page: pageValue(page) }),
    setPage: (page: number) => {
      window.history.pushState(null, "", hrefNow({ page: pageValue(page) }));
      topRef.current?.scrollIntoView();
    },
    /** Stays at the same place: the first card on the screen is also on the new page. */
    setView: (view: ListView, page: number) =>
      replace({
        view: view === "list" ? "" : view,
        page: pageValue(Math.floor(((page - 1) * PAGE_SIZE[search.view]) / PAGE_SIZE[view]) + 1),
      }),
  };
};

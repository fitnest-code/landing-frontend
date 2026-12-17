"use client";

import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";

type MapCardProps<T> = { queryKey: string[]; load: () => Promise<T>; children: (item: T) => ReactNode };

/** The card of one pin. Pins carry no text, so it is asked for when the pin is opened. */
const MapCard = <T,>({ queryKey, load, children }: MapCardProps<T>) => {
  const { data, isError } = useQuery({ queryKey: ["landing-place", ...queryKey], queryFn: load });
  if (isError) return null;
  return data ? children(data) : <div aria-hidden className="h-45.5 animate-pulse rounded-3xl bg-surface motion-reduce:animate-none" />;
};

export default MapCard;

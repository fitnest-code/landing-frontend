import { useQuery } from "@tanstack/react-query";
import type { LandingGoal } from "@/lib/api/landing";
import { fetchGoals } from "@/lib/api/landing-client";

export const goalsKeys = {
  all: ["goals"] as const,
  list: (locale: string) => ["goals", locale] as const,
};

type UseGoalsOptions = {
  initialGoals?: LandingGoal[];
  initialLocale?: string;
};

export function useGoals(locale: string, options: UseGoalsOptions = {}) {
  const seeded =
    Boolean(options.initialGoals?.length) && options.initialLocale === locale;

  return useQuery({
    queryKey: goalsKeys.list(locale),
    queryFn: () => fetchGoals(locale),
    initialData: seeded ? options.initialGoals : undefined,
    staleTime: 30 * 1000,
    refetchOnMount: "always",
    retry: 1,
  });
}

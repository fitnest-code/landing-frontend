"use client";

import { useState } from "react";
import { CheckmarkCircle02Icon, Dumbbell01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import RemoteImage from "@/components/common/RemoteImage";
import type { LandingGymDetail, MembershipTier } from "@/lib/api/landing";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import MembershipTabs from "./MembershipTabs";
import SectionTitle from "./SectionTitle";

type Plans = NonNullable<LandingGymDetail["planServices"]>;

/** What the gym gives on each plan: a plan switch, then its services; the ones a lower plan lacks are marked. */
const PlanServices = ({ plans }: { plans: Plans }) => {
  const { t } = useI18n();
  const [tier, setTier] = useState<MembershipTier>(plans[0].membership);
  const index = Math.max(0, plans.findIndex((plan) => plan.membership === tier));
  const { services } = plans[index];
  const lower = new Set(index > 0 ? plans[index - 1].services.map((service) => service.name) : []);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <SectionTitle icon={Dumbbell01Icon}>{t.centers.amenities}</SectionTitle>
        <span className="text-sm text-desc">{t.centers.planServices.replace("{count}", String(services.length))}</span>
      </div>
      {plans.length > 1 && (
        <MembershipTabs
          value={tier}
          onChange={setTier}
          options={plans.map((plan) => plan.membership)}
          className="mt-2 w-full"
        />
      )}
      {/* A new key per plan replays the entrance, so the switch reads as a change. */}
      <ul key={tier} className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {services.map(({ name, iconUrl }, position) => {
          const added = index > 0 && !lower.has(name);
          return (
            <li
              key={name}
              style={{ animationDelay: `${Math.min(position, 10) * 25}ms` }}
              className={cn(
                "flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-base text-title motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:fill-mode-both motion-safe:duration-300",
                added ? "bg-cyan/10 ring-1 ring-cyan/40 ring-inset" : "bg-black/[0.03] dark:bg-white/5",
              )}
            >
              {iconUrl ? (
                <RemoteImage src={iconUrl} alt="" width={22} height={22} className="size-5.5 shrink-0 object-contain" />
              ) : (
                <HugeiconsIcon aria-hidden icon={CheckmarkCircle02Icon} size={20} className="shrink-0 text-teal-ink" />
              )}
              <span className="min-w-0 flex-1">{name}</span>
              {added && (
                <span className="shrink-0 rounded-full bg-cyan px-2 py-0.5 text-xs font-semibold text-brand">
                  +<span className="sr-only"> {t.centers.planServicesAdded}</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {index > 0 && services.some((service) => !lower.has(service.name)) && (
        <p className="mt-1 flex items-center gap-2 text-sm text-desc">
          <span aria-hidden className="rounded-full bg-cyan px-1.5 text-xs font-semibold text-brand">+</span>
          {t.centers.planServicesAdded}
        </p>
      )}
    </>
  );
};

export default PlanServices;

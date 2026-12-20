import { Dumbbell01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import RemoteImage from "@/components/common/RemoteImage";
import { MEMBERSHIP_LABELS, TIER_FACE, TIER_SURFACE, TierIcon } from "@/features/home/components/MembershipBadge";
import type { LandingGymDetail } from "@/lib/api/landing";
import { cn } from "@/lib/utils";
import SectionTitle from "./SectionTitle";

type Plans = NonNullable<LandingGymDetail["planServices"]>;

type PlanServicesProps = {
  plans: Plans;
  labels: { title: string; count: string; included: string; notIncluded: string };
};

const ServiceName = ({ name, iconUrl }: { name: string; iconUrl: string | null }) => (
  <span className="flex min-w-0 items-center gap-3">
    {iconUrl ? (
      <RemoteImage src={iconUrl} alt="" width={20} height={20} className="size-5 shrink-0 object-contain" />
    ) : (
      // A plain dot: a tick here would read like the plan ticks beside it.
      <span aria-hidden className="flex size-5 shrink-0 items-center justify-center">
        <span className="size-1.5 rounded-full bg-cyan" />
      </span>
    )}
    <span className="min-w-0">{name}</span>
  </span>
);

/**
 * What the gym gives on each plan: one row per service, one column per plan the gym admits, so a visitor sees at a
 * glance which plan has what. A gym with one plan gets a plain list.
 */
const PlanServices = ({ plans, labels }: PlanServicesProps) => {
  // Every service once, in the order the plans list them, lowest plan first.
  const services = [...new Map(plans.flatMap((plan) => plan.services).map((service) => [service.name, service])).values()];
  const included = plans.map((plan) => new Set(plan.services.map((service) => service.name)));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <SectionTitle icon={Dumbbell01Icon}>{labels.title}</SectionTitle>
        <span className="text-sm text-desc">{labels.count.replace("{count}", String(services.length))}</span>
      </div>
      {plans.length === 1 ? (
        <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-3 text-base text-title sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.name}>
              <ServiceName {...service} />
            </li>
          ))}
        </ul>
      ) : (
        <table className="mt-2 w-full border-separate border-spacing-y-1 text-base">
          <thead>
            <tr>
              <th scope="col" className="sr-only">
                {labels.title}
              </th>
              {plans.map(({ membership }) => (
                <th key={membership} scope="col" className="w-12 pb-2 font-medium sm:w-28">
                  {/* The plan's metal chip; on phones only its emblem, the name stays for screen readers. */}
                  <span
                    className={cn(
                      "mx-auto inline-flex h-8 items-center justify-center gap-1 rounded-lg px-1.5 text-sm sm:pr-2.5",
                      TIER_SURFACE[membership],
                      TIER_FACE[membership].name,
                    )}
                  >
                    <TierIcon tier={membership} size={24} />
                    <span className="max-sm:sr-only">{MEMBERSHIP_LABELS[membership]}</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              // The whole row lights up as one rounded band.
              <tr key={service.name} className="group text-title transition-colors duration-200 [&>*]:group-hover:bg-cyan/[0.07]">
                <th scope="row" className="rounded-l-xl py-2.5 pr-2 pl-2 text-left font-normal transition-colors duration-200 group-hover:text-heading">
                  <ServiceName {...service} />
                </th>
                {plans.map(({ membership }, column) => {
                  const has = included[column].has(service.name);
                  return (
                    <td key={membership} className="text-center transition-colors duration-200 last:rounded-r-xl">
                      {has ? (
                        // A tick in the plan's own metal, so it reads as "this plan has it".
                        <span
                          role="img"
                          aria-label={labels.included}
                          className={cn(
                            "mx-auto flex size-6 items-center justify-center rounded-full text-white shadow-[0_2px_6px_rgba(2,22,42,0.18)] transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none",
                            TIER_FACE[membership].figure,
                          )}
                        >
                          <HugeiconsIcon aria-hidden icon={Tick02Icon} size={15} strokeWidth={2.6} />
                        </span>
                      ) : (
                        <span role="img" aria-label={labels.notIncluded} className="mx-auto block h-0.5 w-3 rounded-full bg-border-muted" />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
};

export default PlanServices;

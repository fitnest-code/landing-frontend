import type { ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

/** A section heading on the gym page. */
const SectionTitle = ({ icon, children }: { icon: IconSvgElement; children: ReactNode }) => (
  <h2 className="flex items-center gap-2.5 text-lg text-desc-2 dark:text-white">
    <HugeiconsIcon aria-hidden icon={icon} size={22} strokeWidth={1.5} className="shrink-0 text-turquoise" />
    {children}
  </h2>
);

export default SectionTitle;

import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

/** The quiet "see all" link under a section's cards. */
const CtaLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="group mx-auto inline-flex items-center gap-4 rounded-full bg-black/[0.05] py-1.5 pr-1.5 pl-6 font-medium text-heading transition-colors duration-300 hover:bg-black/[0.09] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan dark:bg-white/[0.07] dark:hover:bg-white/[0.12]"
  >
    {children}
    <span className="grid size-10 place-items-center rounded-full bg-brand text-white dark:bg-white/15">
      <ArrowUpRightIcon
        aria-hidden
        weight="bold"
        className="transition-transform duration-300 motion-safe:group-hover:rotate-45"
      />
    </span>
  </Link>
);

export default CtaLink;

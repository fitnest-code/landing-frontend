import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

/** The one button style under a section title. */
const CtaLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="inline-flex items-center gap-2 rounded-xl bg-cyan px-6 py-3 font-semibold text-brand transition-[translate,box-shadow] duration-300 hover:shadow-[0_8px_24px_rgba(0,219,219,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan motion-safe:hover:-translate-y-0.5"
  >
    {children}
    <ArrowUpRightIcon aria-hidden weight="bold" />
  </Link>
);

export default CtaLink;

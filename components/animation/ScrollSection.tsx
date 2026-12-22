import type { ReactNode } from "react";

/** Follows the scroll position: the section fades in as it arrives and out as it leaves (.fn-scroll-fade in globals.css). */
const ScrollSection = ({ children }: { children: ReactNode }) => (
  <div className="fn-scroll-fade overflow-clip">{children}</div>
);

export default ScrollSection;

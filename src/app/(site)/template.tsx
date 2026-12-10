import type { ReactNode } from "react";

/**
 * Soft page transition. Templates remount on every navigation, so the CSS
 * entrance replays per route — and, being CSS, it never delays first paint.
 */
export default function SiteTemplate({ children }: { children: ReactNode }) {
  return <div className="animate-page-enter">{children}</div>;
}

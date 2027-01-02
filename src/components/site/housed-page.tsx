import type { ReactNode } from "react";
import { MarketingHeader } from "@/components/marketing-header";
import { Schedule } from "./schedule";

interface HousedPageProps {
  className?: string;
  softLocaleSwitch?: boolean;
  children: ReactNode;
}

/** Page with one house in the middle of the schedule: sign-in, invitation, errors. */
export function HousedPage({ className = "", softLocaleSwitch, children }: HousedPageProps) {
  return (
    <div className={`editorial site housed ${className}`}>
      <MarketingHeader softLocaleSwitch={softLocaleSwitch} />
      <main className="scene">
        <Schedule />
        <div className="in">{children}</div>
      </main>
    </div>
  );
}

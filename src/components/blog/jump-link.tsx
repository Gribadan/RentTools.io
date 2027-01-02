"use client";

import type { AnchorHTMLAttributes } from "react";

interface JumpLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Id of the place on this page. */
  to: string;
  onJump?: () => void;
}

/** An anchor that scrolls smoothly unless the visitor asked for less motion. */
export function JumpLink({ to, onJump, ...rest }: JumpLinkProps) {
  return (
    <a
      {...rest}
      href={`#${to}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        onJump?.();
        history.replaceState(null, "", `#${to}`);
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        // The next frame, so that whatever onJump closes no longer moves the target.
        requestAnimationFrame(() => document.getElementById(to)?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }));
      }}
    />
  );
}

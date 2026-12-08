"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";

// How long the pointer must rest on a link before we prefetch it. Long enough
// that sweeping the cursor across the nav doesn't fire a request per link,
// short enough that a deliberate hover still warms the route before the click.
const HOVER_PREFETCH_DELAY_MS = 240;

type HoverPrefetchLinkProps = Omit<ComponentProps<typeof Link>, "prefetch" | "href"> & {
  href: string;
};

// Drop-in replacement for next/link. Viewport prefetching is off (in the App
// Router `prefetch={false}` also disables the built-in hover prefetch), so
// the only prefetch is the delayed one we trigger here on hover intent.
export function HoverPrefetchLink({
  href,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: HoverPrefetchLinkProps) {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <Link
      {...rest}
      href={href}
      prefetch={false}
      onMouseEnter={(e) => {
        onMouseEnter?.(e);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => router.prefetch(href), HOVER_PREFETCH_DELAY_MS);
      }}
      onMouseLeave={(e) => {
        onMouseLeave?.(e);
        clearTimeout(timer.current);
      }}
    />
  );
}

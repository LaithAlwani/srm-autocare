"use client";

import { ConvexAuthNextjsProvider } from "@convex-dev/auth/nextjs";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import type { ReactNode } from "react";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

// Public site: no auth. Keeping the auth provider out of this tree is what
// lets the public pages prerender — the auth provider's server half reads
// cookies, which forces every route under it to render per request.
export function PublicProviders({ children }: { children: ReactNode }) {
  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}

// Admin: must be rendered inside <ConvexAuthNextjsServerProvider>.
export function AdminProviders({ children }: { children: ReactNode }) {
  return <ConvexAuthNextjsProvider client={convex}>{children}</ConvexAuthNextjsProvider>;
}

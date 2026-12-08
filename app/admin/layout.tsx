import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";
import { AdminProviders } from "../providers";

// Applies to /admin and every nested route (login + authed pages). The
// `noindex, nofollow` directive in the meta tag is the authoritative
// signal to search engines — robots.txt only asks crawlers to skip
// fetching, while this tag tells them not to index any version they
// already have. Both layers together cover both the polite case (bot
// respects robots.txt) and the misbehaving case (bot crawls anyway).
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

// Auth lives here rather than in the root layout: the server provider reads
// the session cookies, which makes everything beneath it render per request.
// Scoping it to /admin keeps the public pages static.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <ConvexAuthNextjsServerProvider>
      <AdminProviders>{children}</AdminProviders>
    </ConvexAuthNextjsServerProvider>
  );
}

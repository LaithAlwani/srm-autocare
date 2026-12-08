import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: `Reserve a detailing slot at ${siteConfig.name} in ${siteConfig.address.city}, ${siteConfig.address.state}. Pick a service, choose a time, and secure your appointment with a deposit.`,
  alternates: { canonical: "/book" },
  openGraph: {
    title: `Book an Appointment | ${siteConfig.name}`,
    description: "Reserve your slot.",
    url: `${siteConfig.url}/book`,
  },
};

// /book and /book/success read the query string with useSearchParams(). On a
// statically prerendered route that hook needs a Suspense boundary above it,
// so the shell is served from the CDN and the page fills in on the client.
export default function BookLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

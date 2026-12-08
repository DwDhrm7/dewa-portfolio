import type { Metadata } from "next";
import TechFlight from "@/components/flight/TechFlight";

export const metadata: Metadata = {
  title: "Tech realm, centered (prototype) · Dewa Dharma",
  robots: { index: false, follow: false },
};

/** A trial dress for the tech realm: centered scenes and a burgundy accent, beside the live /tech. */
export default function TechCenteredPrototype() {
  return <TechFlight look="center" />;
}

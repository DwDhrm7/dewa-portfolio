import type { Metadata } from "next";
import TechFlight from "@/components/flight/TechFlight";

export const metadata: Metadata = {
  title: "Tech flight (prototype) · Dewa Dharma",
  robots: { index: false, follow: false },
};

export default function TechFlightPage() {
  return <TechFlight />;
}

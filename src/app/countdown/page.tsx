import type { Metadata } from "next";
import { CountdownExperience } from "@/components/CountdownExperience";
import { COUNTDOWN_CONFIG } from "@/config/birthday";

export const metadata: Metadata = {
  title: `Countdown to ${COUNTDOWN_CONFIG.recipientName}'s Birthday`,
  description: `Counting down the days until ${COUNTDOWN_CONFIG.targetDisplay} for ${COUNTDOWN_CONFIG.recipientName}'s birthday surprise.`,
};

export default function CountdownPage() {
  return <CountdownExperience />;
}

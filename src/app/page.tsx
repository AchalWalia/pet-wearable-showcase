import { HeroSection } from "@/components/ui/hero-section-shadcnui";
import { Problem } from "@/components/sections/problem";
import { WhoopOfPets } from "@/components/sections/whoop-of-pets";
import { ClaudeJourney } from "@/components/sections/claude-journey";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <main className="flex flex-col">
        <HeroSection />
        <Problem />
        <WhoopOfPets />
        <ClaudeJourney />
        <Footer />
      </main>
    </div>
  );
}

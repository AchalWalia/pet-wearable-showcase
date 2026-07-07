"use client";

import { Moon, Footprints, BellRing, AlertTriangle } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import Image from "next/image";

const insights = [
  {
    icon: Moon,
    title: "Sleeping patterns",
    body: "Know when your dog rests and for how long.",
    tone: "var(--pop)",
    bg: "var(--pop-light)",
  },
  {
    icon: Footprints,
    title: "7-day walking trends",
    body: "Evening walks tracked by distance covered.",
    tone: "var(--accent)",
    bg: "var(--accent-light)",
  },
  {
    icon: BellRing,
    title: "Low activity nudge",
    body: "Get alerted when movement drops below normal.",
    tone: "var(--secondary)",
    bg: "var(--secondary-light)",
  },
  {
    icon: AlertTriangle,
    title: "Scratching trend alert",
    body: '"Heavy scratching increased over the past 2 days" — flagged before it becomes serious.',
    tone: "var(--primary)",
    bg: "var(--primary-light)",
  },
];

export function WhoopOfPets() {
  return (
    <section id="whoop-of-pets" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <FadeIn>
          <div className="mx-auto max-w-[800px] text-center">
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-[52px] md:leading-[1.05]">
              The <span style={{ color: "var(--primary)" }}>Whoop</span> for Pets
            </h2>
            <p className="mt-6 text-xl" style={{ color: "var(--muted-foreground)" }}>
              A tiny sensor on your dog&apos;s collar captures motion data. That
              raw data becomes actionable insights you can actually use.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-14 grid gap-8 md:grid-cols-2 items-center">
            {/* Hardware photo */}
            <div className="flex justify-center">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-4 -z-10 rounded-[2.5rem] -rotate-2"
                  style={{ background: "var(--secondary)" }}
                />
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl rotate-1">
                  <Image
                    src="/images/hardware-internals.jpg"
                    alt="Smart collar hardware internals"
                    width={300}
                    height={400}
                    className="object-cover"
                    style={{ height: "450px", width: "auto" }}
                  />
                </div>
              </div>
            </div>

            {/* App screenshot - large portrait */}
            <div className="flex justify-center">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-4 -z-10 rounded-[2.5rem] rotate-2"
                  style={{ background: "var(--accent)" }}
                />
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl -rotate-1">
                  <Image
                    src="/images/app-activity.png"
                    alt="Pet activity tracking app"
                    width={300}
                    height={450}
                    className="object-cover object-top"
                    style={{ height: "450px", width: "auto" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {insights.map(({ icon: Icon, title, body, tone, bg }, i) => (
            <FadeIn key={title} delay={0.1 * (i + 1)}>
              <div
                className="rounded-2xl p-6 h-full"
                style={{ background: "var(--card)", border: "1px solid var(--border)" }}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-full"
                  style={{ background: bg }}
                >
                  <Icon className="h-6 w-6" style={{ color: tone }} />
                </div>
                <h3 className="font-semibold text-lg" style={{ color: "var(--foreground)" }}>
                  {title}
                </h3>
                <p className="mt-2 text-base" style={{ color: "var(--muted-foreground)" }}>
                  {body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

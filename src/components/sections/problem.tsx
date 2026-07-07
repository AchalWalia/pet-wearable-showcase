"use client";

import { FadeIn } from "@/components/ui/fade-in";

const quotes = [
  {
    text: "I don't know if my dog walker is actually walking my dog adequately every day.",
    tone: "var(--primary)",
    bg: "var(--primary-light)",
  },
  {
    text: "There's no way to proactively know if my dog is healthy since I'm not at home most of the time.",
    tone: "var(--pop)",
    bg: "var(--pop-light)",
  },
];

export function Problem() {
  return (
    <section className="px-4 py-24 md:py-32" style={{ background: "var(--background-alt)" }}>
      <div className="mx-auto max-w-[1000px] text-center">
        <FadeIn>
          <h2 className="font-display text-4xl font-semibold tracking-tight md:text-[52px] md:leading-[1.1]">
            Every signal matters. Every detail counts when it comes to proactive
            care for your pets.
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {quotes.map((quote, i) => (
            <FadeIn key={quote.text} delay={0.1 * (i + 1)}>
              <blockquote
                className={`relative rounded-3xl p-10 md:p-12 text-left ${i === 0 ? "md:-rotate-1" : "md:rotate-1"}`}
                style={{ background: quote.bg }}
              >
                <span
                  className="font-display absolute -top-4 left-8 text-7xl leading-none"
                  style={{ color: quote.tone }}
                  aria-hidden
                >
                  &ldquo;
                </span>
                <p className="pt-6 text-xl md:text-2xl font-medium leading-relaxed" style={{ color: "var(--foreground)" }}>
                  {quote.text}
                </p>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

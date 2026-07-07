"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Cpu, Zap, BrainCircuit, Cloud, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import Image from "next/image";

const cards = [
  {
    step: 1,
    icon: Cpu,
    tone: "var(--primary)",
    bg: "var(--primary-light)",
    cardBg: "#e8d5c4",
    title: "Hardware Selection",
    subtitle: "STEP 1",
    body: "Claude explained what each component does and helped me pick exactly five parts: microcontroller, RTC, voltage booster, charging module, and motion sensor.",
    image: "/images/step1-claude-hardware.png",
  },
  {
    step: 2,
    icon: Zap,
    tone: "var(--secondary)",
    bg: "var(--secondary-light)",
    cardBg: "#d4e5d0",
    title: "Assembly & Soldering",
    subtitle: "STEP 2",
    body: "Claude walked me through it pin by pin — which wire connects where, what to check before powering on, how to do it safely.",
    image: "/images/step2-soldering.jpg",
  },
  {
    step: 3,
    icon: BrainCircuit,
    tone: "var(--accent)",
    bg: "var(--accent-light)",
    cardBg: "#c4d4e8",
    title: "ML Model Training",
    subtitle: "STEP 3",
    body: "Claude guided me through Edge Impulse: collecting data, labeling it, training a classifier. The model hits 92% accuracy.",
    image: "/images/step3-arduino-ide.png",
  },
  {
    step: 4,
    icon: Cloud,
    tone: "var(--pop)",
    bg: "var(--pop-light)",
    cardBg: "#e8d4c4",
    title: "Cloud + App",
    subtitle: "STEP 4",
    body: "Claude helped connect everything to Supabase, then built the entire iOS app using Claude Code. I can check on Auliya from anywhere.",
    image: "/images/step4-app.png",
  },
];

export function ClaudeJourney() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const nextCard = useCallback(() => {
    setActive((prev) => (prev + 1) % cards.length);
  }, []);

  const prevCard = useCallback(() => {
    setActive((prev) => (prev - 1 + cards.length) % cards.length);
  }, []);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextCard, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextCard]);

  // Scroll to active card
  useEffect(() => {
    if (scrollRef.current) {
      const cardWidth = 380;
      const gap = 24;
      const containerWidth = scrollRef.current.offsetWidth;
      const scrollTo = active * (cardWidth + gap) - (containerWidth / 2) + (cardWidth / 2);
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  }, [active]);

  return (
    <section
      id="claude-journey"
      className="py-24 md:py-32 overflow-hidden"
      style={{ background: "var(--background-alt)" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-[1200px] px-4">
        <FadeIn>
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-[52px] md:leading-[1.1]">
              How Claude made this possible for a person with no hardware
              knowledge or coding background.
            </h2>
            <p className="mt-6 text-xl" style={{ color: "var(--muted-foreground)" }}>
              Four steps. Zero prior experience. One AI that guided the entire build.
            </p>
          </div>
        </FadeIn>

        {/* Step indicators with connecting line */}
        <FadeIn delay={0.1}>
          <div className="relative mt-14 flex justify-center">
            {/* Connecting line */}
            <div
              className="absolute top-6 left-1/2 -translate-x-1/2 h-[3px] hidden md:block"
              style={{
                width: `${(cards.length - 1) * 140}px`,
                background: "var(--border)",
              }}
            />
            {/* Progress line */}
            <motion.div
              className="absolute top-6 left-1/2 h-[3px] hidden md:block origin-left"
              style={{
                background: "var(--foreground)",
              }}
              initial={{ width: 0 }}
              animate={{
                width: `${active * 140}px`,
                x: `-${((cards.length - 1) * 140) / 2}px`,
              }}
              transition={{ duration: 0.4 }}
            />

            <div className="relative flex gap-20 md:gap-28">
              {cards.map((card, i) => (
                <button
                  key={card.step}
                  onClick={() => setActive(i)}
                  className="flex flex-col items-center gap-3 transition-all"
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full text-base font-bold transition-all"
                    style={{
                      background: i <= active ? "var(--foreground)" : "var(--card)",
                      color: i <= active ? "var(--card)" : "var(--muted-foreground)",
                      border: i <= active ? "none" : "2px solid var(--border)",
                    }}
                  >
                    {card.step}
                  </div>
                  <span
                    className="text-sm font-semibold hidden md:block"
                    style={{
                      color: i === active ? "var(--foreground)" : "var(--muted-foreground)",
                    }}
                  >
                    {card.title.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Horizontal scrolling cards */}
        <FadeIn delay={0.2}>
          <div className="relative mt-12">
            {/* Arrow Navigation */}
            <button
              onClick={prevCard}
              className="absolute left-2 md:left-8 top-1/2 z-20 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all hover:scale-110"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
              }}
              aria-label="Previous step"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            <button
              onClick={nextCard}
              className="absolute right-2 md:right-8 top-1/2 z-20 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all hover:scale-110"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
              }}
              aria-label="Next step"
            >
              <ChevronRight className="h-7 w-7" />
            </button>

            {/* Cards container */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scroll-smooth px-16 md:px-24 pb-4 hide-scrollbar"
              style={{
                scrollSnapType: "x mandatory",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {cards.map((card, i) => {
                const CardIcon = card.icon;
                const isActive = i === active;

                return (
                  <motion.div
                    key={card.step}
                    onClick={() => setActive(i)}
                    className="flex-shrink-0 cursor-pointer"
                    style={{ scrollSnapAlign: "center" }}
                    animate={{
                      scale: isActive ? 1 : 0.9,
                      opacity: isActive ? 1 : 0.5,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className="w-[340px] md:w-[380px] rounded-3xl overflow-hidden transition-shadow"
                      style={{
                        background: "var(--card)",
                        border: "1px solid var(--border)",
                        boxShadow: isActive
                          ? "0 24px 48px rgba(0,0,0,0.15)"
                          : "0 4px 12px rgba(0,0,0,0.05)",
                      }}
                    >
                      {/* Card image area */}
                      <div
                        className="relative h-[240px] md:h-[280px] overflow-hidden"
                        style={{ background: card.cardBg }}
                      >
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          sizes="(max-width: 768px) 340px, 380px"
                          className="object-cover"
                        />
                      </div>

                      {/* Card content */}
                      <div className="p-7">
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-full"
                            style={{ background: card.bg }}
                          >
                            <CardIcon className="h-5 w-5" style={{ color: card.tone }} />
                          </div>
                          <span
                            className="text-xs font-bold tracking-wider"
                            style={{ color: "var(--muted-foreground)" }}
                          >
                            {card.subtitle}
                          </span>
                        </div>

                        <h3
                          className="font-display text-2xl font-semibold mb-3"
                          style={{ color: "var(--foreground)" }}
                        >
                          {card.title}
                        </h3>

                        <p
                          className="text-base leading-relaxed"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          {card.body}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Progress dots */}
            <div className="mt-8 flex justify-center gap-2">
              {cards.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to step ${i + 1}`}
                  onClick={() => setActive(i)}
                  className="h-2.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? "28px" : "10px",
                    background: i === active ? "var(--foreground)" : "var(--border)",
                  }}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Hide scrollbar CSS */}
      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}

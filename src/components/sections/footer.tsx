"use client";

import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";

export function Footer() {
  return (
    <FadeIn>
      <footer className="relative px-4 pb-16 pt-14 text-center">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-1"
          style={{
            background: "linear-gradient(90deg, var(--primary), var(--secondary), var(--accent), var(--pop))",
          }}
        />
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Built by a regular Claude user.
        </p>
        <a
          href="https://www.linkedin.com/in/achalwalia/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-lg font-semibold hover:underline"
          style={{ color: "var(--primary)" }}
        >
          Know more about me
          <ArrowUpRight className="h-5 w-5" />
        </a>
      </footer>
    </FadeIn>
  );
}

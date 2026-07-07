"use client";

import { buttonVariants } from "@/components/ui/button";
import { motion, type Variants } from "framer-motion";
import { PawPrint } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden px-4 pt-20 pb-16 md:pt-28 md:pb-24">
      {/* Atmospheric blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full opacity-70 blur-3xl"
        style={{ background: "var(--secondary-light)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 -right-24 h-96 w-96 rounded-full opacity-60 blur-3xl"
        style={{ background: "var(--primary-light)" }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-[1200px]"
      >
        {/* Top section: Text + Images */}
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr] md:gap-10">
          <div className="text-center md:text-left">
            <motion.div variants={itemVariants} className="mb-5 flex justify-center md:justify-start">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--card)",
                  color: "var(--accent)",
                }}
              >
                <PawPrint className="h-4 w-4" />
                Built with Claude
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display mb-6 text-5xl font-semibold tracking-tight md:text-7xl"
              style={{ lineHeight: 0.98 }}
            >
              Physical Intelligence
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, var(--primary), var(--secondary))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                for your Dog
              </span>
            </motion.h1>

            {/* Highlighted tagline */}
            <motion.div variants={itemVariants} className="mb-4">
              <span
                className="inline-block rounded-lg px-4 py-2 text-xl md:text-2xl font-bold"
                style={{
                  background: "linear-gradient(90deg, var(--primary-light), var(--secondary-light))",
                  color: "var(--primary)",
                }}
              >
                From idea to working prototype with Claude.
              </span>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mx-auto mb-8 max-w-xl text-base md:text-lg md:mx-0"
              style={{ color: "var(--muted-foreground)" }}
            >
              Meet Auliya. He wears a collar that knows when he&apos;s resting,
              walking, or running — and sends it all to an app so I never miss a
              moment.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 md:justify-start">
              <a href="#claude-journey" className={buttonVariants({ size: "lg", className: "gap-2" })}>
                How Claude Made It Possible
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-12 flex items-center justify-center gap-6 text-sm md:justify-start"
              style={{ color: "var(--muted-foreground)" }}
            >
              <div className="text-center">
                <div className="font-display text-2xl font-semibold" style={{ color: "var(--foreground)" }}>
                  24/7
                </div>
                <div>Monitoring</div>
              </div>
              <div className="h-8 w-px" style={{ background: "var(--border)" }} />
              <div className="text-center">
                <div className="font-display text-2xl font-semibold" style={{ color: "var(--foreground)" }}>
                  Proactive
                </div>
                <div>Health Insights</div>
              </div>
            </motion.div>
          </div>

          {/* Hero Images: Auliya + App */}
          <motion.div variants={itemVariants} className="relative flex justify-center gap-6 md:gap-8">
            {/* Auliya photo */}
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem]"
                style={{ background: "var(--secondary)" }}
              />
              <div className="relative overflow-hidden rounded-[2rem] -rotate-2 shadow-2xl">
                <Image
                  src="/images/hero-auliya.jpg"
                  alt="Auliya wearing the smart collar"
                  width={380}
                  height={480}
                  className="object-cover"
                  style={{ width: "380px", height: "480px" }}
                  priority
                />
              </div>
            </div>

            {/* App screenshot */}
            <div className="relative hidden md:block">
              <div
                aria-hidden
                className="absolute -inset-4 -z-10 -rotate-2 rounded-[2.5rem]"
                style={{ background: "var(--accent)" }}
              />
              <div className="relative overflow-hidden rounded-[2rem] rotate-2 shadow-2xl">
                <Image
                  src="/images/app-activity.png"
                  alt="Pet activity tracking app"
                  width={280}
                  height={560}
                  className="object-cover object-top"
                  style={{ width: "280px", height: "560px" }}
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

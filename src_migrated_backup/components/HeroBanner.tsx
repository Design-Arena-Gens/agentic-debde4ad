"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const highlights = [
  { label: "Personalized Ayurveda", value: "Tailored Foods" },
  { label: "Holistic Tracking", value: "Daily Health Metrics" },
  { label: "Ancient Wisdom", value: "Modern Insights" },
];

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-ayurveda-texture">
      <div className="absolute inset-0 bg-gradient-to-br from-forest/20 via-sand/60 to-clay/30" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 text-forest lg:flex-row lg:items-center lg:py-24">
        <div className="flex-1 space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex rounded-full border border-forest/20 bg-sand/80 px-4 py-2 text-xs uppercase tracking-[0.35em] text-forest/70"
          >
            Discover Ancient Foods for Modern Health
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-3xl leading-tight md:text-5xl"
          >
            Your Ayurvedic guide to nourishing body, mind, and spirit.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-xl text-base text-forest/80 md:text-lg"
          >
            AnnapurnaAI curates time-tested Indian foods and remedies aligned with your body&apos;s
            needs. Track daily health, understand imbalances, and embrace the wisdom of Ayurveda.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/signup"
              className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand shadow-card transition hover:bg-forest/90"
            >
              Begin Your Journey
            </Link>
            <Link
              href="/remedies"
              className="rounded-full border border-forest/30 px-6 py-3 text-sm text-forest transition hover:border-forest hover:bg-forest/5"
            >
              Explore Remedies
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-1 flex-col gap-4 rounded-3xl border border-forest/10 bg-sand/90 p-6 shadow-card backdrop-blur lg:p-10"
        >
          <h2 className="font-display text-xl text-forest">Why AnnapurnaAI?</h2>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-forest/10 bg-white/50 p-4 text-forest shadow-sm"
              >
                <p className="text-xs uppercase tracking-widest text-forest/60">{item.label}</p>
                <p className="text-lg font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

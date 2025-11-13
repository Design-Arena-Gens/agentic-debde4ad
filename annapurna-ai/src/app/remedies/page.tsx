"use client";

import { useEffect, useState } from "react";
import api from "@/lib/apiClient";

const seasonalRemedies = [
  {
    season: "Vasant (Spring)",
    focus: "Detoxify Kapha buildup with light, warming herbs.",
    ritual: "Morning warm water with honey and cinnamon.",
  },
  {
    season: "Grishma (Summer)",
    focus: "Cool pitta with hydrating, sattvic foods.",
    ritual: "Coconut water infused with fresh mint and vetiver.",
  },
  {
    season: "Varsha (Monsoon)",
    focus: "Strengthen digestion and immunity.",
    ritual: "Dry ginger, pepper, and holy basil herbal tea.",
  },
];

export default function RemediesPage() {
  const [remedy, setRemedy] = useState<{ title: string; description: string } | null>(null);

  useEffect(() => {
    const fetchRemedy = async () => {
      try {
        const response = await api.get("/remedy");
        setRemedy(response.data);
      } catch (error) {
        console.error("Failed to load remedy", error);
      }
    };

    fetchRemedy();
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 md:py-12">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Ayurvedic Remedies</p>
        <h1 className="font-display text-3xl text-forest">
          Daily rituals rooted in Himalayan herbal wisdom
        </h1>
        <p className="max-w-3xl text-sm text-forest/75">
          Harness bioindividual remedies crafted with botanicals revered for centuries. Sip slowly,
          breathe consciously, and transform modern stress into mindful vitality.
        </p>
      </header>

      {remedy && (
        <section className="rounded-3xl border border-forest/10 bg-white/80 p-8 shadow-card backdrop-blur">
          <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Today&apos;s Highlight</p>
          <h2 className="mt-2 font-display text-2xl text-forest">{remedy.title}</h2>
          <p className="mt-3 text-sm text-forest/80">{remedy.description}</p>
        </section>
      )}

      <section className="grid gap-6 md:grid-cols-3">
        {seasonalRemedies.map((item) => (
          <article
            key={item.season}
            className="rounded-3xl border border-forest/10 bg-white/70 p-6 text-forest shadow-card backdrop-blur"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-forest/60">{item.season}</p>
            <h3 className="mt-2 font-display text-xl">{item.focus}</h3>
            <p className="mt-4 text-sm text-forest/75">
              <span className="font-semibold">Ritual:</span> {item.ritual}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-forest/10 bg-forest text-sand">
        <div className="grid gap-6 px-6 py-10 md:grid-cols-2 md:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-sand/60">Breathwork</p>
            <h2 className="mt-2 font-display text-2xl">Nadi Shodhana Pranayama</h2>
            <p className="mt-3 text-sm text-sand/80">
              Alternate nostril breathing calms mental chatter, balances hemispheres, and readies
              the body to absorb herbal tonics. Practice for 5 minutes before meals.
            </p>
          </div>
          <div className="rounded-3xl border border-sand/15 bg-sand/10 p-6 text-sm text-sand/90 backdrop-blur">
            <ol className="space-y-3">
              <li>1. Sit tall, spine aligned, eyes gently closed.</li>
              <li>2. Use right thumb to close the right nostril; inhale softly through left.</li>
              <li>3. Close left nostril, exhale through right. Inhale right, exhale left.</li>
              <li>4. Continue for 12 rounds, slowing the rhythm with each cycle.</li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}

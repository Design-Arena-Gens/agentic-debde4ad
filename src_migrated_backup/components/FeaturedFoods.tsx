"use client";

import { useEffect, useState } from "react";
import api from "@/lib/apiClient";

interface FoodHighlight {
  condition: string;
  highlight: {
    name: string;
    description: string;
    benefits: string[];
  };
}

export default function FeaturedFoods() {
  const [featuredFoods, setFeaturedFoods] = useState<FoodHighlight[]>([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await api.get("/featured-foods");
        setFeaturedFoods(response.data.featured);
      } catch (error) {
        console.error("Failed to load featured foods", error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 lg:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Featured Foods</p>
          <h2 className="font-display text-3xl text-forest">Ancient nourishment for key imbalances</h2>
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {featuredFoods.map((item) => (
          <article
            key={item.condition}
            className="flex flex-col gap-4 rounded-3xl border border-forest/10 bg-white/70 p-6 shadow-card backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-forest/10 px-3 py-1 text-xs uppercase tracking-wide text-forest">
                {item.condition}
              </span>
              <span className="text-sm text-forest/70">Ayurvedic Insight</span>
            </div>
            <div>
              <h3 className="font-display text-2xl text-forest">{item.highlight.name}</h3>
              <p className="mt-2 text-sm text-forest/80">{item.highlight.description}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {item.highlight.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="rounded-full border border-forest/20 bg-sand/80 px-3 py-1 text-xs uppercase tracking-wide text-forest"
                >
                  {benefit}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

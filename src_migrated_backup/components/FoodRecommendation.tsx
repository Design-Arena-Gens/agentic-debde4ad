"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/apiClient";
import { motion } from "framer-motion";

interface RecommendedFood {
  name: string;
  description: string;
  benefits: string[];
}

const diseaseOptions = [
  { label: "Diabetes", value: "diabetes" },
  { label: "Hypertension", value: "hypertension" },
  { label: "Obesity", value: "obesity" },
  { label: "Anemia", value: "anemia" },
  { label: "Arthritis", value: "arthritis" },
];

export default function FoodRecommendation() {
  const [disease, setDisease] = useState(diseaseOptions[0]?.value ?? "");
  const [recommendations, setRecommendations] = useState<RecommendedFood[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const heading = useMemo(() => {
    const option = diseaseOptions.find((d) => d.value === disease);
    return option ? `${option.label} Focus` : "Tailored Recommendations";
  }, [disease]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!disease) return;
      setLoading(true);
      setError(null);
      try {
        const response = await api.get("/foods", { params: { disease } });
        setRecommendations(response.data.foods);
      } catch (err) {
        console.error("Failed to fetch foods", err);
        setError("Unable to load recommendations. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, [disease]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Healing Foods</p>
          <h2 className="font-display text-3xl text-forest">Select a condition to discover foods</h2>
        </div>
        <div className="flex w-full max-w-xs items-center overflow-hidden rounded-full border border-forest/20 bg-white shadow-sm">
          <select
            value={disease}
            onChange={(event) => setDisease(event.target.value)}
            className="w-full appearance-none bg-transparent px-4 py-3 text-sm text-forest focus:outline-none"
          >
            {diseaseOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {loading
          ? Array.from({ length: 2 }).map((_, index) => (
              <div
                key={`skeleton-${index}`}
                className="h-48 animate-pulse rounded-3xl border border-forest/10 bg-white/60"
              />
            ))
          : recommendations.map((item) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4 rounded-3xl border border-forest/10 bg-white/80 p-6 shadow-card backdrop-blur"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-forest/50">{heading}</p>
                  <h3 className="mt-2 font-display text-2xl text-forest">{item.name}</h3>
                </div>
                <p className="text-sm text-forest/80">{item.description}</p>
                <ul className="flex flex-wrap gap-2 text-xs uppercase tracking-wide text-forest">
                  {item.benefits.map((benefit) => (
                    <li key={benefit} className="rounded-full bg-forest/10 px-3 py-1">
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
      </div>
    </section>
  );
}

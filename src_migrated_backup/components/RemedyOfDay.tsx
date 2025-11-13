"use client";

import { useEffect, useState } from "react";
import api from "@/lib/apiClient";

interface Remedy {
  title: string;
  description: string;
}

export default function RemedyOfDay() {
  const [remedy, setRemedy] = useState<Remedy | null>(null);

  useEffect(() => {
    const fetchRemedy = async () => {
      try {
        const response = await api.get("/remedy");
        setRemedy(response.data);
      } catch (error) {
        console.error("Failed to load remedy of the day", error);
      }
    };
    fetchRemedy();
  }, []);

  if (!remedy) {
    return null;
  }

  return (
    <section className="bg-forest text-sand">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 lg:flex-row lg:items-center lg:gap-12 lg:py-16">
        <div className="flex-1">
          <p className="text-xs uppercase tracking-[0.35em] text-sand/60">Remedy of the Day</p>
          <h2 className="mt-2 font-display text-3xl">{remedy.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-sand/80">{remedy.description}</p>
        </div>
        <div className="flex flex-1 flex-col gap-3 rounded-3xl border border-sand/10 bg-sand/10 p-6 text-sand/90 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.35em] text-sand/60">Daily Ritual</p>
          <p className="text-lg leading-relaxed">
            Brew mindfully, sit in silence, and sip with gratitude. Allow the ancient herbs to
            restore balance within.
          </p>
        </div>
      </div>
    </section>
  );
}

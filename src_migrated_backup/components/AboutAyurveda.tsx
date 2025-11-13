const pillars = [
  {
    title: "Sattvic Foods",
    description:
      "Fresh, seasonal, and plant-based nourishment that maintains clarity and calmness of mind.",
  },
  {
    title: "Dinacharya",
    description:
      "Daily rhythms aligning your body with sun cycles through mindful eating, hydration, and rest.",
  },
  {
    title: "Dosha Balance",
    description:
      "Understanding Vata, Pitta, and Kapha helps tailor food choices that harmonize your constitution.",
  },
];

export default function AboutAyurveda() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.35em] text-forest/60">About Ayurveda</p>
          <h2 className="font-display text-3xl text-forest">
            Nourish the subtle energies that sustain vibrant health.
          </h2>
          <p className="text-forest/80">
            Ayurveda, the timeless science of life, recognizes that true wellness emerges from
            aligning food, lifestyle, and mindfulness with your unique constitution. AnnapurnaAI
            interprets classical Ayurvedic wisdom through modern data to recommend foods that restore
            balance, vitality, and joy.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-3xl border border-forest/10 bg-white/80 p-6 shadow-card backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="font-display text-xl text-forest">{pillar.title}</h3>
              <p className="mt-3 text-sm text-forest/75">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

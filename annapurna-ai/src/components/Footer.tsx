export default function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-forest text-sand">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-display text-lg tracking-wide">AnnapurnaAI</p>
          <p className="text-sand/70">
            Reconnecting modern lifestyles with ancient Ayurvedic nourishment.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sand/70">
          <span>© {new Date().getFullYear()} AnnapurnaAI</span>
          <span>Designed with gratitude to Himalayan wisdom</span>
        </div>
      </div>
    </footer>
  );
}

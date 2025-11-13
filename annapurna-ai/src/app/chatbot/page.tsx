"use client";

import { FormEvent, useMemo, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function generateResponse(input: string, userName: string) {
  const normalized = input.toLowerCase();

  if (normalized.includes("breakfast")) {
    return `Namaste ${userName}, consider a warm bowl of ragi porridge with soaked almonds and a teaspoon of ghee. It grounds Vata while keeping Kapha light.`;
  }

  if (normalized.includes("sleep") || normalized.includes("insomnia")) {
    return `Brew nutmeg-infused warm milk an hour before bed and practice 10 minutes of moon salutation. This soothes the nervous system and supports deep sleep.`;
  }

  if (normalized.includes("stress") || normalized.includes("anxiety")) {
    return `Try sipping tulsi-brahmi tea twice daily and include sesame oil abhyanga (self massage) to calm elevated Vata and Pitta.`;
  }

  if (normalized.includes("hydration") || normalized.includes("water")) {
    return `Sip warm cumin-coriander-fennel water across the day. It hydrates while kindling agni without flooding Kapha.`;
  }

  return `Honor your hunger with freshly cooked seasonal meals, chew slowly, and pause after eating for 3 mindful breaths. Let me know if you seek guidance on specific meals or rituals.`;
}

export default function ChatbotPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Namaste! I am your Annapurna guide. Ask me about Ayurvedic meals, mindful rituals, or balancing your doshas today.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const userName = useMemo(() => user?.name.split(" ")[0] ?? "friend", [user?.name]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    const currentInput = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: currentInput }]);
    setIsThinking(true);
    setTimeout(() => {
      const response = generateResponse(currentInput, userName);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setIsThinking(false);
    }, 600);
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-4xl flex-col px-4 py-10 md:py-12">
        <header className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Ayurvedic Chatbot</p>
          <h1 className="font-display text-3xl text-forest">Converse with your Himalayan guide</h1>
          <p className="text-sm text-forest/75">
            Seek mindful food choices, daily routines, or seasonal rituals. AnnapurnaAI responds with
            curated Ayurvedic wisdom.
          </p>
        </header>
        <div className="mt-6 flex-1 space-y-4 overflow-hidden rounded-3xl border border-forest/10 bg-white/80 p-6 shadow-card backdrop-blur">
          <div className="flex h-[55vh] flex-col gap-4 overflow-y-auto pr-2">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  message.role === "assistant"
                    ? "self-start bg-forest/10 text-forest"
                    : "self-end bg-forest text-sand"
                }`}
              >
                {message.content}
              </div>
            ))}
            {isThinking && (
              <div className="flex items-center gap-2 self-start rounded-2xl bg-forest/10 px-4 py-3 text-sm text-forest">
                <span className="h-2 w-2 animate-bounce rounded-full bg-forest" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-forest [animation-delay:0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-forest [animation-delay:0.3s]" />
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about foods, rituals, or tips..."
              className="flex-1 rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
            <button
              type="submit"
              className="rounded-full bg-turmeric px-6 py-3 text-sm font-semibold text-forest transition hover:bg-turmeric/90"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  );
}

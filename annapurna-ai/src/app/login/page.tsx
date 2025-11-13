"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Invalid credentials. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-160px)] max-w-5xl items-center justify-center px-4 py-12">
      <div className="grid w-full gap-10 rounded-3xl border border-forest/10 bg-white/80 p-8 shadow-card backdrop-blur md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Welcome Back</p>
          <h1 className="font-display text-3xl text-forest">Log in to your Ayurvedic journey</h1>
          <p className="text-sm text-forest/70">
            Continue discovering personalized food remedies, daily rituals, and holistic analytics
            designed for your dosha balance.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-forest">Email</label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-forest">Password</label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              placeholder="••••••"
              className="w-full rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>
          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand transition hover:bg-forest/90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Signing you in..." : "Login"}
          </button>
          <p className="text-center text-sm text-forest/70">
            New to AnnapurnaAI?{" "}
            <Link href="/signup" className="font-semibold text-forest hover:text-turmeric">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

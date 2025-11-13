"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "prefer_not_to_say",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange =
    (field: string) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        age: Number(formData.age),
        gender: formData.gender,
      });
      router.push("/profile-setup");
    } catch (err) {
      console.error(err);
      setError("Unable to create account. Please verify your details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-160px)] max-w-5xl items-center justify-center px-4 py-12">
      <div className="grid w-full gap-10 rounded-3xl border border-forest/10 bg-white/80 p-8 shadow-card backdrop-blur md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Join AnnapurnaAI</p>
          <h1 className="font-display text-3xl text-forest">
            Create your Ayurvedic nourishment companion
          </h1>
          <p className="text-sm text-forest/70">
            Answer a few questions so AnnapurnaAI can align timeless Indian food wisdom with your
            lifestyle and health goals.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-forest">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={handleChange("name")}
              required
              className="w-full rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-forest">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={handleChange("email")}
              required
              className="w-full rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-forest">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={handleChange("password")}
              required
              minLength={6}
              className="w-full rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-forest">Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={handleChange("age")}
                required
                min={0}
                className="w-full rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-forest">Gender</label>
              <select
                value={formData.gender}
                onChange={handleChange("gender")}
                className="w-full rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="non_binary">Non-binary</option>
                <option value="prefer_not_to_say">Prefer not to say</option>
              </select>
            </div>
          </div>
          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-turmeric px-6 py-3 text-sm font-semibold text-forest transition hover:bg-turmeric/90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Creating your profile..." : "Sign Up"}
          </button>
          <p className="text-center text-sm text-forest/70">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-forest hover:text-turmeric">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

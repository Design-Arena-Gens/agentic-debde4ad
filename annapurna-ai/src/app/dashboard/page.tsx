"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/apiClient";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface DashboardMetrics {
  healthScore: number;
  latestStat: {
    waterIntake: number;
    calories: number;
    sleep: number;
    weight: number;
    date: string;
  } | null;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, setUser } = useAuth();
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    waterIntake: "",
    calories: "",
    sleep: "",
    weight: "",
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);

  const fetchDashboard = useCallback(async () => {
    try {
      const response = await api.get("/profile");
      setMetrics(response.data.metrics);
      setUser(response.data.user);
    } catch (error) {
      console.error("Failed to fetch profile", error);
    } finally {
      setIsLoading(false);
    }
  }, [setUser]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const chartData = useMemo(() => {
    if (!user?.dailyStats) return [];
    return user.dailyStats.map((stat) => ({
      ...stat,
      dateLabel: new Date(stat.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
    }));
  }, [user?.dailyStats]);

  const handleSubmit = async () => {
    setFormSubmitting(true);
    setFormError(null);
    try {
      if (Object.values(formData).some((value) => value.trim() === "")) {
        setFormError("Please complete all fields before saving.");
        setFormSubmitting(false);
        return;
      }
      await api.post("/stats", {
        waterIntake: Number(formData.waterIntake),
        calories: Number(formData.calories),
        sleep: Number(formData.sleep),
        weight: Number(formData.weight),
      });
      await fetchDashboard();
      setShowForm(false);
      setFormData({ waterIntake: "", calories: "", sleep: "", weight: "" });
    } catch (error) {
      console.error("Failed to save stats", error);
      setFormError("Unable to save today’s stats. Please try again.");
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Dashboard</p>
            <h1 className="font-display text-3xl text-forest">Daily harmony overview</h1>
          </div>
          <button
            onClick={() => setShowForm((prev) => !prev)}
            className="rounded-full bg-turmeric px-6 py-3 text-sm font-semibold text-forest transition hover:bg-turmeric/90"
          >
            {showForm ? "Cancel" : "Add Today’s Stats"}
          </button>
        </div>

        {showForm && (
          <div className="mt-6 rounded-3xl border border-forest/10 bg-white/80 p-6 shadow-card backdrop-blur">
            <div className="grid gap-4 md:grid-cols-4">
              {[
                { key: "waterIntake", label: "Water Intake (L)" },
                { key: "calories", label: "Calories" },
                { key: "sleep", label: "Sleep (hours)" },
                { key: "weight", label: "Weight (kg)" },
              ].map((field) => (
                <div key={field.key} className="space-y-2">
                  <label className="text-xs uppercase tracking-wide text-forest/70">
                    {field.label}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, [field.key]: event.target.value }))
                    }
                    className="w-full rounded-2xl border border-forest/20 bg-white/70 px-4 py-3 text-sm text-forest outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
                  />
                </div>
              ))}
            </div>
            {formError && (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {formError}
              </div>
            )}
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={formSubmitting}
                className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand transition hover:bg-forest/90 disabled:opacity-70"
              >
                {formSubmitting ? "Saving..." : "Save Stats"}
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-[260px,1fr]">
          <aside className="flex flex-col gap-4">
            <div className="rounded-3xl border border-forest/10 bg-white/80 p-5 text-forest shadow-card backdrop-blur">
              <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Health Score</p>
              <p className="mt-3 text-4xl font-semibold">
                {isLoading ? "..." : metrics?.healthScore ?? "--"}
              </p>
              <p className="mt-2 text-xs text-forest/70">
                Calculated from hydration, sleep, activity, and Ayurvedic profile.
              </p>
            </div>
            <div className="rounded-3xl border border-forest/10 bg-white/80 p-5 text-forest shadow-card backdrop-blur">
              <p className="text-xs uppercase tracking-[0.35em] text-forest/60">Profile Snapshot</p>
              <ul className="mt-3 space-y-2 text-sm text-forest/80">
                <li>Height: {user?.profile.height ? `${user.profile.height} cm` : "—"}</li>
                <li>Weight: {user?.profile.weight ? `${user.profile.weight} kg` : "—"}</li>
                <li>
                  Activity:{" "}
                  {user?.profile.activityLevel
                    ? user.profile.activityLevel.replace("_", " ")
                    : "Not set"}
                </li>
                <li>
                  Conditions:{" "}
                  {user?.profile.diseases && user.profile.diseases.length > 0
                    ? user.profile.diseases.join(", ")
                    : "None"}
                </li>
              </ul>
              <button
                onClick={() => router.push("/profile-setup")}
                className="mt-4 text-xs font-semibold text-forest underline-offset-4 hover:underline"
              >
                Update profile
              </button>
            </div>
          </aside>

          <section className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Hydration"
                subtitle="Water intake today"
                value={
                  metrics?.latestStat
                    ? `${metrics.latestStat.waterIntake.toFixed(1)} L`
                    : user?.dailyStats?.at(-1)
                      ? `${user.dailyStats.at(-1)?.waterIntake.toFixed(1)} L`
                      : "--"
                }
              />
              <MetricCard
                title="Energy"
                subtitle="Calories consumed"
                value={
                  metrics?.latestStat
                    ? `${metrics.latestStat.calories} kcal`
                    : user?.dailyStats?.at(-1)
                      ? `${user.dailyStats.at(-1)?.calories} kcal`
                      : "--"
                }
              />
              <MetricCard
                title="Rest"
                subtitle="Sleep duration"
                value={
                  metrics?.latestStat
                    ? `${metrics.latestStat.sleep} hrs`
                    : user?.dailyStats?.at(-1)
                      ? `${user.dailyStats.at(-1)?.sleep} hrs`
                      : "--"
                }
              />
              <MetricCard
                title="Body"
                subtitle="Current weight"
                value={
                  metrics?.latestStat
                    ? `${metrics.latestStat.weight} kg`
                    : user?.profile.weight
                      ? `${user.profile.weight} kg`
                      : "--"
                }
              />
            </div>

            <div className="rounded-3xl border border-forest/10 bg-white/80 p-6 shadow-card backdrop-blur">
              <h2 className="font-display text-xl text-forest">Weight trend</h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2F4F3A" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#2F4F3A" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#D1B38F" />
                    <XAxis dataKey="dateLabel" stroke="#6E8F6B" />
                    <YAxis stroke="#6E8F6B" />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 16,
                        border: "1px solid rgba(47, 79, 58, 0.2)",
                        backgroundColor: "rgba(245, 240, 230, 0.95)",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="weight"
                      stroke="#2F4F3A"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#weightGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-3xl border border-forest/10 bg-white/80 p-6 shadow-card backdrop-blur">
              <h2 className="font-display text-xl text-forest">Calorie balance</h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="calorieGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E0A024" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#E0A024" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#D1B38F" />
                    <XAxis dataKey="dateLabel" stroke="#6E8F6B" />
                    <YAxis stroke="#6E8F6B" />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 16,
                        border: "1px solid rgba(224, 160, 36, 0.2)",
                        backgroundColor: "rgba(245, 240, 230, 0.95)",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="calories"
                      stroke="#E0A024"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#calorieGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function MetricCard({ title, subtitle, value }: { title: string; subtitle: string; value: string }) {
  return (
    <div className="rounded-3xl border border-forest/10 bg-white/80 p-5 text-forest shadow-card backdrop-blur">
      <p className="text-xs uppercase tracking-[0.35em] text-forest/60">{title}</p>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-forest/70">{subtitle}</p>
    </div>
  );
}

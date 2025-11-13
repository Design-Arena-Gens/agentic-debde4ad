/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "@/lib/apiClient";

export interface Profile {
  height?: number;
  weight?: number;
  activityLevel?: "sedentary" | "light" | "moderate" | "active" | "very_active";
  diseases: string[];
}

export interface DailyStat {
  date: string;
  waterIntake: number;
  calories: number;
  sleep: number;
  weight: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: "male" | "female" | "non_binary" | "prefer_not_to_say";
  profile: Profile;
  dailyStats: DailyStat[];
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  setUser: (user: AuthUser | null) => void;
  login: (email: string, password: string) => Promise<void>;
  signup: (payload: Record<string, any>) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedToken = localStorage.getItem("annapurna_token");
    const storedUser = localStorage.getItem("annapurna_user");
    if (storedToken) {
      setToken(storedToken);
    }
    if (storedUser) {
      setUser(JSON.parse(storedUser) as AuthUser);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (token) {
      localStorage.setItem("annapurna_token", token);
    } else {
      localStorage.removeItem("annapurna_token");
    }
  }, [token]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (user) {
      localStorage.setItem("annapurna_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("annapurna_user");
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    const response = await api.post("/auth/login", { email, password });
    setToken(response.data.token);
    setUser(response.data.user);
  };

  const signup = async (payload: Record<string, any>) => {
    const response = await api.post("/auth/signup", payload);
    setToken(response.data.token);
    setUser(response.data.user);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const refreshProfile = async () => {
    try {
      const response = await api.get("/profile");
      setUser({
        ...response.data.user,
        dailyStats: response.data.user.dailyStats,
      });
    } catch (error) {
      console.error("Unable to refresh profile", error);
    }
  };

  useEffect(() => {
    if (token && !user) {
      refreshProfile().catch((error) => console.error(error));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      setUser,
      login,
      signup,
      logout,
      refreshProfile,
    }),
    [user, token, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

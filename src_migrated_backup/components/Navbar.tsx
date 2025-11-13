"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useMemo } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Remedies", href: "/remedies" },
  { label: "Chatbot", href: "/chatbot" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { token, logout, user } = useAuth();

  const activePath = useMemo(() => {
    if (!pathname) return "/";
    return pathname;
  }, [pathname]);

  const onLogout = () => {
    logout();
    router.replace("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-sand/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 lg:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-sand shadow-card">
            <span className="text-xl font-semibold">ॐ</span>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-forest/70">AnnapurnaAI</p>
            <p className="font-display text-lg text-forest">Ancient Indian Food Recommender</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-forest md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition hover:text-turmeric ${
                activePath === item.href ? "text-turmeric" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {token && user ? (
            <>
              <span className="hidden text-sm text-forest/80 sm:inline">
                Namaste, {user.name.split(" ")[0]}
              </span>
              <button
                onClick={onLogout}
                className="rounded-full border border-forest/20 bg-forest px-4 py-2 text-sm text-sand transition hover:bg-forest/90"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-full border border-forest/30 px-4 py-2 text-sm text-forest transition hover:border-forest hover:text-forest"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-turmeric px-4 py-2 text-sm text-forest transition hover:bg-turmeric/90"
              >
                Signup
              </Link>
            </div>
          )}
        </div>
      </div>
      <nav className="flex items-center gap-3 border-t border-forest/10 bg-sand px-4 py-3 text-sm text-forest md:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-full px-3 py-1 transition ${
              activePath === item.href ? "bg-forest text-sand" : "hover:bg-forest/10"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  Car,
  ClipboardList,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/quote", label: "Quote", icon: ClipboardList },
  { href: "/shipments", label: "Shipments", icon: Truck },
  { href: "/vehicles", label: "Vehicles", icon: Car },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
];

export function AppShell({
  children,
  title,
  eyebrow,
  actions,
}: {
  children: React.ReactNode;
  title: string;
  eyebrow: string;
  actions?: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="isolate min-h-dvh bg-white">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-zinc-950 text-white lg:flex lg:flex-col">
        <div className="flex h-full flex-col">
          <div className="border-b border-white/10 p-6">
            <Link aria-label="Homepage" href="/">
              <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-emerald-300">
                Atlas
              </p>
              <h1 className="mt-2 text-xl font-semibold tracking-tight">
                Auto Logistics
              </h1>
            </Link>
          </div>
          <nav className="flex-1 space-y-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`flex min-h-9 items-center gap-3 rounded-md px-3 text-sm/6 font-medium ${
                  pathname === item.href
                    ? "bg-white/10 text-white"
                    : "text-zinc-300 hover:bg-white/5 hover:text-white"
                }`}
                href={item.href}
              >
                <item.icon aria-hidden="true" className="size-4 shrink-0" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-white/10 p-4 text-base/7 text-zinc-300 sm:text-sm/6">
            <p className="font-medium text-white">VIP ops line.</p>
            <p className="mt-1">24/7 dispatch support.</p>
          </div>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close navigation"
            className="absolute inset-0 bg-zinc-950/40"
            onClick={() => setMobileMenuOpen(false)}
            type="button"
          />
          <div className="relative flex h-full w-full max-w-80 flex-col bg-zinc-950 p-4 text-white ring-1 ring-white/10">
            <div className="flex min-h-12 items-center justify-between gap-4">
              <Link
                aria-label="Homepage"
                className="min-w-0"
                href="/"
                onClick={() => setMobileMenuOpen(false)}
              >
                <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-emerald-300">
                  Atlas
                </p>
                <p className="truncate text-lg font-semibold tracking-tight">
                  Auto Logistics
                </p>
              </Link>
              <button
                aria-label="Close menu"
                className="relative flex size-9 shrink-0 items-center justify-center rounded-md text-zinc-300 hover:bg-white/10 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
                type="button"
              >
                <span
                  aria-hidden="true"
                  className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
                />
                <X aria-hidden="true" className="size-4 shrink-0" />
              </button>
            </div>
            <nav className="mt-6 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-base/7 font-medium ${
                    pathname === item.href
                      ? "bg-white/10 text-white"
                      : "text-zinc-300 hover:bg-white/5 hover:text-white"
                  }`}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon aria-hidden="true" className="size-4 shrink-0" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-zinc-950/10 bg-white/90 backdrop-blur">
          <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                aria-label="Open navigation"
                className="relative flex size-9 shrink-0 items-center justify-center rounded-md text-zinc-700 hover:bg-zinc-100 lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
                type="button"
              >
                <span
                  aria-hidden="true"
                  className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
                />
                <Menu aria-hidden="true" className="size-4 shrink-0" />
              </button>
              <div className="min-w-0">
                <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-emerald-700">
                  {eyebrow}
                </p>
                <h2 className="mt-1 text-xl/6 font-semibold tracking-tight text-zinc-950 sm:text-2xl/7">
                  {title}
                </h2>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {actions}
              <button
                aria-label="Notifications"
                className="relative flex size-9 items-center justify-center rounded-md text-zinc-700 ring-1 ring-zinc-950/10 hover:bg-zinc-50 hover:text-emerald-700"
                type="button"
              >
                <span
                  aria-hidden="true"
                  className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
                />
                <Bell aria-hidden="true" className="size-4 shrink-0" />
              </button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

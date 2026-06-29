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
  Search,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/quote", label: "Quotes", icon: ClipboardList },
  { href: "/shipments", label: "Shipments", icon: Truck },
  { href: "/vehicles", label: "Vehicles", icon: Car },
  { href: "/admin", label: "Ops admin", icon: ShieldCheck },
];

function BrandMark() {
  return (
    <span className="grid size-9 shrink-0 grid-cols-2 gap-1 rounded-xl bg-zinc-950 p-2">
      <span className="rounded-full bg-[#b7ff4a]" />
      <span className="rounded-full bg-[#dcebff]" />
      <span className="rounded-full bg-[#dcebff]" />
      <span className="rounded-full bg-white" />
    </span>
  );
}

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="space-y-1">
      {navItems.map((item) => (
        <Link
          key={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`group flex min-h-11 items-center gap-3 rounded-xl px-3 text-base/7 font-medium transition sm:text-sm/6 ${
            pathname === item.href
              ? "bg-[#eef5ff] text-zinc-950"
              : "text-zinc-500 hover:bg-white hover:text-zinc-950"
          }`}
          href={item.href}
          onClick={onNavigate}
        >
          <item.icon
            aria-hidden="true"
            className={`size-5 shrink-0 sm:size-4 ${
              pathname === item.href
                ? "stroke-zinc-950"
                : "stroke-zinc-400 group-hover:stroke-zinc-700"
            }`}
          />
          <span className="min-w-0 truncate">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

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
    <div className="isolate min-h-dvh bg-[#eef4f8] text-zinc-950">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(21,24,33,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(21,24,33,0.045)_1px,transparent_1px)] bg-[size:72px_72px]"
      />

      <aside className="fixed inset-y-4 left-4 z-20 hidden w-72 rounded-[28px] bg-white/88 p-4 shadow-[0_24px_90px_rgba(21,24,33,0.10)] ring-1 ring-zinc-950/5 backdrop-blur lg:flex lg:flex-col">
        <div className="flex h-full flex-col">
          <Link
            aria-label="Homepage"
            className="flex items-center gap-3 rounded-2xl p-2"
            href="/"
          >
            <BrandMark />
            <div className="min-w-0">
              <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-zinc-950">
                Atlas
              </p>
              <p className="truncate text-base/7 text-zinc-500 sm:text-sm/6">
                Auto Logistics
              </p>
            </div>
          </Link>

          <div className="mt-8 flex-1">
            <NavLinks pathname={pathname} />
          </div>

          <div className="rounded-3xl bg-[#f5f9fc] p-4 ring-1 ring-zinc-950/5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-zinc-500">
                System
              </p>
              <span className="flex items-center gap-2 text-base/7 font-medium text-zinc-700 sm:text-sm/6">
                <span className="size-2 rounded-full bg-[#b7ff4a] shadow-[0_0_18px_rgba(183,255,74,0.75)]" />
                Live
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums">
              98.7%
            </p>
            <p className="mt-1 text-base/7 text-zinc-500 sm:text-sm/6">
              pickup windows protected
            </p>
            <div className="mt-4 h-14 rounded-2xl bg-[linear-gradient(to_right,rgba(117,167,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(117,167,255,0.10)_1px,transparent_1px)] bg-[size:18px_18px] p-2">
              <div className="h-full rounded-xl bg-white/70 ring-1 ring-zinc-950/5" />
            </div>
          </div>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close navigation"
            className="absolute inset-0 bg-zinc-950/30 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            type="button"
          />
          <div className="relative flex h-full w-full max-w-80 flex-col bg-white p-4 text-zinc-950 shadow-2xl ring-1 ring-zinc-950/10">
            <div className="flex min-h-12 items-center justify-between gap-4">
              <Link
                aria-label="Homepage"
                className="flex min-w-0 items-center gap-3"
                href="/"
                onClick={() => setMobileMenuOpen(false)}
              >
                <BrandMark />
                <div className="min-w-0">
                  <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide">
                    Atlas
                  </p>
                  <p className="truncate text-base/7 text-zinc-500">
                    Auto Logistics
                  </p>
                </div>
              </Link>
              <button
                aria-label="Close menu"
                className="relative flex size-9 shrink-0 items-center justify-center rounded-xl text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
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
            <div className="mt-8">
              <NavLinks
                onNavigate={() => setMobileMenuOpen(false)}
                pathname={pathname}
              />
            </div>
          </div>
        </div>
      )}

      <div className="relative lg:pl-80">
        <header className="sticky top-0 z-10 border-b border-zinc-950/5 bg-[#eef4f8]/85 backdrop-blur">
          <div className="mx-auto flex min-h-20 max-w-[1500px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                aria-label="Open navigation"
                className="relative flex size-9 shrink-0 items-center justify-center rounded-xl text-zinc-700 hover:bg-white lg:hidden"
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
                <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-zinc-500">
                  {eyebrow}
                </p>
                <h2 className="mt-1 text-xl/6 font-semibold tracking-tight text-zinc-950 text-balance sm:text-2xl/7">
                  {title}
                </h2>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden min-h-9 items-center gap-2 rounded-full bg-white px-3 text-sm/6 text-zinc-500 ring-1 ring-zinc-950/5 md:flex">
                <Search aria-hidden="true" className="size-4 shrink-0" />
                <span className="whitespace-nowrap">Search lanes</span>
              </div>
              {actions}
              <button
                aria-label="Notifications"
                className="relative flex size-9 items-center justify-center rounded-xl bg-white text-zinc-700 ring-1 ring-zinc-950/5 hover:text-[#2563eb]"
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
        <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

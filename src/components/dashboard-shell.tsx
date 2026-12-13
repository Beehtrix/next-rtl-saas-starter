"use client";

import { LayoutDashboard, Menu, Settings, Sparkles, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

type NavLabels = { overview: string; assistant: string; users: string; settings: string };

export function DashboardShell({
  locale,
  nav,
  menuLabels,
  toolbar,
  children,
}: {
  locale: Locale;
  nav: NavLabels;
  menuLabels: { open: string; close: string };
  toolbar: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const base = `/${locale}/dashboard`;
  const items = [
    { href: base, label: nav.overview, icon: LayoutDashboard },
    { href: `${base}/assistant`, label: nav.assistant, icon: Sparkles },
    { href: `${base}/users`, label: nav.users, icon: Users },
    { href: `${base}/settings`, label: nav.settings, icon: Settings },
  ];

  return (
    <div className="flex min-h-screen overflow-x-clip">
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          "border-border bg-card fixed inset-y-0 start-0 z-50 flex w-64 flex-col border-e transition-transform lg:sticky lg:top-0 lg:h-screen",
          !open && "max-lg:invisible max-lg:-translate-x-full max-lg:rtl:translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo href={`/${locale}`} />
          <button
            type="button"
            className="text-muted-foreground hover:bg-muted rounded-md p-1 lg:hidden"
            onClick={() => setOpen(false)}
            aria-label={menuLabels.close}
          >
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {items.map(({ href, label, icon: Icon }) => {
            const active = href === base ? pathname === base : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-border bg-background/80 sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 backdrop-blur lg:px-8">
          <button
            type="button"
            className="text-muted-foreground hover:bg-muted rounded-md p-2 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label={menuLabels.open}
          >
            <Menu className="size-5" />
          </button>
          <div className="ms-auto flex items-center gap-2">{toolbar}</div>
        </header>
        <main className="flex-1 px-4 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

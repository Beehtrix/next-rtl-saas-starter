import { LogOut } from "lucide-react";
import { Suspense } from "react";
import { logout } from "@/actions/auth";
import { DashboardShell } from "@/components/dashboard-shell";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCurrentUser } from "@/lib/auth";

export default async function DashboardLayout({ children }: LayoutProps<"/[lang]/dashboard">) {
  const { locale, t } = await getDictionary();

  return (
    <DashboardShell
      locale={locale}
      nav={t.dashboard.nav}
      menuLabels={{ open: t.common.openMenu, close: t.common.closeMenu }}
      toolbar={
        <>
          <LocaleSwitcher locale={locale} label={t.common.switchLanguage} />
          <ThemeToggle label={t.common.toggleTheme} />
          <Suspense fallback={<div className="bg-muted size-9 animate-pulse rounded-full" />}>
            <UserMenu />
          </Suspense>
        </>
      }
    >
      <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
    </DashboardShell>
  );
}

async function UserMenu() {
  const [{ locale, t }, user] = await Promise.all([getDictionary(), getCurrentUser()]);
  if (!user) return null;

  const name = user.name[locale];
  return (
    <div className="border-border flex items-center gap-3 border-s ps-3">
      <div className="hidden text-end sm:block">
        <p className="text-sm leading-tight font-medium">{name}</p>
        <p className="text-muted-foreground text-xs">{t.dashboard.users.roles[user.role]}</p>
      </div>
      <span className="bg-primary/15 text-primary grid size-9 place-items-center rounded-full text-sm font-semibold">
        {name.charAt(0)}
      </span>
      <form action={logout}>
        <input type="hidden" name="locale" value={locale} />
        <button
          type="submit"
          aria-label={t.dashboard.nav.logout}
          title={t.dashboard.nav.logout}
          className="text-muted-foreground hover:bg-muted hover:text-foreground inline-flex size-9 items-center justify-center rounded-lg"
        >
          <LogOut className="size-4 rtl:rotate-180" />
        </button>
      </form>
    </div>
  );
}

function PageSkeleton() {
  return (
    <div className="space-y-6" aria-busy>
      <div className="bg-muted h-8 w-64 animate-pulse rounded-lg" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="bg-muted h-28 animate-pulse rounded-2xl" />
        ))}
      </div>
      <div className="bg-muted h-72 animate-pulse rounded-2xl" />
    </div>
  );
}

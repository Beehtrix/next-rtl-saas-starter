import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { getDictionary } from "@/i18n/get-dictionary";
import { DEMO_PASSWORD } from "@/lib/users";
import { LoginForm } from "./login-form";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.nav.login };
}

export default async function LoginPage() {
  const { locale, t } = await getDictionary();

  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Logo href={`/${locale}`} />
        <div className="flex items-center gap-2">
          <LocaleSwitcher locale={locale} label={t.common.switchLanguage} />
          <ThemeToggle label={t.common.toggleTheme} />
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold tracking-tight">{t.auth.title}</h1>
          <p className="text-muted-foreground mt-2 text-sm">{t.auth.subtitle}</p>

          <Suspense>
            <LoginForm locale={locale} labels={t.auth} />
          </Suspense>

          <div className="border-border bg-muted/50 mt-8 rounded-xl border border-dashed p-4 text-sm">
            <p className="font-medium">{t.auth.demoTitle}</p>
            <dl className="text-muted-foreground mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              <dt>{t.auth.demoAdmin}</dt>
              <dd dir="ltr" className="text-foreground text-end font-mono">
                admin@demo.dev
              </dd>
              <dt>{t.auth.demoMember}</dt>
              <dd dir="ltr" className="text-foreground text-end font-mono">
                member@demo.dev
              </dd>
              <dt>{t.auth.demoPassword}</dt>
              <dd dir="ltr" className="text-foreground text-end font-mono">
                {DEMO_PASSWORD}
              </dd>
            </dl>
          </div>

          <Link
            href={`/${locale}`}
            className="text-muted-foreground hover:text-foreground mt-6 inline-flex items-center gap-1 text-sm"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" />
            {t.auth.backHome}
          </Link>
        </div>
      </main>
    </div>
  );
}

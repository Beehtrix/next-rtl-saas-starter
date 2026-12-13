import {
  ArrowRight,
  Check,
  Globe2,
  Languages,
  LayoutDashboard,
  Moon,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { GithubIcon } from "@/components/github-icon";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const featureIcons = {
  rtl: Languages,
  i18n: Globe2,
  auth: ShieldCheck,
  dashboard: LayoutDashboard,
  ai: Sparkles,
  theme: Moon,
} as const;

export default async function HomePage() {
  const { locale, t } = await getDictionary();
  const base = `/${locale}`;

  return (
    <>
      <header className="border-border bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
          <Logo href={base} />
          <nav className="text-muted-foreground hidden items-center gap-6 text-sm md:flex">
            <a href="#features" className="hover:text-foreground">
              {t.nav.features}
            </a>
            <a href="#pricing" className="hover:text-foreground">
              {t.nav.pricing}
            </a>
            <a href={site.repoUrl} className="hover:text-foreground">
              GitHub
            </a>
          </nav>
          <div className="ms-auto flex items-center gap-2">
            <LocaleSwitcher locale={locale} label={t.common.switchLanguage} />
            <ThemeToggle label={t.common.toggleTheme} />
            <Link
              href={`${base}/login`}
              className="bg-primary text-primary-foreground hidden h-9 items-center rounded-lg px-4 text-sm font-medium transition hover:opacity-90 sm:inline-flex"
            >
              {t.nav.login}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="bg-primary/20 pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-96 max-w-4xl rounded-full blur-3xl"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:py-28">
            <div>
              <span className="border-border bg-muted text-muted-foreground inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
                <bdi>{t.hero.badge}</bdi>
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                {t.hero.title}
              </h1>
              <p className="text-muted-foreground mt-6 text-lg text-pretty">{t.hero.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`${base}/login`}
                  className="bg-primary text-primary-foreground inline-flex h-11 items-center gap-2 rounded-lg px-5 font-medium transition hover:opacity-90"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </Link>
                <a
                  href={site.repoUrl}
                  className="border-border hover:bg-muted inline-flex h-11 items-center gap-2 rounded-lg border px-5 font-medium transition"
                >
                  <GithubIcon className="size-4" />
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>
            <DashboardPreview locale={locale} labels={t.dashboard} />
          </div>
        </section>

        <section id="features" className="border-border bg-muted/40 border-t py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-balance">{t.features.title}</h2>
              <p className="text-muted-foreground mt-4">{t.features.subtitle}</p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(Object.keys(featureIcons) as (keyof typeof featureIcons)[]).map((key) => {
                const Icon = featureIcons[key];
                const item = t.features.items[key];
                return (
                  <div key={key} className="border-border bg-card rounded-2xl border p-6">
                    <span className="bg-primary/10 text-primary grid size-10 place-items-center rounded-lg">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground mt-2 text-sm">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight">{t.pricing.title}</h2>
              <p className="text-muted-foreground mt-4">{t.pricing.subtitle}</p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {(["starter", "pro", "enterprise"] as const).map((key) => {
                const plan = t.pricing.plans[key];
                const featured = key === "pro";
                return (
                  <div
                    key={key}
                    className={cn(
                      "bg-card relative flex flex-col rounded-2xl border p-8",
                      featured ? "border-primary shadow-primary/10 shadow-lg" : "border-border",
                    )}
                  >
                    {featured && (
                      <span className="bg-primary text-primary-foreground absolute start-8 -top-3 rounded-full px-3 py-0.5 text-xs font-medium">
                        {t.pricing.popular}
                      </span>
                    )}
                    <h3 className="font-semibold">{plan.name}</h3>
                    <p className="text-muted-foreground mt-2 text-sm">{plan.description}</p>
                    <p className="mt-6 flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{formatCurrency(locale, plan.price)}</span>
                      <span className="text-muted-foreground text-sm">{t.pricing.perMonth}</span>
                    </p>
                    <ul className="mt-6 flex-1 space-y-3 text-sm">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="text-primary mt-0.5 size-4 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`${base}/login`}
                      className={cn(
                        "mt-8 inline-flex h-10 items-center justify-center rounded-lg text-sm font-medium transition",
                        featured
                          ? "bg-primary text-primary-foreground hover:opacity-90"
                          : "border-border hover:bg-muted border",
                      )}
                    >
                      {t.pricing.cta}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-border text-muted-foreground border-t py-8 text-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4">
          <p>{t.footer.rights}</p>
          <p>
            {t.footer.builtBy}{" "}
            <a href={site.author.url} className="text-foreground hover:text-primary font-medium">
              {site.author.name}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

function DashboardPreview({
  locale,
  labels,
}: {
  locale: Parameters<typeof formatNumber>[0];
  labels: Awaited<ReturnType<typeof getDictionary>>["t"]["dashboard"];
}) {
  const bars = [38, 52, 45, 61, 58, 72, 80];
  return (
    <div aria-hidden className="border-border bg-card shadow-primary/10 rounded-2xl border p-4 shadow-2xl">
      <div className="flex gap-4">
        <div className="border-border hidden w-32 shrink-0 space-y-2 border-e pe-4 sm:block">
          {[labels.nav.overview, labels.nav.users, labels.nav.settings].map((item, i) => (
            <div
              key={item}
              className={cn(
                "rounded-md px-2 py-1.5 text-xs",
                i === 0 ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground",
              )}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="border-border rounded-lg border p-3">
              <p className="text-muted-foreground text-xs">{labels.overview.stats.revenue}</p>
              <p className="mt-1 text-lg font-semibold">{formatCurrency(locale, 48250)}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                {formatPercent(locale, 0.124, { signed: true })}
              </p>
            </div>
            <div className="border-border rounded-lg border p-3">
              <p className="text-muted-foreground text-xs">{labels.overview.stats.customers}</p>
              <p className="mt-1 text-lg font-semibold">{formatNumber(locale, 2318)}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                {formatPercent(locale, 0.081, { signed: true })}
              </p>
            </div>
          </div>
          <div className="border-border flex h-32 items-end gap-2 rounded-lg border p-3">
            {bars.map((h, i) => (
              <div key={i} className="bg-primary/80 flex-1 rounded-t" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

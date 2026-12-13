import type { Metadata } from "next";
import { TrendingDown, TrendingUp } from "lucide-react";
import { getDictionary, interpolate } from "@/i18n/get-dictionary";
import { requireUser } from "@/lib/auth";
import { formatCurrency, formatNumber, formatPercent, formatRelativeHours, monthNames } from "@/lib/format";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.dashboard.nav.overview };
}

const revenue = [18400, 21900, 20100, 24800, 27300, 26100, 30900, 33800, 32400, 37900, 42600, 48250];

export default async function OverviewPage() {
  const { locale, t } = await getDictionary();
  const user = await requireUser(locale);
  const labels = t.dashboard.overview;

  const stats = [
    { label: labels.stats.revenue, value: formatCurrency(locale, 48250), change: 0.124, goodWhenUp: true },
    { label: labels.stats.customers, value: formatNumber(locale, 2318), change: 0.081, goodWhenUp: true },
    { label: labels.stats.conversion, value: formatPercent(locale, 0.0374), change: 0.006, goodWhenUp: true },
    { label: labels.stats.churn, value: formatPercent(locale, 0.021), change: -0.004, goodWhenUp: false },
  ];

  const max = Math.max(...revenue);
  const months = monthNames(locale);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          {interpolate(t.dashboard.greeting, { name: user.name[locale] })}
        </h1>
        <p className="text-muted-foreground mt-1">{labels.subtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const up = stat.change > 0;
          const good = up === stat.goodWhenUp;
          const Icon = up ? TrendingUp : TrendingDown;
          return (
            <div key={stat.label} className="border-border bg-card rounded-2xl border p-5">
              <p className="text-muted-foreground text-sm">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">{stat.value}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium",
                    good
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "bg-red-500/10 text-red-700 dark:text-red-400",
                  )}
                >
                  <Icon className="size-3" />
                  {formatPercent(locale, stat.change, { signed: true })}
                </span>
                <span className="text-muted-foreground">{labels.vsLastMonth}</span>
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <section className="border-border bg-card rounded-2xl border p-6 xl:col-span-2">
          <h2 className="font-semibold">{labels.chartTitle}</h2>
          <div className="mt-6 flex h-64 items-end gap-2 sm:gap-3">
            {revenue.map((value, i) => (
              <div
                key={months[i]}
                className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-muted-foreground text-[10px] opacity-0 transition group-hover:opacity-100">
                  {formatCurrency(locale, value)}
                </span>
                <div
                  className="bg-primary/80 group-hover:bg-primary w-full rounded-t-md transition"
                  style={{ height: `${(value / max) * 100}%` }}
                  title={`${months[i]}: ${formatCurrency(locale, value)}`}
                />
                <span className="text-muted-foreground text-[11px]">{months[i]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="border-border bg-card rounded-2xl border p-6">
          <h2 className="font-semibold">{labels.activityTitle}</h2>
          <ol className="border-border mt-6 space-y-5 border-s ps-5">
            {labels.activity.map((item, i) => (
              <li key={item} className="relative text-sm">
                <span className="border-card bg-primary absolute -start-[25px] top-1.5 size-2.5 rounded-full border-2" />
                <p>{item}</p>
                <p className="text-muted-foreground mt-0.5 text-xs">
                  {formatRelativeHours(locale, i * 3 + 1)}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

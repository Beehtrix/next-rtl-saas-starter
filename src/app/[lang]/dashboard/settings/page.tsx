import type { Metadata } from "next";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeSelect } from "@/components/theme-select";
import { getDictionary } from "@/i18n/get-dictionary";
import { requireUser } from "@/lib/auth";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.dashboard.settings.title };
}

export default async function SettingsPage() {
  const { locale, t } = await getDictionary();
  const user = await requireUser(locale);
  const labels = t.dashboard.settings;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{labels.title}</h1>
        <p className="text-muted-foreground mt-1">{labels.subtitle}</p>
      </div>

      <section className="border-border bg-card rounded-2xl border p-6">
        <h2 className="font-semibold">{labels.profile}</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">{t.dashboard.users.name}</dt>
            <dd className="mt-1 font-medium">{user.name[locale]}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t.dashboard.users.email}</dt>
            <dd className="mt-1 font-medium">
              <bdi dir="ltr">{user.email}</bdi>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t.dashboard.users.role}</dt>
            <dd className="mt-1 font-medium">{t.dashboard.users.roles[user.role]}</dd>
          </div>
        </dl>
      </section>

      <section className="border-border bg-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6">
        <div>
          <h2 className="font-semibold">{labels.language}</h2>
          <p className="text-muted-foreground mt-1 text-sm">{labels.languageHint}</p>
        </div>
        <LocaleSwitcher locale={locale} label={labels.language} variant="segmented" />
      </section>

      <section className="border-border bg-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6">
        <div>
          <h2 className="font-semibold">{labels.theme}</h2>
          <p className="text-muted-foreground mt-1 text-sm">{labels.themeHint}</p>
        </div>
        <ThemeSelect
          labels={{ light: labels.light, dark: labels.dark, system: labels.system, group: labels.theme }}
        />
      </section>
    </div>
  );
}

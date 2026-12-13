"use client";

import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { login } from "@/actions/auth";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function LoginForm({ locale, labels }: { locale: Locale; labels: Dictionary["auth"] }) {
  const [state, action, pending] = useActionState(login, undefined);
  const from = useSearchParams().get("from") ?? "";

  return (
    <form action={action} className="mt-8 space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="from" value={from} />

      <label className="block">
        <span className="text-sm font-medium">{labels.email}</span>
        <input
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          required
          defaultValue="admin@demo.dev"
          className="border-border bg-background focus:border-primary focus:ring-primary/20 mt-1.5 block h-10 w-full rounded-lg border px-3 text-sm outline-none focus:ring-2 rtl:text-right"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium">{labels.password}</span>
        <input
          name="password"
          type="password"
          dir="ltr"
          autoComplete="current-password"
          required
          defaultValue="demo1234"
          className="border-border bg-background focus:border-primary focus:ring-primary/20 mt-1.5 block h-10 w-full rounded-lg border px-3 text-sm outline-none focus:ring-2 rtl:text-right"
        />
      </label>

      {state?.error && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
          {labels.invalid}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-primary text-primary-foreground inline-flex h-10 w-full items-center justify-center rounded-lg text-sm font-medium transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? labels.submitting : labels.submit}
      </button>
    </form>
  );
}

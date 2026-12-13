"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { encryptSession, SESSION_COOKIE, SESSION_TTL_SECONDS } from "@/lib/session";
import { verifyCredentials } from "@/lib/users";

export type LoginState = { error?: "invalid" } | undefined;

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

function localeFrom(formData: FormData): Locale {
  const locale = formData.get("locale");
  return typeof locale === "string" && isLocale(locale) ? locale : defaultLocale;
}

function safeRedirectPath(value: FormDataEntryValue | null, locale: Locale) {
  const fallback = `/${locale}/dashboard`;
  if (typeof value !== "string") return fallback;
  return value.startsWith(`/${locale}/dashboard`) ? value : fallback;
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const locale = localeFrom(formData);
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: "invalid" };

  const user = await verifyCredentials(parsed.data.email, parsed.data.password);
  if (!user) return { error: "invalid" };

  const token = await encryptSession({ userId: user.id, role: user.role });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  redirect(safeRedirectPath(formData.get("from"), locale));
}

export async function logout(formData: FormData) {
  (await cookies()).delete(SESSION_COOKIE);
  redirect(`/${localeFrom(formData)}/login`);
}

export async function setLocalePreference(locale: Locale) {
  if (!isLocale(locale)) return;
  (await cookies()).set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}

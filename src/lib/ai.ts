import "server-only";
import { openai } from "@ai-sdk/openai";
import type { LanguageModel } from "ai";
import type { Locale } from "@/i18n/config";
import type { CurrentUser } from "./auth";
import { createDemoModel } from "./ai-demo";

export const DEFAULT_OPENAI_MODEL = "gpt-5.4-mini";

export function isAiDemoMode() {
  return !process.env.OPENAI_API_KEY;
}

export function getChatModel(): LanguageModel {
  if (isAiDemoMode()) return createDemoModel();
  return openai(process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL);
}

export function assistantInstructions(locale: Locale, user: CurrentUser) {
  const interfaceLanguage = locale === "ar" ? "Arabic" : "English";
  return [
    "You are the in-app assistant for RTL SaaS Starter, a bilingual (Arabic/English) SaaS dashboard.",
    "Always reply in the language of the user's latest message. If it is unclear, use the interface language.",
    `The interface language is ${interfaceLanguage}.`,
    "Use concise Markdown. Keep code, file names, commands and technical identifiers in English inside backticks or fenced code blocks.",
    `The current user is ${user.name.en} with the ${user.role} role.`,
  ].join("\n");
}

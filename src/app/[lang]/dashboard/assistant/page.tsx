import type { Metadata } from "next";
import { Chat } from "@/components/chat";
import { getDictionary } from "@/i18n/get-dictionary";
import { isAiDemoMode } from "@/lib/ai";
import { requireUser } from "@/lib/auth";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.dashboard.assistant.title };
}

export default async function AssistantPage() {
  const { locale, t } = await getDictionary();
  await requireUser(locale);

  return <Chat locale={locale} labels={t.dashboard.assistant} demoMode={isAiDemoMode()} />;
}

import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  safeValidateUIMessages,
  streamText,
  toUIMessageStream,
} from "ai";
import { z } from "zod";
import { defaultLocale, isLocale } from "@/i18n/config";
import { assistantInstructions, getChatModel } from "@/lib/ai";
import { getCurrentUser } from "@/lib/auth";
import { createRateLimiter } from "@/lib/rate-limit";

const MAX_HISTORY = 20;
const MAX_CHARS = 8000;

const rateLimit = createRateLimiter({ limit: 20, windowMs: 60_000 });

const bodySchema = z.object({
  locale: z.string().optional(),
  messages: z.array(z.unknown()).min(1).max(100),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });

  const limited = rateLimit(user.id);
  if (!limited.ok) {
    return Response.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(Math.ceil(limited.retryAfterMs / 1000)) } },
    );
  }

  const body = bodySchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "invalid_request" }, { status: 400 });

  const validated = await safeValidateUIMessages({ messages: body.data.messages.slice(-MAX_HISTORY) });
  if (!validated.success) return Response.json({ error: "invalid_messages" }, { status: 400 });

  const messages = validated.data.filter((m) => m.role === "user" || m.role === "assistant");
  const totalChars = messages
    .flatMap((m) => m.parts)
    .reduce((sum, part) => sum + (part.type === "text" ? part.text.length : 0), 0);
  if (totalChars > MAX_CHARS) return Response.json({ error: "too_long" }, { status: 413 });

  const locale = isLocale(body.data.locale) ? body.data.locale : defaultLocale;

  const result = streamText({
    model: getChatModel(),
    instructions: assistantInstructions(locale, user),
    messages: await convertToModelMessages(messages),
    maxOutputTokens: 1024,
    abortSignal: request.signal,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}

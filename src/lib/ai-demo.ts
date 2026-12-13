import { simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";

const ARABIC_SCRIPT = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;

export function isArabicText(text: string) {
  return ARABIC_SCRIPT.test(text);
}

function quote(text: string) {
  const trimmed = text.trim().replace(/\s+/g, " ");
  return trimmed.length > 140 ? `${trimmed.slice(0, 140)}…` : trimmed;
}

/** Scripted Markdown reply used when no OPENAI_API_KEY is configured. */
export function demoReply(userText: string) {
  if (isArabicText(userText)) {
    return `**وضع العرض التجريبي** — لم يتم ضبط \`OPENAI_API_KEY\`، لذلك هذا رد مكتوب مسبقًا. أضف المفتاح إلى \`.env.local\` للمحادثة مع نموذج حقيقي.

> ${quote(userText)}

إليك ما يعرضه هذا المساعد:

- عرض Markdown أثناء البث باستخدام **Streamdown**
- كل فقرة تحدد اتجاهها بنفسها، فيبقى النص المختلط مثل Next.js و React مقروءًا
- يرد المساعد بلغة سؤالك تلقائيًا، سواء كانت العربية أو English
- تبقى الشيفرة البرمجية دائمًا من اليسار إلى اليمين:

\`\`\`ts
const result = streamText({ model, messages });
\`\`\`

جرّب أن تكتب سؤالًا بالإنجليزية لترى الاتجاه يتغير.`;
  }

  return `**Demo mode** — no \`OPENAI_API_KEY\` is set, so this is a scripted reply. Add a key to \`.env.local\` to chat with a real model.

> ${quote(userText)}

Here's what this assistant shows off:

- Streaming Markdown rendered with **Streamdown**
- Every paragraph picks its own direction, so mixed text stays readable
- Replies come back in the language you write in, English or العربية
- Code blocks always stay left-to-right:

\`\`\`ts
const result = streamText({ model, messages });
\`\`\`

Try asking something in Arabic, like "مرحبًا، كيف حالك؟", to see the direction flip.`;
}

/** Splits text into word-sized deltas so the demo streams like a real model. */
export function toDeltas(text: string) {
  return text.match(/\S+\s*|\s+/g) ?? [];
}

type PromptMessage = { role: string; content: unknown };

function lastUserText(prompt: PromptMessage[]) {
  const last = [...prompt].reverse().find((m) => m.role === "user");
  if (!last || !Array.isArray(last.content)) return "";
  return last.content
    .filter((part): part is { type: "text"; text: string } => part?.type === "text")
    .map((part) => part.text)
    .join("\n");
}

const usage = {
  inputTokens: { total: 0, noCache: 0, cacheRead: undefined, cacheWrite: undefined },
  outputTokens: { total: 0, text: 0, reasoning: undefined },
};

export function createDemoModel() {
  return new MockLanguageModelV4({
    provider: "demo",
    modelId: "scripted-demo",
    doStream: async ({ prompt }) => ({
      stream: simulateReadableStream({
        initialDelayInMs: 300,
        chunkDelayInMs: 25,
        chunks: [
          { type: "text-start" as const, id: "text-1" },
          ...toDeltas(demoReply(lastUserText(prompt as PromptMessage[]))).map((delta) => ({
            type: "text-delta" as const,
            id: "text-1",
            delta,
          })),
          { type: "text-end" as const, id: "text-1" },
          {
            type: "finish" as const,
            finishReason: { unified: "stop" as const, raw: undefined },
            logprobs: undefined,
            usage,
          },
        ],
      }),
    }),
  });
}

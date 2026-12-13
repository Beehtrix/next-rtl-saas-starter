import { streamText } from "ai";
import { describe, expect, it } from "vitest";
import { createDemoModel, demoReply, isArabicText, toDeltas } from "./ai-demo";

describe("demo assistant", () => {
  it("detects Arabic script", () => {
    expect(isArabicText("مرحبا")).toBe(true);
    expect(isArabicText("Hello Next.js")).toBe(false);
  });

  it("replies in the language of the question", () => {
    expect(demoReply("كيف حالك؟")).toContain("وضع العرض التجريبي");
    expect(demoReply("How are you?")).toContain("Demo mode");
  });

  it("splits text into deltas that rebuild the original", () => {
    const text = demoReply("Hello");
    expect(toDeltas(text).join("")).toBe(text);
  });

  it("streams the scripted reply through streamText", async () => {
    const result = streamText({
      model: createDemoModel(),
      messages: [{ role: "user", content: "اشرح لي الخصائص المنطقية" }],
    });
    const text = await result.text;
    expect(text).toContain("وضع العرض التجريبي");
    expect(text).toContain("اشرح لي الخصائص المنطقية");
  });
});

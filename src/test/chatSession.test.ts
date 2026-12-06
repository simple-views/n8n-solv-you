import { describe, expect, it, vi } from "vitest";
import {
  CHAT_SESSION_STORAGE_KEY,
  createN8nChatRequestBody,
  getChatSessionId,
  getN8nReply,
} from "@/lib/chatSession";

const createMemoryStorage = () => {
  const values = new Map<string, string>();
  return {
    values,
    getItem: vi.fn((key: string) => values.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => values.set(key, value)),
  };
};

describe("website chat n8n request behavior", () => {
  it("creates and reuses a visit session ID in session storage", () => {
    const storage = createMemoryStorage();
    const createUuid = vi.fn(() => "11111111-2222-4333-8444-555555555555");

    const firstSessionId = getChatSessionId(storage, createUuid);
    const nextSessionId = getChatSessionId(storage, createUuid);

    expect(firstSessionId).toBe("gpflowai_11111111-2222-4333-8444-555555555555");
    expect(nextSessionId).toBe(firstSessionId);
    expect(storage.values.get(CHAT_SESSION_STORAGE_KEY)).toBe(firstSessionId);
    expect(createUuid).toHaveBeenCalledTimes(1);
  });

  it("sends the exact message and sessionId body shape", () => {
    expect(createN8nChatRequestBody("How does WhatsApp automation work?", "gpflowai_test-session")).toEqual({
      message: "How does WhatsApp automation work?",
      sessionId: "gpflowai_test-session",
    });
  });

  it("prefers reply, then output, and accepts a plain-text response", () => {
    expect(getN8nReply({ reply: "Live reply", output: "Fallback" })).toBe("Live reply");
    expect(getN8nReply({ output: "Fallback" })).toBe("Fallback");
    expect(getN8nReply("Plain text reply")).toBe("Plain text reply");
  });
});
export const CHAT_SESSION_STORAGE_KEY = "gpflowai_chat_session_id";

type SessionStorageLike = Pick<Storage, "getItem" | "setItem">;

export const getChatSessionId = (
  storage: SessionStorageLike,
  createUuid: () => string = () => crypto.randomUUID(),
): string => {
  const storedSessionId = storage.getItem(CHAT_SESSION_STORAGE_KEY);
  if (storedSessionId) return storedSessionId;

  const sessionId = `gpflowai_${createUuid()}`;
  storage.setItem(CHAT_SESSION_STORAGE_KEY, sessionId);
  return sessionId;
};

export const createN8nChatRequestBody = (message: string, sessionId: string) => ({
  message,
  sessionId,
});

export const getN8nReply = (data: unknown): string => {
  if (typeof data === "string") return data || "n8n returned an empty reply.";
  if (typeof data === "object" && data !== null) {
    if ("reply" in data && typeof data.reply === "string" && data.reply) return data.reply;
    if ("output" in data && typeof data.output === "string" && data.output) return data.output;
    return JSON.stringify(data);
  }
  return "n8n returned an empty reply.";
};
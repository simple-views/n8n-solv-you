import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";

const N8N_PRODUCTION_WEBHOOK_URL =
  "https://n8n-k1na.srv2244612.hstgr.cloud/webhook/website-webhook";

const ChatRequestSchema = z.object({
  message: z.string().trim().min(1).max(500),
  sessionId: z.string().regex(/^gpflowai_[a-zA-Z0-9-]+$/).max(128),
}).strict();

const jsonResponse = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  const requestBody = await req.json().catch(() => null);
  const parsedBody = ChatRequestSchema.safeParse(requestBody);
  if (!parsedBody.success) {
    return jsonResponse(
      { error: parsedBody.error.issues[0]?.message ?? "Invalid chat request." },
      400,
    );
  }

  try {
    const webhookResponse = await fetch(N8N_PRODUCTION_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: parsedBody.data.message,
        sessionId: parsedBody.data.sessionId,
      }),
    });
    const responseBody = await webhookResponse.text();

    return new Response(responseBody, {
      status: webhookResponse.status,
      headers: {
        ...corsHeaders,
        "Content-Type": webhookResponse.headers.get("Content-Type") ?? "text/plain; charset=utf-8",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return jsonResponse({ error: message }, 502);
  }
});
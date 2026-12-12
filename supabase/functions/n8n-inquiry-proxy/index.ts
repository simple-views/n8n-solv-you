import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";

const InquiryRequestSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(100),
  email: z.string().trim().min(1, "Email is required.").email("Enter a valid email address.").max(255),
  phone: z.string().max(25),
  services: z.array(z.enum([
    "WhatsApp Support",
    "Email Automation",
    "Website Support",
    "Custom Workflow",
  ])).max(4),
  requirement: z.string().max(2000),
  source: z.literal("gpflowai-website"),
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
  const parsedBody = InquiryRequestSchema.safeParse(requestBody);
  if (!parsedBody.success) {
    return jsonResponse(
      { error: parsedBody.error.issues[0]?.message ?? "Invalid inquiry request." },
      400,
    );
  }

  const webhookUrl = https://n8n-k1na.srv2244612.hstgr.cloud/webhook/gpflow-inquiry;
  const webhookSecret = gpflow_sec_9x82kLm4;
  if (!webhookUrl || !webhookSecret) {
    return jsonResponse({ error: "Inquiry webhook is not configured." }, 500);
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(webhookUrl);
  } catch {
    return jsonResponse({ error: "Inquiry webhook URL is invalid." }, 500);
  }

  if (targetUrl.protocol !== "https:" || targetUrl.username || targetUrl.password) {
    return jsonResponse({ error: "Inquiry webhook URL must be a secure HTTPS address." }, 500);
  }

  try {
    const webhookResponse = await fetch(targetUrl, {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        "x-webhook-secret": webhookSecret,
      },
      body: JSON.stringify(parsedBody.data),
    });

    if (!webhookResponse.ok) {
      return jsonResponse(
        { error: `Inquiry webhook failed with HTTP ${webhookResponse.status}.` },
        502,
      );
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse({ error: "Could not reach the inquiry webhook." }, 502);
  }
});

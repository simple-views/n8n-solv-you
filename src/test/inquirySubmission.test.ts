import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    functions: {
      invoke: vi.fn(),
    },
  },
}));

import { supabase } from "@/integrations/supabase/client";
import { submitInquiry, type InquiryPayload } from "@/lib/inquirySubmission";

const invoke = vi.mocked(supabase.functions.invoke);
const payload: InquiryPayload = {
  name: "Aryan Patil",
  email: "aryan@example.com",
  phone: "+91 98765 43210",
  services: ["WhatsApp Support"],
  requirement: "Automate customer replies",
  source: "gpflowai-website",
};

describe("contact inquiry delivery", () => {
  beforeEach(() => invoke.mockReset());

  it("sends the required payload and accepts an explicit successful response", async () => {
    invoke.mockResolvedValue({ data: { ok: true }, error: null } as never);

    await expect(submitInquiry(payload)).resolves.toEqual({ ok: true });
    expect(invoke).toHaveBeenCalledWith("n8n-inquiry-proxy", { body: payload });
  });

  it("rejects an Edge Function error so the form cannot show success", async () => {
    invoke.mockResolvedValue({ data: null, error: new Error("Function unavailable") } as never);

    await expect(submitInquiry(payload)).rejects.toThrow("Function unavailable");
  });

  it("rejects a response that does not confirm delivery", async () => {
    invoke.mockResolvedValue({ data: { ok: false, error: "Webhook rejected" }, error: null } as never);

    await expect(submitInquiry(payload)).rejects.toThrow("Webhook rejected");
  });
});
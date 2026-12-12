import { supabase } from "@/integrations/supabase/client";

export type InquiryPayload = {
  name: string;
  email: string;
  phone: string;
  services: string[];
  requirement: string;
  source: "gpflowai-website";
};

export const submitInquiry = async (payload: InquiryPayload): Promise<{ ok: true }> => {
  const { data, error } = await supabase.functions.invoke<{ ok?: boolean; error?: string }>(
    "n8n-inquiry-proxy",
    { body: payload },
  );

  if (error) throw error;
  if (data?.ok !== true) {
    throw new Error(data?.error ?? "Inquiry delivery failed.");
  }

  return { ok: true };
};
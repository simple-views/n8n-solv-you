# Architecture Decisions

- Route website chat traffic through a dedicated Cloud Edge Function so the n8n webhook is called server-side and its responses can be surfaced consistently.
- Keep chat session creation, request payload shaping, and reply extraction in `src/lib/chatSession.ts` so those behaviors stay testable.
- Route contact inquiry submissions through a dedicated Cloud Edge Function so n8n credentials stay server-side and confirmation follows successful delivery.
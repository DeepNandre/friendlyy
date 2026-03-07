
## Understanding What's Been Built

**Friendly** is a consumer-facing AI agent that makes real phone calls on the user's behalf. The current stack:

- **Frontend**: React/Vite, polished landing page + a full chat UI at `/chat`
- **Backend**: FastAPI, Redis, SSE for real-time streaming
- **Agents**: Blitz (parallel calls to find services + get quotes), VibeCoder (build websites), Inbox (check Gmail via Composio), Call Friend (call personal contacts via Twilio + ElevenLabs), and stubs for Bounce/Queue/Bid
- **AI**: Mistral via NVIDIA NIM for routing + chat, ElevenLabs for voice, Twilio for telephony, Google Places for business discovery
- **Infrastructure**: W&B Weave for observability, Railway for deployment

The core differentiator: **outbound AI calls on behalf of a consumer**. Most competitors (Bland AI, Retell, Phonely, OpenCall) are **inbound** — they answer calls for businesses. Friendly is the other side: it makes calls FOR the user.

---

## Competitive Landscape Analysis

After reading YC directory:

| Company | Direction | Funded |
|---|---|---|
| **Simple AI (YC S24)** | EXACT same concept — AI phone assistant for consumers | $14M seed |
| OpenCall.ai (YC W24) | Inbound — captures missed calls for businesses | $6M |
| Phonely (YC S24) | Inbound — 24/7 phone support for businesses | Active |
| Retell / Bland AI / VAPI | Infrastructure — APIs for developers to build voice agents | Series A+ |
| Hey Revia (YC S24) | Healthcare-specific outbound calling | Acquired |

**The key insight**: Simple AI raised $14M doing exactly what Friendly does. This validates the market. The difference is Friendly also has VibeCoder, inbox, and parallel multi-call orchestration (Blitz). Simple AI focuses purely on the phone call consumer use case.

a16z thesis on voice agents: *"No human will ever again have to make a call"* — written May 2024, updated 2025. This is a hot, validated category.

---

## From Hackathon → Real Product: Strategic Options

### Option A — Stay Consumer, Go Deep on Blitz (Best differentiation)
The parallel multi-call "Blitz" feature is genuinely novel. Simple AI calls one business at a time. Blitz calls 3-5 in parallel, gets you the best quote in 60 seconds instead of 15 minutes. That's the real moat. Double down:
- Expand to 10 parallel calls
- Add price comparison UI (show all quotes side by side)
- Add "accept this quote" CTA that books the appointment
- Build a recurring use case (get boiler serviced every year → Friendly remembers and calls)
- iOS/Android app with push notifications ("Your plumber quote is in")

### Option B — Pivot to B2B (Fastest revenue)
Sell Blitz as a managed service to industries that need parallel outbound calling at scale:
- Real estate agents who need to call multiple tradespeople for a renovation
- Property managers calling maintenance vendors
- Insurance brokers getting quotes
This is a cleaner GTM but less interesting and more competitive.

### Option C — Niche down into a specific vertical (YC-style)
Pick one vertical where phone calls are the biggest pain point with high willingness to pay:
- **Healthcare**: Booking specialist appointments (notorious wait times, phone-only)
- **Immigration/Legal**: Calling courts, embassies, HMRC
- **Home ownership**: Finding tradespeople is universal, high-frequency, high-anxiety

---

## What Should Actually Be Built Next (Prioritized)

### 1. Fix the build error first
`src/hooks/useCallFriendStream.ts(142,37): error TS2339: Property 'data' does not exist on type 'Event'` — the `MessageEvent` needs to be cast properly. Quick fix.

### 2. The "Close the Loop" Problem (Highest product value)
Right now Friendly finds businesses and calls them. But what happens after? The user gets a summary but can't **confirm** a booking. Adding:
- A structured result card showing "Pimlico Plumbers: £120 call-out, available Thursday 2pm → **Confirm booking?**"
- That CTA sends Friendly back to call the business and confirm
This turns Friendly from "information gathering" to "task completion" — a huge step up in value.

### 3. Mobile-first PWA / App
The use case is inherently mobile. You're about to leave the house, you need a plumber. You need a push notification when Friendly gets results. The current web app works but needs:
- PWA manifest + service worker for push notifications
- Responsive chat layout optimized for phone
- "Share location" so Blitz can use actual GPS instead of asking for a city

### 4. Memory & Personalization
Right now each conversation is stateless (localStorage at best). Real value comes from:
- Remembering "my usual plumber is Dave at Pimlico"
- "Last time you needed an electrician you were in Hackney"
- Contacts book for Call Friend
- Recurring reminders ("boiler service every October")

### 5. The pricing model needs to become real
The landing page shows a slider-based pricing model but there's no actual payment. Options:
- **Credits model**: 10 calls = $9.99 (like tokens)
- **Subscription**: $14.99/mo for 50 calls/month (Simple AI's model)
- **Free + usage**: First 5 calls free, then credit-based

---

## The Plan I'd Present to the Team

```text
Phase 1 (now → 4 weeks): Make it actually work end-to-end
  - Fix TS build error
  - "Confirm booking" button after Blitz results
  - PWA with push notifications
  - Real Stripe payments (credits model)
  - Demo video showing the full flow

Phase 2 (month 2): Retention & differentiation
  - User memory (Supabase auth + profile)
  - Contacts for Call Friend
  - Blitz expanded to 5-7 parallel calls
  - Side-by-side quote comparison UI
  - SMS follow-up when calls complete

Phase 3 (month 3): Growth
  - iOS/Android app (React Native or PWA install)
  - Referral program ("give 5 calls, get 5 calls")
  - Niche landing pages (Friendly for Landlords, etc.)
  - Partner with tradespeople directories
```

---

## Immediate Code Changes to Plan

**Fix #1 — Build error in useCallFriendStream.ts line 142**
Cast `Event` to `MessageEvent` when accessing `.data`:
```ts
const msgEvent = e as MessageEvent;
const data = JSON.parse(msgEvent.data);
```

**Fix #2 — Landing page hero images are from an external CDN**
The HeroSection.tsx is loading images from `cdn.prod.website-files.com` — these belong to a different company's website. These will break / violate ToS. They need to be replaced with actual Friendly screenshots or proper placeholder images.

**Feature: "Confirm Booking" button after Blitz**
Add a CTA button in the BlitzCallWidget to trigger a follow-up call confirming the cheapest/best result.

**Feature: Supabase auth + user memory**
Add login so conversations persist across devices and Friendly can remember preferences.

---

## The Plan (for presentation)

Given this analysis, the plan is to:

1. Fix the TypeScript build error in useCallFriendStream.ts
2. Present the strategic brainstorm (above) as a structured document in the UI or as a roadmap section

The user asked specifically for a brainstorm and strategic analysis, not necessarily code changes. I should present the full analysis cleanly.

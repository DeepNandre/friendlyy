/**
 * Demo mode — returns realistic mock responses when the backend is unreachable.
 * Triggered automatically when VITE_BLITZ_API_BASE is not set (preview environment).
 */

export const IS_DEMO = !import.meta.env.VITE_BLITZ_API_BASE && !import.meta.env.VITE_API_URL;

const GREETINGS = ['hey', 'hello', 'hi', 'yo', 'sup', 'what', 'how'];
const BLITZ_KEYWORDS = ['plumber', 'electrician', 'cleaner', 'builder', 'roofer', 'locksmith', 'find', 'get quotes', 'call', 'tradesperson', 'handyman', 'carpenter', 'boiler', 'heating'];
const BUILD_KEYWORDS = ['build', 'create', 'make', 'website', 'landing page', 'web app', 'site', 'vibecoder'];
const INBOX_KEYWORDS = ['email', 'inbox', 'gmail', 'mail', 'messages'];

function detectIntent(message: string): 'blitz' | 'build' | 'inbox' | 'chat' {
  const lower = message.toLowerCase();
  if (BLITZ_KEYWORDS.some(k => lower.includes(k))) return 'blitz';
  if (BUILD_KEYWORDS.some(k => lower.includes(k))) return 'build';
  if (INBOX_KEYWORDS.some(k => lower.includes(k))) return 'inbox';
  return 'chat';
}

function chatReply(message: string): string {
  const lower = message.toLowerCase();
  if (GREETINGS.some(g => lower.startsWith(g))) {
    return "Hey! 👋 I'm Friendly — your AI that makes real phone calls on your behalf.\n\nTry asking me to:\n- **Find a plumber in London** → I'll call 3–5 at once and get you quotes\n- **Build me a landing page** → VibeCoder will build it live\n- **Check my email** → I'll summarise your inbox\n\nWhat do you need?";
  }
  if (lower.includes('what can you do') || lower.includes('help')) {
    return "Here's what I can do:\n\n⚡ **Blitz** — Find local tradespeople and call them in parallel to get quotes fast\n\n🖥️ **VibeCoder** — Build web apps and landing pages from a description\n\n📧 **Inbox** — Summarise and manage your Gmail\n\n📞 **Call Friend** — Call your contacts via AI voice\n\nJust tell me what you need!";
  }
  return "Got it! To see Friendly in action with a live backend, make sure `VITE_BLITZ_API_BASE` is pointed at your deployed API.\n\n*Demo mode active — this is a preview without a live backend.*";
}

// Simulated blitz call results
const MOCK_BUSINESSES = [
  { business: 'Pimlico Plumbers', phone: '+44 20 7928 8888', address: '1 Sail St, London SE11 6NQ', latitude: 51.495, longitude: -0.115, status: 'complete' as const, result: 'Available Thursday 2pm. Call-out fee £95 + parts. Quoted £180 total.' },
  { business: 'London Gas & Plumbing', phone: '+44 20 3876 0000', address: '12 Baker St, London W1U 3BZ', latitude: 51.521, longitude: -0.157, status: 'no_answer' as const },
  { business: 'City Plumbing Services', phone: '+44 20 7700 0000', address: '44 Clerkenwell Rd, London EC1M 5RS', latitude: 51.523, longitude: -0.104, status: 'complete' as const, result: 'Can come tomorrow morning. Fixed price £150 including labour.' },
  { business: 'Quick Fix Plumbers', phone: '+44 20 8123 4567', address: '7 Victoria St, London SW1H 0ET', latitude: 51.499, longitude: -0.132, status: 'busy' as const },
];

export interface MockChatResponse {
  message: string;
  agent: string;
  session_id?: string;
  stream_url?: string;
  sources?: Array<{ href: string; title: string; description?: string }>;
  // Blitz mock data
  _mockBlitzBusinesses?: typeof MOCK_BUSINESSES;
}

export async function mockChatResponse(message: string): Promise<MockChatResponse> {
  // Simulate network delay
  await new Promise(r => setTimeout(r, 800 + Math.random() * 600));

  const intent = detectIntent(message);

  if (intent === 'blitz') {
    const service = BLITZ_KEYWORDS.find(k => message.toLowerCase().includes(k)) || 'service';
    return {
      message: `🔍 Searching for ${service}s near you...`,
      agent: 'blitz',
      session_id: `demo-blitz-${Date.now()}`,
      _mockBlitzBusinesses: MOCK_BUSINESSES,
    };
  }

  if (intent === 'build') {
    return {
      message: "✨ Building your site now! VibeCoder is on it...",
      agent: 'build',
      session_id: `demo-build-${Date.now()}`,
    };
  }

  if (intent === 'inbox') {
    return {
      message: "📧 Connecting to your Gmail...",
      agent: 'inbox',
      session_id: `demo-inbox-${Date.now()}`,
    };
  }

  return {
    message: chatReply(message),
    agent: 'chat',
  };
}

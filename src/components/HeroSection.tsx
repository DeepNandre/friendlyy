import { useState } from "react";
import { Phone, FileText, Mail, Database, Calendar, Search, Sparkles } from "lucide-react";

const tabs = [
  {
    label: "Phone calls",
    icon: Phone,
    headline: "Friendly calls businesses for you",
    subline: "Get quotes, check availability, cancel subscriptions — all without picking up the phone.",
    accent: "hsl(var(--primary))",
  },
  {
    label: "Note-taking",
    icon: FileText,
    headline: "Never lose a meeting note again",
    subline: "Friendly listens, summarises and files your meeting notes automatically.",
    accent: "hsl(var(--accent))",
  },
  {
    label: "Follow-ups",
    icon: Mail,
    headline: "Every follow-up, sent on time",
    subline: "Friendly drafts and sends follow-up emails so nothing falls through the cracks.",
    accent: "hsl(var(--primary))",
  },
  {
    label: "Data entry",
    icon: Database,
    headline: "Say goodbye to copy-paste",
    subline: "Friendly fills in forms and enters data on your behalf — accurately, instantly.",
    accent: "hsl(var(--accent))",
  },
  {
    label: "Scheduling",
    icon: Calendar,
    headline: "Your calendar, handled",
    subline: "Friendly finds a time, books it in and sends the invites — all in one message.",
    accent: "hsl(var(--primary))",
  },
  {
    label: "Search",
    icon: Search,
    headline: "Research done in seconds",
    subline: "Ask Friendly to find the best options. It searches, compares and reports back.",
    accent: "hsl(var(--accent))",
  },
  {
    label: "And more…",
    icon: Sparkles,
    headline: "Whatever you need done",
    subline: "If it involves a phone call, email or form — Friendly can handle it.",
    accent: "hsl(var(--primary))",
  },
];

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-background pt-16 pb-0">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-normal text-foreground leading-tight mb-6">
          Agentic power.<br />For all of us.
        </h1>
        <p className="font-sans text-lg text-muted-foreground max-w-xl mx-auto mb-10">
          Friendly handles the annoying stuff for you — phone calls, quotes, bookings, cancellations. Just type what you need like texting a friend.
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-0 border-b border-border mb-0 overflow-x-auto scrollbar-hide">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`px-5 py-3 text-sm font-sans font-medium border-b-2 whitespace-nowrap transition-colors ${
                i === activeTab
                  ? "border-foreground bg-[hsl(var(--accent))] text-foreground border-b-0 rounded-t-sm"
                  : "border-transparent text-foreground hover:text-muted-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Hero Feature Card */}
        {(() => {
          const tab = tabs[activeTab];
          const Icon = tab.icon;
          return (
            <div
              key={activeTab}
              className="w-full rounded-b-2xl border border-border bg-card overflow-hidden animate-slide-up"
              style={{ minHeight: "320px" }}
            >
              <div className="flex flex-col items-center justify-center gap-6 px-8 py-16 h-full">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-accent">
                  <Icon size={28} className="text-foreground" />
                </div>
                <div className="text-center max-w-lg">
                  <h2 className="font-serif text-3xl md:text-4xl font-normal text-foreground mb-3">
                    {tab.headline}
                  </h2>
                  <p className="font-sans text-base text-muted-foreground">
                    {tab.subline}
                  </p>
                </div>
                <a
                  href="/chat"
                  className="mt-2 px-6 py-2.5 rounded-full bg-foreground text-background text-sm font-semibold font-sans hover:opacity-80 transition-opacity"
                >
                  Try it now →
                </a>
              </div>
            </div>
          );
        })()}
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-10">
        <button className="px-6 py-3 rounded-full border-2 border-foreground bg-transparent text-sm font-semibold font-sans hover:bg-foreground hover:text-background transition-colors">
          Watch Demo
        </button>
        <a
          href="/chat"
          className="px-6 py-3 rounded-full bg-foreground text-background text-sm font-semibold font-sans hover:opacity-80 transition-opacity"
        >
          Try Friendly Free
        </a>
      </div>
    </section>
  );
};

export default HeroSection;

import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MessageSquare } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { ChatPanel } from "@/components/ChatPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { STAGE_COPY, type InquiryState } from "@/lib/inquiry";
import { listingById, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "Messages — Leasy" },
      {
        name: "description",
        content:
          "Every sublease conversation in one inbox, with the response clock for each thread so neither side goes quiet.",
      },
      { property: "og:title", content: "Messages — Leasy" },
      {
        property: "og:description",
        content: "Chat with verified student posters and see how long each side has left to reply.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ChatPage,
});

const IDLE: InquiryState = { stage: "idle", deadlineHours: 0 };

function ChatPage() {
  const chats = useAppState((s) => s.chats);
  const threads = useAppState((s) => s.threads);

  const ids = Array.from(new Set([...Object.keys(chats), ...Object.keys(threads)]));
  const rows = ids
    .map((id) => ({
      listing: listingById(id),
      state: threads[id] ?? IDLE,
      messages: chats[id] ?? [],
    }))
    .filter((r) => r.listing);

  const [activeId, setActiveId] = useState<string | null>(rows[0]?.listing?.id ?? null);
  const active = rows.find((r) => r.listing!.id === activeId) ?? rows[0] ?? null;

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="mx-auto max-w-7xl px-6 pb-20">
        <section className="pt-10">
          <h1 className="text-3xl leading-tight sm:text-4xl">Messages</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Each thread carries its own clock. When a window lapses, the house and the chat close.
          </p>
        </section>

        {rows.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed bg-surface px-6 py-16 text-center">
            <p className="text-base font-medium">No conversations yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Inquire on a listing to open a thread with the poster.
            </p>
            <Button asChild className="mt-5 rounded-full">
              <Link to="/browse">Browse homes</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
            <ul className="space-y-2">
              {rows.map(({ listing, state, messages }) => {
                const last = messages[messages.length - 1];
                const isActive = active?.listing!.id === listing!.id;
                return (
                  <li key={listing!.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(listing!.id)}
                      className={cn(
                        "w-full rounded-2xl border bg-card p-3 text-left transition-colors",
                        isActive ? "border-primary/50 bg-surface" : "hover:border-primary/30",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={listing!.photos[0]}
                          alt=""
                          width={120}
                          height={90}
                          className="h-12 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-medium">{listing!.poster.name}</div>
                          <div className="truncate text-xs text-muted-foreground">
                            {listing!.title}
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="rounded-full font-normal">
                          {STAGE_COPY[state.stage].label}
                        </Badge>
                        {state.deadlineHours > 0 && (
                          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {state.deadlineHours}h to respond
                          </span>
                        )}
                      </div>
                      {last && (
                        <p className="mt-2 truncate text-xs text-muted-foreground">
                          {last.from === "me" ? "You: " : ""}
                          {last.text}
                        </p>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            {active && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-surface p-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <MessageSquare className="h-4 w-4 text-muted-foreground" />
                      {active.listing!.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {STAGE_COPY[active.state.stage].detail}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {active.state.deadlineHours > 0 && (
                      <Badge variant="secondary" className="rounded-full font-normal">
                        <Clock className="mr-1 h-3 w-3" />
                        {active.state.deadlineHours}h left
                      </Badge>
                    )}
                    <Button asChild variant="outline" size="sm" className="rounded-full">
                      <Link to="/browse" search={{ open: active.listing!.id }}>
                        Open listing
                      </Link>
                    </Button>
                  </div>
                </div>

                <ChatPanel listing={active.listing!} />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

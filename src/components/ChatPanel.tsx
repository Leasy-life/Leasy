import { useState } from "react";
import { Languages, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { actions, useAppState, type ChatMessage } from "@/lib/store";
import type { Listing } from "@/lib/listings";
import { cn } from "@/lib/utils";

function Bubble({ message, translate }: { message: ChatMessage; translate: boolean }) {
  const mine = message.from === "me";
  const showTranslation = translate && !!message.translated;

  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm",
          mine ? "bg-primary text-primary-foreground" : "border bg-card",
        )}
      >
        {!mine && (
          <div className="mb-0.5 text-xs font-medium text-muted-foreground">
            {message.author}
            {message.from === "landlord" && " · landlord"}
          </div>
        )}
        <p>{showTranslation ? message.translated : message.text}</p>
        {showTranslation && (
          <p className="mt-1 text-xs italic text-muted-foreground">
            Translated from {message.lang} · “{message.text}”
          </p>
        )}
        <div className={cn("mt-1 text-[11px]", mine ? "text-primary-foreground/70" : "text-muted-foreground")}>
          {message.at}
        </div>
      </div>
    </div>
  );
}

const EMPTY_MESSAGES: ChatMessage[] = [];

export function ChatPanel({ listing }: { listing: Listing }) {
  const messages = useAppState((s) => s.chats[listing.id]) ?? EMPTY_MESSAGES;
  const [translate, setTranslate] = useState(true);
  const [draft, setDraft] = useState("");

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    actions.sendMessage(listing.id, text);
    setDraft("");
  };

  return (
    <div className="rounded-2xl border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">Chat with {listing.poster.name}</h3>
          <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
            {listing.poster.verifiedEmail ? (
              <>
                <ShieldCheck className="h-3 w-3 text-primary" />
                Verified @{listing.poster.emailDomain} student
              </>
            ) : (
              <>Verification pending</>
            )}
            {" · "}
            {listing.poster.languages.join(", ")}
          </p>
        </div>
        <label className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
          <Languages className="h-4 w-4" />
          <Switch checked={translate} onCheckedChange={setTranslate} aria-label="Translate messages" />
        </label>
      </div>

      <div className="mt-4 space-y-2.5">
        {messages.length === 0 ? (
          <p className="rounded-xl border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">
            No messages yet. Send an inquiry to open the thread.
          </p>
        ) : (
          messages.map((m) => <Bubble key={m.id} message={m} translate={translate} />)
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Write a message…"
          className="rounded-full"
        />
        <Button size="icon" className="shrink-0 rounded-full" onClick={send} aria-label="Send message">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

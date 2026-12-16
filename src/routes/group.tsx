import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Mail, UserPlus, Users, X } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LISTINGS } from "@/lib/listings";
import { actions, useAppState } from "@/lib/store";

export const Route = createFileRoute("/group")({
  head: () => ({
    meta: [
      { title: "Search as a group — Leasy" },
      {
        name: "description",
        content:
          "Invite your roommates, share one shortlist, and inquire on leases as a single group so posters get one clear answer.",
      },
      { property: "og:title", content: "Search as a group — Leasy" },
      {
        property: "og:description",
        content: "One shortlist, one inquiry, one thread for your whole roommate group.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GroupPage,
});

function GroupPage() {
  const group = useAppState((s) => s.group);
  const shortlist = useAppState((s) => s.shortlist);
  const [email, setEmail] = useState("");

  const joined = group.members.filter((m) => m.status === "joined").length;

  const invite = () => {
    const value = email.trim();
    if (!value.includes("@")) return;
    actions.inviteMember(value);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="mx-auto max-w-5xl px-6 pb-20">
        <section className="pt-10">
          <h1 className="text-3xl leading-tight sm:text-4xl">Search as one group.</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            No more forwarding links between five chats. Your group shares one shortlist and sends
            one inquiry per house.
          </p>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-3xl border bg-card p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <Input
                  value={group.name}
                  onChange={(e) => actions.renameGroup(e.target.value)}
                  aria-label="Group name"
                  className="h-9 max-w-56 rounded-xl text-base font-medium"
                />
              </div>
              <Badge variant="secondary" className="rounded-full font-normal">
                {joined} of {group.members.length} joined
              </Badge>
            </div>

            <ul className="mt-5 space-y-2">
              {group.members.map((m) => (
                <li key={m.id} className="flex items-center gap-3 rounded-2xl border p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-medium">
                    {m.name.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{m.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{m.email}</div>
                  </div>
                  {m.status === "joined" ? (
                    <Badge className="rounded-full bg-primary/10 font-normal text-primary hover:bg-primary/10">
                      <Check className="mr-1 h-3 w-3" /> Joined
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="rounded-full font-normal">
                      Invite sent
                    </Badge>
                  )}
                  {m.name !== "You" && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full"
                      aria-label={`Remove ${m.name}`}
                      onClick={() => actions.removeMember(m.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex gap-2">
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && invite()}
                placeholder="roommate@berkeley.edu"
                className="rounded-full"
              />
              <Button className="shrink-0 rounded-full" onClick={invite}>
                <UserPlus className="h-4 w-4" />
                Invite
              </Button>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Mail className="h-3 w-3" />
              Only .edu addresses can join — that is how posters know you are real students.
            </p>
          </div>

          <div className="rounded-3xl border bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              How group search works
            </h2>
            <ol className="mt-4 space-y-4 text-sm">
              {[
                "Everyone sees the same shortlist and status board.",
                "One inquiry goes out per house, signed by the whole group.",
                "Any member can book the tour slot; the confirmation reaches all of you.",
                "Filters use your group size, so undersized rooms never show up.",
              ].map((line, i) => (
                <li key={line} className="flex gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground">{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg">Shared shortlist</h2>
            <Link to="/browse" className="text-sm text-muted-foreground hover:text-foreground">
              Add more →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LISTINGS.filter((l) => shortlist.includes(l.id)).map((l) => (
              <div key={l.id} className="overflow-hidden rounded-2xl border bg-card">
                <img
                  src={l.photos[0]}
                  alt=""
                  width={640}
                  height={480}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-3">
                  <div className="truncate text-sm font-medium">{l.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {l.approxArea} · fits {l.capacity}
                  </div>
                </div>
              </div>
            ))}
            {shortlist.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Nothing saved yet — tap the heart on any listing.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

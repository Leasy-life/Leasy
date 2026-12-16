import { User } from "lucide-react";
import { Link } from "@tanstack/react-router";
import leasyWordmark from "@/assets/leasy-wordmark.png";

const NAV = [
  { to: "/browse", label: "Browse" },
  { to: "/inquiries", label: "My inquiries" },
  { to: "/chat", label: "Messages" },
  { to: "/group", label: "My group" },
  { to: "/post", label: "Post a room" },
] as const;

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={leasyWordmark} alt="Leasy" className="h-8 w-auto" />
        </Link>
        <nav className="flex min-w-0 gap-5 overflow-x-auto text-sm text-muted-foreground">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap transition-colors hover:text-foreground"
              activeProps={{ className: "font-medium text-foreground" }}
              activeOptions={{ exact: item.to === "/browse" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/group"
          aria-label="Your profile"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:text-foreground sm:flex"
        >
          <User className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}

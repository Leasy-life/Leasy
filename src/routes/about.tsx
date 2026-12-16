import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Leasy" },
      {
        name: "description",
        content:
          "Leasy helps students find safe off-campus housing quickly, with verified people, clear timelines, and less risk.",
      },
    ],
  }),
  component: About,
});

const VALUES = [
  {
    title: "Less risk",
    body: "Students and landlords both get more information up front, so everyone can make a better decision and avoid scams.",
  },
  {
    title: "Saves time",
    body: "Clear response windows and simple tour scheduling mean you spend less time chasing replies and more time on school.",
  },
  {
    title: "Saves money",
    body: "Fewer dead-end searches, fewer bad leases, and fewer surprises that come from missing information.",
  },
  {
    title: "One place",
    body: "Search, vetting, and messaging all happen in one app, instead of across group chats and social media.",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-3xl px-5 py-20 focus:outline-none"
      >
        <p className="text-sm font-medium text-primary">About Leasy</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">
          Off-campus housing without the guesswork.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Leasy is a marketplace that connects students looking for off-campus
          housing with the people renting out rooms and houses near campus. We
          started Leasy because finding a place as a student means scrolling
          through cluttered group chats, waiting on replies that never come, and
          hoping the listing is real.
        </p>
        <p className="mt-4 text-lg text-muted-foreground">
          We're building Leasy around three ideas: keep it simple, keep it
          transparent, and hold everyone accountable. Posters will be verified,
          every step will have a clear timeline, and you'll be able to see where
          your application stands.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {VALUES.map(({ title, body }) => (
            <article
              key={title}
              className="rounded-3xl border border-border bg-card p-6 shadow-soft"
            >
              <h2 className="text-xl">{title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/" hash="waitlist">
              Join the waitlist to preview the app
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/contact">Contact us</Link>
          </Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

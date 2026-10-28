import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/giveaway")({
  head: () => ({
    meta: [
      { title: "TCG Drop #1 — ADHDAKOTA OS Labz Giveaway" },
      { name: "description", content: "Free entry. Win trading cards from Dakota's collection plus a free automation build." },
      { property: "og:title", content: "TCG Drop #1 — free giveaway" },
      { property: "og:description", content: "Win trading cards and a free automation module. No purchase necessary." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Giveaway,
});

const prizes = [
  ["Grand prize", "Near-mint Magic: Reality Fracture card + one free workflow module build"],
  ["2nd", "Pikachu card from the collection"],
  ["3rd–5th", "Mystery mix: Marvel Topps, Superman and Yu-Gi-Oh! cards"],
];

function Giveaway() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "dupe" | "err">("idle");
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="font-display text-sm font-extrabold tracking-[0.2em] text-primary">
            ADHDAKOTA OS LABZ
          </Link>
          <Link to="/" className="label-mono text-muted-foreground hover:text-foreground">← Back to the lab</Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-2">
        <section>
          <p className="label-mono text-signal">Live · TCG Drop #1</p>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight">
            Pull a card. <span className="text-primary">Win a build.</span>
          </h1>
          <p className="mt-6 text-muted-foreground">
            Near-mint Magic, Pikachu, Marvel Topps, Superman and Yu-Gi-Oh! cards from my own collection, plus a free automation module for the grand prize winner.
            Free to enter, one entry per email, winners drawn at random.
          </p>
          <ul className="mt-10 space-y-4">
            {prizes.map(([place, prize]) => (
              <li key={place} className="flex gap-4 border-l-2 border-primary pl-4">
                <span className="label-mono w-20 shrink-0 pt-1 text-primary">{place}</span>
                <span>{prize}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-xs text-muted-foreground">
            No purchase necessary. Must be 18+. Winners contacted by email. Void where prohibited.
          </p>
        </section>

        <section className="rounded-sm border bg-card p-8 glow-ember">
          {state === "done" ? (
            <div>
              <p className="label-mono text-signal">Entry locked in</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold">You're in the draw.</h2>
              <p className="mt-4 text-muted-foreground">Winners get an email. Meanwhile, see what a build looks like.</p>
              <Link to="/" hash="pricing" className="mt-6 inline-block rounded-sm bg-primary px-5 py-3 font-mono text-sm font-semibold text-primary-foreground">
                See the tiers →
              </Link>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={async (e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                setState("busy");
                const { error } = await supabase.from("giveaway_entries").insert({
                  name: String(f.get("name")).trim(),
                  email: String(f.get("email")).trim().toLowerCase(),
                  automate_idea: String(f.get("idea") || "").trim() || null,
                });
                if (!error) setState("done");
                else setState(error.code === "23505" ? "dupe" : "err");
              }}
            >
              <h2 className="font-display text-2xl font-extrabold">Enter the drop</h2>
              <input required name="name" maxLength={120} placeholder="Name" className="w-full rounded-sm border bg-background px-4 py-3 outline-none focus:border-primary" />
              <input required name="email" type="email" maxLength={255} placeholder="Email" className="w-full rounded-sm border bg-background px-4 py-3 outline-none focus:border-primary" />
              <label className="block">
                <span className="label-mono text-muted-foreground">Optional · What would you automate first?</span>
                <textarea name="idea" maxLength={1000} rows={3} className="mt-2 w-full rounded-sm border bg-background px-4 py-3 outline-none focus:border-primary" />
              </label>
              <button disabled={state === "busy"} className="w-full rounded-sm bg-primary px-6 py-3 font-mono text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                {state === "busy" ? "Entering…" : "Enter free →"}
              </button>
              {state === "dupe" && <p className="text-sm text-signal">That email is already entered — good luck!</p>}
              {state === "err" && <p className="text-sm text-destructive">Something went wrong. Try again.</p>}
            </form>
          )}
        </section>
      </main>
    </div>
  );
}

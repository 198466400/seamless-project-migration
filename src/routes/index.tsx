import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ADHDAKOTA OS Labz — Operating systems for the self" },
      {
        name: "description",
        content:
          "Custom workflow modules, AI agent personalities and identity engines. Fixed scope, fixed price, written spec first.",
      },
      { property: "og:title", content: "ADHDAKOTA OS Labz — Operating systems for the self" },
      {
        property: "og:description",
        content: "Fixed-price custom systems for neurodivergent minds, founders and creators.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tiers = [
  {
    tier: "Tier 1",
    name: "Starter OS",
    price: "$149",
    note: "Fixed · one build",
    rows: [
      ["Includes", "2 workflow modules, 1 agent personality"],
      ["Surface", "CLI or single-page dashboard"],
      ["Delivery", "Source in your repo + setup doc"],
      ["Turnaround", "7 days from approved scope"],
      ["Support", "14 days of fixes"],
    ],
    cta: "Get Starter OS",
  },
  {
    tier: "Tier 2 · Most requested",
    name: "Life OS",
    price: "$449",
    note: "Fixed · one build",
    featured: true,
    rows: [
      ["Includes", "5 workflow modules, 2 agent personalities, identity engine"],
      ["Surface", "Dashboard with logging and start/stop control"],
      ["Delivery", "Source in your repo + setup doc + walkthrough call"],
      ["Turnaround", "14 days from approved scope"],
      ["Support", "30 days of fixes"],
    ],
    cta: "Get Life OS",
  },
  {
    tier: "Tier 3",
    name: "Professional OS",
    price: "From $1,200",
    note: "Quoted after scope call",
    rows: [
      ["Includes", "10+ modules, 4 agent personalities, identity engine, integrations"],
      ["Surface", "Dashboard, API, deployment to your server"],
      ["Delivery", "Source, runbook, handover session"],
      ["Turnaround", "3–5 weeks, staged milestones"],
      ["Support", "60 days of fixes, retainer optional"],
    ],
    cta: "Book a scope call",
  },
];

const work = [
  ["A.M.O.S.", "Shipped", "Tri-daemon prompt watchdog. Three scoring heads evaluate every action; any head can halt, none can authorize alone."],
  ["NOMX", "Shipped", "Local command center. Python + SQLite engine that scores project readiness before release, fully on-device."],
  ["nuke_scanner", "Shipped", "Secret scanner for Android. Finds credentials left in project folders and quarantines them before they reach a repo."],
  ["Digital Aether", "Shipped", "Single-file hub cataloguing twelve web apps, live status and a link audit."],
  ["Pinky Hub", "Prototype", "Local AI hub over llama.cpp with hot model swapping and multi-model fusion. Runs offline."],
  ["Cold Fusion AI", "Prototype", "Chat OS built on its own stack — the engine is the product."],
  ["FMOne", "Prototype", "One-shot installer that reads a capability baseline and generates missing service stubs."],
  ["IRONCLAD", "Prototype", "OBD-II and J1939 diagnostics bridge streaming live truck data to the browser."],
];

const steps = [
  ["Intake", "You describe the problem in writing or on a 20-minute call. No charge, no obligation."],
  ["Scope document", "A written spec: every module named, inputs and outputs, delivery format, fixed price. Approve it or walk."],
  ["Build", "Work runs against the spec. Commits land in your own repo as they happen."],
  ["Handover", "Setup doc, walkthrough, and the fix window opens. Anything in spec that fails gets fixed free."],
];

const faq = [
  ["What do I own at the end?", "All source, in a repository you control, licensed so you can modify and run it without me. No per-seat fees, no phone-home."],
  ["What if it doesn't work?", "Anything in the approved scope that doesn't work gets fixed inside the support window at no charge. If a build can't meet its own spec, the balance is refunded."],
  ["Refunds?", "Full refund of the deposit any time before build work starts. After that, refunds cover the unbuilt portion of the scope."],
  ["What happens to my data?", "Only what you send to get the work done. Encrypted, never sold or shared, deleted on request within 30 days."],
  ["Who's behind it?", "Dakota Moses, working as ADHDAKOTA. Self-taught systems engineer across software, hardware and automation."],
];

function Index() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="font-display text-sm font-extrabold tracking-[0.2em] text-primary">
            ADHDAKOTA OS LABZ
          </a>
          <nav className="hidden gap-8 md:flex label-mono text-muted-foreground">
            <a href="#work" className="hover:text-foreground">Builds</a>
            <a href="#pricing" className="hover:text-foreground">Distribution</a>
            <a href="#process" className="hover:text-foreground">Process</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
            <Link to="/giveaway" className="text-signal">Giveaway</Link>
            <a href="#intake" className="text-primary">Contact</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-24 md:pt-32">
        <p className="label-mono text-signal">ADHDAKOTA // Independent systems engineering</p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.05] text-foreground md:text-7xl">
          Operating systems <span className="text-primary">for the self</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
          Identity engines, workflow modules, and agent personalities — built for neurodivergent
          minds, founders, and creators who need a system that runs the way they do.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#pricing" className="rounded-sm bg-primary px-6 py-3 font-mono text-sm font-semibold text-primary-foreground glow-ember hover:bg-primary/90">
            See pricing →
          </a>
          <a href="#work" className="rounded-sm border px-6 py-3 font-mono text-sm hover:border-primary">
            What's shipped
          </a>
        </div>
        <p className="mt-10 label-mono text-muted-foreground">
          Written spec first · Source delivered to your repo · 14-day fix window
        </p>
      </section>

      <section id="work" className="border-t">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="label-mono text-signal">Prior work</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold">Systems already built</h2>
          <p className="mt-3 text-muted-foreground">Shipped means running. Prototype means the core works and the edges don't.</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border bg-border md:grid-cols-2">
            {work.map(([name, status, desc]) => (
              <div key={name} className="bg-card p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-lg font-semibold">{name}</h3>
                  <span className={`label-mono ${status === "Shipped" ? "text-signal" : "text-primary"}`}>● {status}</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-t">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="label-mono text-signal">Distribution</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold">Three tiers. One spec each.</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Half up front, half on delivery. Nothing is billed until you approve a written scope — the
            price you see is the price you pay.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {tiers.map((t) => (
              <div key={t.name} className={`flex flex-col rounded-sm border bg-card p-7 ${t.featured ? "border-primary glow-ember" : ""}`}>
                <p className={`label-mono ${t.featured ? "text-primary" : "text-muted-foreground"}`}>{t.tier}</p>
                <h3 className="mt-3 font-display text-2xl font-extrabold">{t.name}</h3>
                <p className="mt-4 font-mono text-4xl font-semibold text-foreground">{t.price}</p>
                <p className="label-mono mt-1 text-muted-foreground">{t.note}</p>
                <dl className="mt-6 flex-1 space-y-3 text-sm">
                  {t.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt className="label-mono text-muted-foreground">{k}</dt>
                      <dd className="mt-0.5">{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#intake" className={`mt-8 rounded-sm px-5 py-3 text-center font-mono text-sm font-semibold ${t.featured ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border hover:border-primary"}`}>
                  {t.cta}
                </a>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Something else? Hardware interfacing, OBD-II, embedded work —{" "}
            <a href="#intake" className="text-primary underline-offset-4 hover:underline">describe it</a> and get a fixed quote or a straight no.
          </p>
        </div>
      </section>

      <section id="process" className="border-t">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="label-mono text-signal">How a build runs</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold">Four steps, in this order</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map(([title, desc], i) => (
              <li key={title} className="border-t-2 border-primary pt-5">
                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                <h3 className="mt-2 font-mono text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="border-t">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <p className="label-mono text-signal">Answers</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold">Before you send money</h2>
          <div className="mt-10 divide-y border-y">
            {faq.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="cursor-pointer list-none font-mono font-semibold group-open:text-primary">
                  {q}
                </summary>
                <p className="mt-3 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="intake" className="border-t">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <p className="label-mono text-signal">Intake</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold">Describe the problem</h2>
          <p className="mt-3 text-muted-foreground">What you write becomes the first draft of the scope document. Specifics beat pitches.</p>
          {sent ? (
            <p className="mt-10 rounded-sm border border-primary bg-card p-6 font-mono">Received. Replies within one business day.</p>
          ) : (
            <form
              className="mt-10 space-y-5"
              onSubmit={async (e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                setBusy(true);
                setErr("");
                const { error } = await supabase.from("intake_requests").insert({
                  name: String(f.get("name")).trim(),
                  email: String(f.get("email")).trim(),
                  tier: String(f.get("tier")),
                  message: String(f.get("message")).trim(),
                });
                setBusy(false);
                if (error) setErr("Couldn't send — try again in a moment.");
                else setSent(true);
              }}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <input required name="name" maxLength={120} placeholder="Name" className="rounded-sm border bg-card px-4 py-3 outline-none focus:border-primary" />
                <input required name="email" maxLength={255} type="email" placeholder="Email" className="rounded-sm border bg-card px-4 py-3 outline-none focus:border-primary" />
              </div>
              <select name="tier" className="w-full rounded-sm border bg-card px-4 py-3 outline-none focus:border-primary">
                <option>Not sure yet — recommend something</option>
                <option>Starter OS — $149</option>
                <option>Life OS — $449</option>
                <option>Professional OS — from $1,200</option>
                <option>Custom / hardware</option>
              </select>
              <textarea required name="message" maxLength={5000} rows={6} placeholder="What's the problem, and what would 'working' look like?" className="w-full rounded-sm border bg-card px-4 py-3 outline-none focus:border-primary" />
              <button className="rounded-sm bg-primary px-6 py-3 font-mono text-sm font-semibold text-primary-foreground glow-ember hover:bg-primary/90">
                {busy ? "Sending…" : "Send intake →"}
              </button>
              {err && <p className="text-sm text-destructive">{err}</p>}
            </form>
          )}
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 label-mono text-muted-foreground">
          <span>© 2026 ADHDAKOTA OS Labz</span>
          <span>Dakota Moses · codedkota.com</span>
        </div>
      </footer>
    </div>
  );
}

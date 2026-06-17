import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Armchair,
  Users,
  Clock,
  TrendingUp,
  Star,
  CheckCircle,
  X,
  ChevronRight,
  BarChart3,
  Heart,
  Zap,
  Eye,
  MessageSquare,
  ArrowRight,
  Rocket,
  Coffee,
  UtensilsCrossed,
  Building2,
  Sunset,
  Hotel,
} from "lucide-react";

/* ── Google Form link used by every survey button ── */
const SURVEY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdpXHKAiMMWTUv6FYE4py6EH0tY5T43bXc4f1oxeIIU5E01_w/viewform?usp=publish-editor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TableSelect — Table Pre-Selection for Restaurants" },
      {
        name: "description",
        content:
          "Let your guests choose their exact table before arriving. A concept validation for restaurant owners.",
      },
    ],
  }),
  component: HomePage,
});

type TableStatus = "available" | "reserved" | "premium";
type TableDef = {
  id: string;
  number: number;
  capacity: number;
  location: string;
  status: TableStatus;
  x: number;
  y: number;
  shape?: "round" | "square";
};

const TABLES: TableDef[] = [
  { id: "t1", number: 1, capacity: 2, location: "Window Side", status: "premium", x: 8, y: 18 },
  { id: "t2", number: 2, capacity: 2, location: "Window Side", status: "premium", x: 28, y: 18 },
  { id: "t3", number: 3, capacity: 4, location: "Window Side", status: "reserved", x: 50, y: 18 },
  { id: "t4", number: 4, capacity: 2, location: "Window Side", status: "premium", x: 72, y: 18 },
  { id: "t5", number: 5, capacity: 2, location: "Window Side", status: "available", x: 92, y: 18 },
  { id: "t6", number: 6, capacity: 4, location: "Main Hall", status: "available", x: 18, y: 48, shape: "round" },
  { id: "t7", number: 7, capacity: 6, location: "Main Hall", status: "reserved", x: 42, y: 48, shape: "round" },
  { id: "t8", number: 8, capacity: 4, location: "Main Hall", status: "available", x: 66, y: 48, shape: "round" },
  { id: "t9", number: 9, capacity: 2, location: "Main Hall", status: "available", x: 88, y: 48, shape: "round" },
  { id: "t10", number: 10, capacity: 2, location: "Lounge", status: "available", x: 12, y: 76 },
  { id: "t11", number: 11, capacity: 4, location: "Lounge", status: "reserved", x: 34, y: 76 },
  { id: "t12", number: 12, capacity: 4, location: "Lounge", status: "available", x: 58, y: 76 },
  { id: "t13", number: 13, capacity: 8, location: "Private Booth", status: "premium", x: 84, y: 76 },
];

function HomePage() {
  const [selected, setSelected] = useState<TableDef | null>(null);
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav navOpen={navOpen} setNavOpen={setNavOpen} />
      <Hero />
      <WhoIsItFor />
      <Problem />
      <Demo tables={TABLES} onSelect={setSelected} />
      <HowItWorks />
      <Benefits />
      <Quotes />
      <SurveyCTA />
      <Footer />

      {selected && <TableModal table={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

/* ─────────────────── NAV ─────────────────── */
function Nav({
  navOpen,
  setNavOpen,
}: {
  navOpen: boolean;
  setNavOpen: (v: boolean) => void;
}) {
  const links = [
    { label: "Problem", href: "#problem" },
    { label: "Demo", href: "#demo" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Benefits", href: "#benefits" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 backdrop-blur-xl bg-background/80">
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <a href="#" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-gold/40 bg-surface text-gold">
            <Armchair className="h-5 w-5" />
          </span>
          <span className="font-display text-xl tracking-wide">
            Table<span className="text-gold">Select</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SURVEY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md bg-gradient-to-r from-gold to-gold-soft px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.02] md:inline-block"
          >
            Take the Survey
          </a>
          <button
            onClick={() => setNavOpen(!navOpen)}
            className="grid h-10 w-10 place-items-center rounded-md border border-border md:hidden"
            aria-label="Toggle menu"
          >
            {navOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2" />
                <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" />
                <line x1="3" y1="18" x2="21" y2="18" strokeWidth="2" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {navOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setNavOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-muted-foreground hover:bg-surface hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <a
              href={SURVEY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setNavOpen(false)}
              className="mt-2 rounded-md bg-gradient-to-r from-gold to-gold-soft px-4 py-3 text-center text-sm font-medium text-primary-foreground"
            >
              Take the Survey
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ─────────────────── HERO ─────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 lg:py-36">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="container-x relative text-center">
        {/* CHANGE 5 — Research status badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/8 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold shadow-[0_0_18px_-4px_oklch(0.78_0.16_75_/_0.35)]">
          <Rocket className="h-3 w-3" />
          Concept Validation Prototype
        </span>

        {/* CHANGE 1 — Headline */}
        <h1 className="mx-auto mt-8 max-w-4xl font-display text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
          Let Customers Choose Their{" "}
          <span className="gold-text">Exact Table</span>{" "}
          Before They Arrive
        </h1>

        {/* CHANGE 1 — Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          We're researching whether table pre-selection can improve reservations,
          reduce booking friction, and increase guest satisfaction for restaurants.
        </p>

        {/* CHANGE 1 — CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#demo"
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-gold to-gold-soft px-8 py-4 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.02]"
          >
            <Eye className="h-4 w-4" /> View Interactive Demo
          </a>
          <a
            href="#survey"
            className="inline-flex items-center gap-2 rounded-md border border-gold/40 px-8 py-4 text-sm font-medium text-gold transition-colors hover:bg-gold/10"
          >
            Take Restaurant Survey <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Social proof mini bar */}
        <div className="mx-auto mt-12 flex max-w-lg flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="h-3.5 w-3.5 text-emerald-400" /> No product to buy yet
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="h-3.5 w-3.5 text-emerald-400" /> Survey takes 3 minutes
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="h-3.5 w-3.5 text-emerald-400" /> Results shared with all participants
          </span>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── WHO IS IT FOR (CHANGE 2) ─────────────────── */
function WhoIsItFor() {
  const venues = [
    { icon: UtensilsCrossed, label: "Restaurants" },
    { icon: Coffee,          label: "Cafés" },
    { icon: Star,            label: "Fine Dining" },
    { icon: Users,           label: "Family Restaurants" },
    { icon: Sunset,          label: "Rooftop Dining" },
    { icon: Hotel,           label: "Hotel Restaurants" },
  ];

  return (
    <section className="border-y border-border bg-surface/30 py-16 md:py-20">
      <div className="container-x">
        <SectionHeader
          eyebrow="Audience"
          title="Who Is This For?"
          subtitle="We're exploring whether this concept could benefit different types of dining businesses."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {venues.map((v) => (
            <div
              key={v.label}
              className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-background p-6 text-center transition-colors hover:border-gold/40 hover:bg-surface"
            >
              <span className="grid h-12 w-12 place-items-center rounded-lg border border-gold/30 bg-gold/5 text-gold transition-colors group-hover:bg-gold/10">
                <v.icon className="h-6 w-6" />
              </span>
              <span className="text-sm font-medium">{v.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── PROBLEM ─────────────────── */
function Problem() {
  const pains = [
    {
      icon: MessageSquare,
      title: "\"Can we have a quiet table?\"",
      desc: "Guests request specific spots over the phone, staff scrambles at service time, and someone ends up disappointed anyway.",
    },
    {
      icon: Users,
      title: "\"We're celebrating — somewhere special?\"",
      desc: "Special occasions need the right atmosphere. Without pre-selection, you're making a guess on behalf of guests who had expectations.",
    },
    {
      icon: TrendingUp,
      title: "Walk-aways before they sit down",
      desc: "Guests who feel indifferent about where they're seated are less invested before the meal even starts — and that affects spend and review scores.",
    },
  ];

  return (
    <section id="problem" className="border-y border-border bg-surface/30 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="The Problem"
          title="Table assignment is the one part of reservations nobody has fixed"
        />
        <p className="mx-auto mt-6 max-w-2xl text-center text-muted-foreground">
          Online booking solved date and time. It never solved <em>where</em>.
          Guests still call ahead, add notes staff may not read, or just hope
          for the best. The result: avoidable friction on both sides of the pass.
        </p>

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
          {pains.map((p) => (
            <div key={p.title} className="group bg-background p-8 transition-colors hover:bg-surface">
              <span className="grid h-12 w-12 place-items-center rounded-lg border border-gold/30 bg-gold/5 text-gold transition-colors group-hover:bg-gold/10">
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── DEMO ─────────────────── */
function Demo({ tables, onSelect }: { tables: TableDef[]; onSelect: (t: TableDef) => void }) {
  return (
    <section id="demo" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Live Demo"
          title="This is what your guests would see"
          subtitle="An interactive floor plan at booking time. Tap any available table to see how the selection experience works."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm">
          <Legend color="bg-emerald-500" label="Available" />
          <Legend color="bg-rose-500/80" label="Already booked" />
          <Legend color="bg-gradient-to-r from-gold to-gold-soft" label="Premium / Upsell" />
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface/60 shadow-[var(--shadow-card)]">
          <div className="relative flex h-8 items-center justify-center border-b border-gold/30 bg-gradient-to-b from-gold/10 to-transparent text-[10px] uppercase tracking-[0.3em] text-gold/80">
            ▲ Window View ▲
          </div>

          <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,oklch(0.32_0.04_265),oklch(0.21_0.04_265))]" />
            {tables.map((t) => (
              <TableDot key={t.id} table={t} onClick={() => onSelect(t)} />
            ))}
          </div>

          <div className="relative flex h-10 items-center justify-center border-t border-border bg-background/60 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            ▼ Entrance ▼
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          This is a prototype. In a real integration, your floor plan and real-time availability would be used.
        </p>
      </div>
    </section>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded ${color}`} />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}

function TableDot({ table, onClick }: { table: TableDef; onClick: () => void }) {
  const isReserved = table.status === "reserved";
  const base =
    "absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center font-medium text-xs transition-all duration-200 select-none";
  const colors =
    table.status === "available"
      ? "bg-emerald-500/90 text-white hover:bg-emerald-400 hover:scale-110"
      : table.status === "reserved"
        ? "bg-rose-500/80 text-white cursor-not-allowed opacity-70"
        : "bg-gradient-to-br from-gold to-gold-soft text-primary-foreground hover:scale-110 shadow-[var(--shadow-gold)]";

  const size =
    table.capacity >= 6
      ? "h-12 w-12 sm:h-14 sm:w-14"
      : table.capacity >= 4
        ? "h-10 w-10 sm:h-12 sm:w-12"
        : "h-8 w-8 sm:h-10 sm:w-10";

  const shape = table.shape === "round" ? "rounded-full" : "rounded-md";

  return (
    <button
      type="button"
      disabled={isReserved}
      onClick={onClick}
      style={{ left: `${table.x}%`, top: `${table.y}%` }}
      className={`${base} ${colors} ${size} ${shape}`}
      aria-label={`Table ${table.number} — ${table.status}`}
    >
      {table.number}
    </button>
  );
}

/* ─────────────────── HOW IT WORKS ─────────────────── */
function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "You upload your floor plan",
      desc: "Map out your tables once — zones, capacities, and any upsell designations like window seats or private booths.",
    },
    {
      n: "02",
      title: "Guests pick their table at booking",
      desc: "When a guest reserves online, they see your live floor plan and choose exactly where they want to sit. Booked tables disappear in real time.",
    },
    {
      n: "03",
      title: "Confirmation goes to both sides",
      desc: "The guest gets a confirmation with their specific table. Your reservation system reflects the assignment automatically — no double-handling.",
    },
    {
      n: "04",
      title: "They arrive knowing where to go",
      desc: "No 'do you have a preference?' at the door. The guest walks in already settled. Your team focuses on the welcome, not the negotiation.",
    },
  ];

  return (
    <section id="how-it-works" className="border-y border-border bg-surface/20 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader eyebrow="How It Works" title="From floor plan to confirmed seat in four steps" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.n} className="relative flex flex-col rounded-xl border border-border bg-background p-7">
              {i < steps.length - 1 && (
                <div className="absolute -right-3 top-10 z-10 hidden h-px w-6 bg-gradient-to-r from-gold/40 to-transparent lg:block" />
              )}
              <span className="font-display text-4xl text-gold/30 leading-none">{s.n}</span>
              <h3 className="mt-4 font-display text-xl leading-tight">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── BENEFITS ─────────────────── */
function Benefits() {
  const restaurantBenefits = [
    { icon: TrendingUp, title: "Upsell premium seats passively", desc: "Charge more for window tables, booths, or patio spots without a single conversation. Let the floor plan do the selling." },
    { icon: BarChart3, title: "Improve table utilisation", desc: "Guests who've already chosen their table are less likely to cancel last-minute — they have skin in the game." },
    { icon: Zap, title: "Reduce front-of-house friction", desc: "Seating assignments are done before service starts. Your team handles hospitality, not logistics." },
    { icon: Star, title: "Differentiate your reservation flow", desc: "Guests remember the experience of choosing their table. It sets a premium tone before they've eaten a thing." },
  ];

  const guestBenefits = [
    { icon: Heart, title: "Certainty on special occasions", desc: "Anniversaries, proposals, business dinners — guests want the right spot. Pre-selection removes the anxiety." },
    { icon: Eye, title: "Transparency they trust", desc: "Seeing the floor plan builds confidence that the reservation is real and the seat is theirs." },
    { icon: Users, title: "Right fit for the group", desc: "A party of six needs the right table, not just any table. They can verify capacity and zone themselves." },
    { icon: Clock, title: "No surprises at arrival", desc: "Guests walk in knowing exactly where they're sitting. The experience starts positively, before the first course." },
  ];

  return (
    <section id="benefits" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeader eyebrow="The Case For It" title="Who benefits, and how" />

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md border border-gold/40 bg-gold/5 text-gold">
                <Armchair className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl">For restaurants</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {restaurantBenefits.map((b) => (
                <BenefitCard key={b.title} {...b} />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md border border-gold/40 bg-gold/5 text-gold">
                <Users className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl">For guests</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {guestBenefits.map((b) => (
                <BenefitCard key={b.title} {...b} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-gold/30 hover:bg-surface-elevated">
      <span className="grid h-10 w-10 place-items-center rounded-lg border border-gold/30 bg-gold/5 text-gold transition-colors group-hover:bg-gold/10">
        <Icon className="h-5 w-5" />
      </span>
      <h4 className="mt-4 font-display text-lg">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}

/* ─────────────────── QUOTES ─────────────────── */
function Quotes() {
  const quotes = [
    {
      quote: "At least once a week someone calls specifically to ask about table location. We've never been able to give them a real answer online — we just say 'we'll do our best.'",
      name: "Marcus T.",
      role: "Owner, 60-seat bistro · Chicago",
    },
    {
      quote: "My biggest seating headache is the big-group bookings. They always want something specific and I'm always trying to piece it together the day before.",
      name: "Yuki N.",
      role: "GM, Modern Japanese · London",
    },
    {
      quote: "Window tables are my most valuable real estate. Right now I give them away for free. If I could charge a small premium for them at booking, that's pure margin.",
      name: "Elena R.",
      role: "Owner, Fine dining · New York",
    },
  ];

  return (
    <section className="border-y border-border bg-surface/30 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="From Restaurant Operators"
          title="The problem in their own words"
          subtitle="Early conversations with restaurant owners and GMs exploring whether this concept resonates."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {quotes.map((r) => (
            <figure
              key={r.name}
              className="flex h-full flex-col rounded-xl border border-border bg-background p-7"
            >
              <div className="font-display text-3xl leading-none text-gold/40">"</div>
              <blockquote className="mt-3 flex-1 text-base leading-relaxed text-foreground/80">
                {r.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="text-sm font-medium">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── SURVEY CTA (CHANGES 3 & 4) ─────────────────── */
function SurveyCTA() {
  return (
    <section id="survey" className="py-20 md:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-surface to-surface-elevated p-10 md:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-gold-soft/10 blur-3xl" />
          <div className="relative grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-gold">3-Minute Survey</span>
              {/* CHANGE 4 — Heading */}
              <h2 className="mt-4 font-display text-4xl md:text-5xl">
                Help Validate This{" "}
                <span className="gold-text">Reservation Concept</span>
              </h2>
              {/* CHANGE 4 — Description */}
              <p className="mt-5 max-w-lg text-muted-foreground">
                We're speaking with restaurant owners to understand whether table
                pre-selection would improve the reservation experience. Your feedback
                will directly shape future development.
              </p>
              <ul className="mt-6 space-y-2">
                {[
                  "Takes about 3 minutes",
                  "No sales pitch — just honest questions",
                  "Results shared with all participants",
                ].map((l) => (
                  <li key={l} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              {/* CHANGE 3 + 4 — Google Form link, new label */}
              <a
                href={SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-gold to-gold-soft px-8 py-4 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.02]"
              >
                Open 3-Minute Survey <ChevronRight className="h-4 w-4" />
              </a>
              {/* CHANGE 4 — Secondary text */}
              <p className="text-xs text-muted-foreground md:text-right">
                No sales pitch. Just research.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── TABLE MODAL ─────────────────── */
function TableModal({ table, onClose }: { table: TableDef; onClose: () => void }) {
  const isReserved = table.status === "reserved";
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-gold/30 bg-surface shadow-[var(--shadow-card)]"
      >
        <div className="flex items-start justify-between border-b border-border p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">Table Details</p>
            <h3 className="mt-1 font-display text-3xl">Table {table.number}</h3>
          </div>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-4 p-6">
          <Row label="Seating Capacity" value={`${table.capacity} guests`} />
          <Row label="Location" value={table.location} />
          <Row
            label="Status"
            value={
              <span
                className={
                  table.status === "available"
                    ? "text-emerald-400"
                    : table.status === "reserved"
                      ? "text-rose-400"
                      : "text-gold"
                }
              >
                {table.status === "premium"
                  ? "Premium — upsell opportunity"
                  : table.status === "reserved"
                    ? "Already booked"
                    : "Available"}
              </span>
            }
          />
          <div className="rounded-lg border border-border/60 bg-background/40 p-4">
            <p className="text-xs text-muted-foreground">
              In a live integration, selecting this table would lock it to the guest's
              reservation in real time — no double-booking, no manual assignment needed.
            </p>
          </div>
          <button
            disabled={isReserved}
            className="w-full rounded-md bg-gradient-to-r from-gold to-gold-soft py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isReserved ? "Already booked" : `Select Table ${table.number}`}
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border/60 pb-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}

/* ─────────────────── FOOTER (CHANGE 6) ─────────────────── */
function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="container-x py-10">
        {/* Attribution block */}
        <div className="mb-6 rounded-xl border border-border/60 bg-background/40 px-6 py-5 text-center">
          <p className="text-sm text-muted-foreground">
            This is a concept validation prototype and not a commercial product.
          </p>
          <p className="mt-1 text-xs text-muted-foreground/70">
            Created by <span className="text-gold">Pawan</span> as part of restaurant reservation research.
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md border border-gold/40 bg-background text-gold">
              <Armchair className="h-4 w-4" />
            </span>
            <span className="font-display text-lg">
              Table<span className="text-gold">Select</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} TableSelect · Concept Validation Research
          </p>
          <p className="text-xs text-muted-foreground">hello@tableselect.com</p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────── SHARED ─────────────────── */
function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const a = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`${a} max-w-2xl`}>
      <span className="text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</span>
      <h2 className="mt-3 font-display text-4xl md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
      <div className={`hairline mt-6 ${align === "center" ? "mx-auto w-24" : "w-24"}`} />
    </div>
  );
}

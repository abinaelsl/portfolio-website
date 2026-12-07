import type { Metadata } from "next";
import { SubHeader } from "@/app/components/sub-header";
import { PageFooter } from "@/app/components/page-footer";
import { CrossMark } from "@/app/components/orbital";
import { Reveal } from "@/app/lib/motion";
import progressData from "@/app/content/progress.json";

export const metadata: Metadata = {
  title: "Exam Prep · Progress",
  description:
    "Live progress on the Kyushu University civil engineering special exam — topics learned, drill items closed, and what remains.",
  openGraph: {
    title: "Exam Prep · Progress · Abinael S.L.",
    description:
      "Live progress on the Kyushu University civil engineering special exam — topics learned, drill items closed, and what remains.",
    type: "article",
  },
  alternates: { canonical: "/progress" },
  robots: { index: false, follow: false },
};

type Item = { id: string; label: string; done: boolean; subject: string };
type Week = {
  n: number;
  dates: string;
  start: string | null;
  end: string | null;
  hoursPlanned: number;
  hoursActual: number | null;
  status: string;
  reviewed: string;
  mathsTopic: string;
  geoTopic: string;
  items: Item[];
  done: number;
  total: number;
};
type Progress = {
  generated: string;
  examDate: string;
  daysRemaining: number;
  totals: {
    weeks: number;
    weeksStarted: number;
    itemsDone: number;
    itemsTotal: number;
    hoursPlanned: number;
    hoursActual: number;
  };
  subjects: { key: string; label: string; done: number; total: number }[];
  blocks: { label: string; topics: string[]; done: number; total: number }[];
  weeks: Week[];
};

const data = progressData as Progress;

const pct = (done: number, total: number) =>
  total === 0 ? 0 : Math.round((done / total) * 100);

// ── shared bits ──────────────────────────────────────────────────────────────

function SectionLabel({ children, index }: { children: React.ReactNode; index: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <CrossMark className="text-accent" />
      <h2 className="label text-accent shrink-0">{children}</h2>
      <span aria-hidden className="h-px flex-1 bg-line" />
      <span className="label text-faint shrink-0">{index}</span>
    </div>
  );
}

function Bar({
  done,
  total,
  tone = "accent",
}: {
  done: number;
  total: number;
  tone?: "accent" | "muted";
}) {
  const p = pct(done, total);
  return (
    <div
      className="h-1.5 w-full rounded-full bg-line overflow-hidden"
      role="progressbar"
      aria-valuenow={p}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${done} of ${total}`}
    >
      <div
        className={tone === "accent" ? "h-full bg-accent" : "h-full bg-muted"}
        style={{ width: `${p}%` }}
      />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[var(--radius-panel)] border border-line bg-surface/60 backdrop-blur-sm p-4">
      <p className="font-display text-2xl text-ink tabular-nums leading-none">{value}</p>
      <p className="label text-faint mt-2">{label}</p>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const s = status.toLowerCase();
  const cls =
    s === "done" || s === "on track"
      ? "border-accent/40 text-accent"
      : s === "behind"
        ? "border-amber-500/40 text-amber-500"
        : s === "slipped"
          ? "border-red-500/40 text-red-400"
          : "border-line text-muted";
  return (
    <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${cls}`}>
      {status}
    </span>
  );
}

// ── week row ─────────────────────────────────────────────────────────────────

function WeekRow({ w }: { w: Week }) {
  const p = pct(w.done, w.total);
  const started = w.done > 0 || s(w.status) !== "not started";

  return (
    <details
      open={started}
      className="group rounded-[var(--radius-panel)] border border-line bg-surface/50 backdrop-blur-sm overflow-hidden"
    >
      <summary className="cursor-pointer list-none px-4 py-3 hover:bg-surface transition-colors">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-faint w-8 shrink-0 tabular-nums">
            W{String(w.n).padStart(2, "0")}
          </span>
          <span className="font-heading text-sm text-ink shrink-0">{w.dates}</span>
          <StatusPill status={w.status} />
          <span className="ml-auto font-mono text-[11px] text-muted tabular-nums shrink-0">
            {w.done}/{w.total} · {p}%
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <span className="font-mono text-[11px] text-muted">
            <span className="text-accent">M</span> {w.mathsTopic}
          </span>
          <span className="font-mono text-[11px] text-muted">
            <span className="text-accent">G</span> {w.geoTopic}
          </span>
        </div>
        <div className="mt-2.5">
          <Bar done={w.done} total={w.total} />
        </div>
      </summary>

      <div className="px-4 pb-4 pt-1 border-t border-line/60">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 mt-3">
          <span className="font-mono text-[11px] text-muted tabular-nums">
            {w.hoursActual === null ? "—" : w.hoursActual} / {w.hoursPlanned} h
          </span>
          <span className="font-mono text-[11px] text-faint">
            reviewed: {w.reviewed}
          </span>
        </div>
        <ul className="space-y-1.5">
          {w.items.map((it) => (
            <li key={it.id} className="flex items-start gap-2">
              <span
                aria-hidden
                className={`mt-0.5 font-mono text-[11px] shrink-0 ${it.done ? "text-accent" : "text-faint"}`}
              >
                {it.done ? "▣" : "▢"}
              </span>
              <span className="min-w-0">
                <span
                  className={`font-mono text-[10px] tracking-wide mr-1.5 ${
                    it.done ? "text-accent/70" : "text-faint"
                  }`}
                >
                  {it.id}
                </span>
                <span
                  className={`text-[13px] leading-snug ${
                    it.done ? "text-muted line-through decoration-line" : "text-ink"
                  }`}
                >
                  {it.label}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

function s(x: string) {
  return x.toLowerCase();
}

// ── page ─────────────────────────────────────────────────────────────────────

export default function ProgressPage() {
  const t = data.totals;
  const itemPct = pct(t.itemsDone, t.itemsTotal);
  const nextUp = data.weeks.find((w) => w.done < w.total);

  const learned: string[] = [];
  const remaining: string[] = [];
  for (const w of data.weeks) {
    const mathsLearn = w.items.filter((i) => i.id.endsWith("-ML") || i.id.endsWith("-R1"));
    const geoLearn = w.items.filter((i) => i.id.endsWith("-SL"));
    if (mathsLearn.length > 0) {
      const done = mathsLearn.every((i) => i.done);
      (done ? learned : remaining).push(`M · ${w.mathsTopic}`);
    }
    if (geoLearn.length > 0) {
      const done = geoLearn.every((i) => i.done);
      (done ? learned : remaining).push(`G · ${w.geoTopic}`);
    }
  }

  return (
    <>
      <SubHeader backHref="/" backLabel="Abinael S.L." />
      <main className="flex-1">
        <article className="max-w-2xl mx-auto px-6 pt-16 pb-20">
          <Reveal>
            <p className="label text-accent">Exam Prep · Progress</p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-ink">
              Kyudai Special Exam
            </h1>
            <p className="mt-4 text-muted leading-relaxed">
              Civil engineering · Mathematics &amp; Geomechanics. One target, one date.
            </p>
          </Reveal>

          {/* headline stats */}
          <Reveal delay={0.1}>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Stat value={String(data.daysRemaining)} label="days to exam" />
              <Stat value={`${itemPct}%`} label="items closed" />
              <Stat value={`${t.itemsDone}/${t.itemsTotal}`} label="items" />
              <Stat value={`${t.hoursActual}/${t.hoursPlanned}`} label="hours" />
            </div>
            <p className="mt-3 font-mono text-[11px] text-faint">
              exam {data.examDate} · generated {data.generated}
            </p>
          </Reveal>

          {/* overall bars */}
          <Reveal delay={0.15}>
            <section className="mt-14">
              <SectionLabel index="01">Completion</SectionLabel>
              <div className="space-y-5">
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="font-heading text-sm text-ink">All items</span>
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      {t.itemsDone} / {t.itemsTotal} · {itemPct}%
                    </span>
                  </div>
                  <Bar done={t.itemsDone} total={t.itemsTotal} />
                </div>
                {data.subjects.map((sub) => (
                  <div key={sub.key}>
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="font-heading text-sm text-ink">{sub.label}</span>
                      <span className="font-mono text-[11px] text-muted tabular-nums">
                        {sub.done} / {sub.total} · {pct(sub.done, sub.total)}%
                      </span>
                    </div>
                    <Bar done={sub.done} total={sub.total} />
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* learned vs remaining */}
          <Reveal delay={0.2}>
            <section className="mt-14">
              <SectionLabel index="02">Topic ledger</SectionLabel>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-[var(--radius-panel)] border border-line bg-surface/60 backdrop-blur-sm p-4">
                  <p className="label text-accent mb-3">
                    Learned · {learned.length}
                  </p>
                  {learned.length === 0 ? (
                    <p className="text-[13px] text-faint">Nothing closed yet.</p>
                  ) : (
                    <ul className="space-y-1.5">
                      {learned.map((x) => (
                        <li key={x} className="font-mono text-[11px] text-muted">
                          ▣ {x}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-[var(--radius-panel)] border border-line bg-surface/60 backdrop-blur-sm p-4">
                  <p className="label text-faint mb-3">
                    Remaining · {remaining.length}
                  </p>
                  <ul className="space-y-1.5">
                    {remaining.slice(0, 14).map((x) => (
                      <li key={x} className="font-mono text-[11px] text-faint">
                        ▢ {x}
                      </li>
                    ))}
                    {remaining.length > 14 && (
                      <li className="font-mono text-[11px] text-faint">
                        +{remaining.length - 14} more
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </section>
          </Reveal>

          {/* next up */}
          {nextUp && (
            <Reveal delay={0.25}>
              <section className="mt-14">
                <SectionLabel index="03">Next up</SectionLabel>
                <div className="rounded-[var(--radius-panel)] border border-accent/30 bg-surface/60 backdrop-blur-sm p-5">
                  <p className="label text-accent">
                    Week {String(nextUp.n).padStart(2, "0")} · {nextUp.dates}
                  </p>
                  <p className="mt-3 font-heading text-sm text-ink">
                    M · {nextUp.mathsTopic}
                  </p>
                  <p className="font-heading text-sm text-ink">
                    G · {nextUp.geoTopic}
                  </p>
                  <div className="mt-3">
                    <Bar done={nextUp.done} total={nextUp.total} />
                  </div>
                </div>
              </section>
            </Reveal>
          )}

          {/* weeks */}
          <Reveal delay={0.3}>
            <section className="mt-14">
              <SectionLabel index="04">Checklist by week</SectionLabel>
              <div className="space-y-2.5">
                {data.weeks.map((w) => (
                  <WeekRow key={w.n} w={w} />
                ))}
              </div>
            </section>
          </Reveal>

          <p className="mt-12 font-mono text-[11px] text-faint leading-relaxed">
            Generated from <span className="text-muted">Progress_Checklist.md</span> — the single
            source of truth. Ticks, hours and status are written by the weekly review, not by hand.
          </p>
        </article>
      </main>
      <PageFooter />
    </>
  );
}

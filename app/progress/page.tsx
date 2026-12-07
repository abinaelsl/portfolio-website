import type { Metadata } from "next";
import { cookies } from "next/headers";
import { SubHeader } from "@/app/components/sub-header";
import { PageFooter } from "@/app/components/page-footer";
import { CrossMark } from "@/app/components/orbital";
import { isAuthed } from "@/app/lib/progress-auth";
import { Dashboard } from "./dashboard";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Exam Prep",
  description: "Private.",
  robots: { index: false, follow: false, nocache: true },
};

// Always render per-request: the dashboard must never be prerendered into a
// static file that bypasses the cookie check.
export const dynamic = "force-dynamic";

function Locked() {
  return (
    <>
      <SubHeader backHref="/" backLabel="Abinael S.L." />
      <main className="flex-1">
        <article className="max-w-md mx-auto px-6 pt-24 pb-20">
          <div className="flex items-center gap-3 mb-6">
            <CrossMark className="text-accent" />
            <h2 className="label text-accent">Restricted</h2>
            <span aria-hidden className="h-px flex-1 bg-line" />
          </div>
          <h1 className="font-display text-3xl uppercase tracking-tight leading-[0.95] text-ink">
            Exam Prep
          </h1>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            This page tracks a personal study plan. Enter the password to continue.
          </p>
          <div className="mt-8 rounded-[var(--radius-panel)] border border-line bg-surface/60 backdrop-blur-sm p-5">
            <LoginForm />
          </div>
        </article>
      </main>
      <PageFooter />
    </>
  );
}

export default async function ProgressPage() {
  const jar = await cookies();
  if (!isAuthed(jar)) return <Locked />;
  return <Dashboard />;
}

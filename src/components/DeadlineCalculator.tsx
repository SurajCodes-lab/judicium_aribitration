"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { deadlineRules, addDays, DeadlineRule } from "@/data/noticeDeadlines";
import { TEL_LINK, WHATSAPP_LINK, PHONE_DISPLAY } from "@/data/contactInfo";
import { trackContact } from "@/lib/analytics";

/**
 * Reply-deadline calculator.
 *
 * The site's entire commercial proposition is that someone is holding a
 * document with a date on it. This answers the first question they have.
 *
 * Two design decisions worth recording:
 *
 * 1. **It shows its working and its uncertainty.** Where a period is fixed by
 *    statute it says so. Where it is only usual, it says the notice governs.
 *    Where there is no general period at all, it refuses to invent one and
 *    says to read the notice. A tool that confidently returned "30 days" for
 *    a notice that said 15 would do real harm, and for a law firm that is a
 *    professional problem rather than a UX one.
 *
 * 2. **It runs entirely in the browser.** No dates are sent anywhere. People
 *    enter the date on a tax notice; there is no reason for that to leave
 *    their device, and saying so plainly makes the tool more likely to be
 *    used.
 */

interface Option {
  slug: string;
  label: string;
  group: string;
}

export default function DeadlineCalculator({ options }: { options: Option[] }) {
  const [slug, setSlug] = useState("");
  const [date, setDate] = useState("");

  const rule: DeadlineRule | undefined = useMemo(
    () => deadlineRules.find((r) => r.slug === slug),
    [slug]
  );

  const results = useMemo(() => {
    if (!rule || !date) return null;
    const start = new Date(date + "T00:00:00");
    if (Number.isNaN(start.getTime())) return null;
    let cursor = start;
    return rule.stages.map((s) => {
      cursor = addDays(cursor, s.days, s.unit ?? "calendar");
      return { ...s, date: new Date(cursor.getTime()) };
    });
  }, [rule, date]);

  const fmt = (d: Date) =>
    d.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const daysAway = (d: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((d.getTime() - today.getTime()) / 86400000);
  };

  const groups = Array.from(new Set(options.map((o) => o.group)));

  const basisLabel: Record<string, string> = {
    statutory: "Fixed by statute",
    typical: "Usual period — your notice governs",
    stated: "No general period — your notice governs",
  };

  return (
    <div className="rounded-2xl border border-gold-primary/25 bg-bg-alt-dark p-6 sm:p-8">
      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="notice"
            className="block text-sm font-semibold text-gold-secondary mb-2"
          >
            Which document do you have?
          </label>
          <select
            id="notice"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full rounded-lg border border-gold-primary/25 bg-bg-dark px-4 py-3 text-foreground/90 focus:border-gold-primary focus:outline-none"
          >
            <option value="">Select a notice…</option>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {options
                  .filter((o) => o.group === g)
                  .map((o) => (
                    <option key={o.slug} value={o.slug}>
                      {o.label}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="date"
            className="block text-sm font-semibold text-gold-secondary mb-2"
          >
            {rule ? rule.startLabel : "Date on the document"}
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-gold-primary/25 bg-bg-dark px-4 py-3 text-foreground/90 focus:border-gold-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Result */}
      {rule && (
        <div className="mt-7 border-t border-gold-primary/20 pt-7">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span
              className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                rule.basis === "statutory"
                  ? "bg-gold-primary/20 text-gold-primary border border-gold-primary/40"
                  : "bg-white/5 text-foreground/70 border border-white/15"
              }`}
            >
              {basisLabel[rule.basis]}
            </span>
          </div>

          {rule.stages.length === 0 ? (
            <p className="text-foreground/80 leading-relaxed">
              There is no general statutory period for this one, so we will not
              invent a date. {rule.caveat}
            </p>
          ) : !date ? (
            <p className="text-foreground/65">
              Enter the date above to see the dates that follow from it.
            </p>
          ) : (
            <>
              <ol className="space-y-4">
                {results?.map((r, i) => {
                  const away = daysAway(r.date);
                  return (
                    <li
                      key={r.label}
                      className="flex gap-4 rounded-xl border border-gold-primary/20 bg-gold-primary/[0.04] p-4"
                    >
                      <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-gold-primary/40 bg-gold-primary/10 font-display text-sm font-semibold text-gold-primary">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-white leading-snug">
                          {r.label}
                        </p>
                        <p className="mt-1 text-gold-primary font-display text-lg">
                          {fmt(r.date)}
                          {r.unit === "working" && (
                            <span className="ml-2 text-xs text-foreground/55">
                              ({r.days} working days — public holidays not counted)
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5 text-xs text-foreground/55">
                          {away < 0
                            ? `${Math.abs(away)} days ago`
                            : away === 0
                              ? "Today"
                              : `${away} days from today`}
                        </p>
                        <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
                          {r.note}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {rule.extension && (
                <p className="mt-4 text-sm text-foreground/70">
                  <span className="font-semibold text-gold-secondary">
                    Extension:
                  </span>{" "}
                  {rule.extension}
                </p>
              )}
            </>
          )}

          {rule.stages.length > 0 && (
            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-sm text-foreground/75 leading-relaxed">
                <span className="font-semibold text-gold-secondary">
                  Read this:
                </span>{" "}
                {rule.caveat}
              </p>
            </div>
          )}

          {/* One CTA, and only once there is a result to act on */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg bg-gold-primary px-5 py-2.5 text-sm font-semibold text-bg-dark transition-colors hover:bg-gold-secondary"
            >
              Have it checked
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp", "deadline_calculator")}
              className="inline-flex items-center rounded-lg border border-gold-primary/40 px-5 py-2.5 text-sm font-semibold text-gold-primary transition-colors hover:border-gold-primary"
            >
              Send the notice on WhatsApp
            </a>
            <a
              href={TEL_LINK}
              onClick={() => trackContact("phone", "deadline_calculator")}
              className="text-sm text-foreground/65 hover:text-gold-primary transition-colors"
            >
              or call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}

      <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-relaxed text-foreground/50">
        Nothing you enter here is sent anywhere — the calculation runs in your
        browser and no date leaves your device. This is general information
        about statutory periods, not advice on your matter. The date on your
        notice always governs.
      </p>
    </div>
  );
}

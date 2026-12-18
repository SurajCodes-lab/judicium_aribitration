"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { WHATSAPP_LINK, TEL_LINK, PHONE_DISPLAY } from "@/data/contactInfo";
import { trackContact } from "@/lib/analytics";

/**
 * Notice decoder — the second tool in the plan's Month 3 allocation.
 *
 * The problem it solves is the one before the deadline calculator: people do
 * not know what they are holding. A notice arrives with a form number at the
 * top, and "DRC-01A" means nothing to a business owner. They search the form
 * number, which is exactly the demand the notice pages were built for — this
 * routes them there.
 *
 * It is a filter over data that already exists, not a new dataset. Searching
 * matches the form number, the section, the title and the keywords, so
 * "DRC 01", "drc-01", "section 73" and "show cause" all find the same page.
 */

export interface DecoderEntry {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  provision: string;
  whatItIs: string;
  deadline: string;
  ifIgnored: string;
  group: string;
  terms: string[];
}

export default function NoticeDecoder({ entries }: { entries: DecoderEntry[] }) {
  const [q, setQ] = useState("");

  const matches = useMemo(() => {
    const needle = q.trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
    if (!needle) return entries;
    return entries.filter((e) =>
      e.terms.some((t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "").includes(needle))
    );
  }, [q, entries]);

  const groups = Array.from(new Set(matches.map((m) => m.group)));

  return (
    <div>
      <label htmlFor="decoder" className="sr-only">
        Search by form number, section or what the notice says
      </label>
      <input
        id="decoder"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Type the form number or section — DRC-01, ASMT-10, 148A, 138…"
        className="w-full rounded-xl border border-gold-primary/30 bg-bg-alt-dark px-5 py-4 text-foreground/90 placeholder:text-foreground/40 focus:border-gold-primary focus:outline-none"
      />

      <p className="mt-3 text-sm text-foreground/55">
        {q.trim()
          ? `${matches.length} ${matches.length === 1 ? "match" : "matches"}`
          : `${entries.length} notices covered — or just browse below`}
      </p>

      {matches.length === 0 && (
        <div className="mt-8 rounded-xl border border-gold-primary/25 bg-gold-primary/5 p-6">
          <p className="text-white font-semibold mb-2">
            Nothing matched that.
          </p>
          <p className="text-sm text-foreground/75 leading-relaxed mb-4">
            The form number is usually printed at the very top of the document.
            If you cannot find it, or it is not listed here, send us a photo of
            the first page and we will tell you what it is and how long you
            have.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact("whatsapp", "notice_decoder_nomatch")}
            className="inline-flex items-center rounded-lg bg-gold-primary px-5 py-2.5 text-sm font-semibold text-bg-dark hover:bg-gold-secondary transition-colors"
          >
            Send a photo on WhatsApp
          </a>
        </div>
      )}

      <div className="mt-8 space-y-10">
        {groups.map((g) => (
          <div key={g}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-secondary/70 mb-4">
              {g}
            </h2>
            <div className="space-y-4">
              {matches
                .filter((m) => m.group === g)
                .map((m) => (
                  <article
                    key={m.slug}
                    className="rounded-xl border border-gold-primary/20 bg-bg-alt-dark p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {m.shortTitle}
                      </h3>
                      <span className="text-xs text-gold-primary/80">
                        {m.provision}
                      </span>
                    </div>

                    <p className="text-sm text-foreground/80 leading-relaxed mb-4">
                      {m.whatItIs}
                    </p>

                    <dl className="space-y-3 border-t border-white/10 pt-4">
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-gold-secondary/70">
                          How long you have
                        </dt>
                        <dd className="mt-1 text-sm text-foreground/80 leading-relaxed">
                          {m.deadline}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-gold-secondary/70">
                          If you ignore it
                        </dt>
                        <dd className="mt-1 text-sm text-foreground/80 leading-relaxed">
                          {m.ifIgnored}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-4">
                      <Link
                        href={m.href}
                        className="text-sm font-semibold text-gold-primary hover:underline"
                      >
                        Full page on this notice →
                      </Link>
                      <Link
                        href="/tools/notice-reply-deadline-calculator"
                        className="text-sm text-foreground/65 hover:text-gold-primary transition-colors"
                      >
                        Work out the date →
                      </Link>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.02] p-5">
        <p className="text-sm text-foreground/75 leading-relaxed">
          Still not sure what you are holding? Send a photo of the first page
          on{" "}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact("whatsapp", "notice_decoder_footer")}
            className="font-semibold text-gold-primary hover:underline"
          >
            WhatsApp
          </a>{" "}
          or call{" "}
          <a
            href={TEL_LINK}
            onClick={() => trackContact("phone", "notice_decoder_footer")}
            className="font-semibold text-gold-primary hover:underline"
          >
            {PHONE_DISPLAY}
          </a>
          . Nothing you type into this page is sent anywhere.
        </p>
      </div>
    </div>
  );
}

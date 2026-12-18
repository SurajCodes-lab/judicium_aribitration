/**
 * Single source of truth for the firm's contact channels.
 *
 * Week 10: introduced so the lead-capture surfaces (header click-to-call,
 * floating WhatsApp/Call widget, sticky mobile CTA bar) and the existing
 * footer/contact/schema references all read from one place — no drift if the
 * number ever changes.
 *
 * 2026-11-28: the firm moved to a new primary line. +91 98996 86318 is now the
 * number for calls, WhatsApp and every call-to-action on the site. The previous
 * number is retained as a secondary line so callers who have it, or who find it
 * in an older cached listing, still reach the firm.
 */

/* ------------------------------------------------------------------ primary */

/** E.164 number, no spaces or punctuation — for tel: and wa.me links. */
export const PHONE_E164 = "+919899686318";

/** Human-readable number for display. */
export const PHONE_DISPLAY = "+91 98996 86318";

/** Hyphenated form used in meta descriptions and structured data. */
export const PHONE_SCHEMA = "+91-9899686318";

/** WhatsApp click-to-chat number (wa.me omits the leading +). */
export const WHATSAPP_NUMBER = "919899686318";

/* ---------------------------------------------------------------- secondary */

/**
 * The firm's previous line, kept active. Shown alongside the primary on the
 * contact page and in the footer, and declared as a second contactPoint in the
 * organisation schema — so a search result or AI answer surfacing the old
 * number still routes the caller correctly.
 */
export const PHONE_SECONDARY_E164 = "+919899686394";
export const PHONE_SECONDARY_DISPLAY = "+91 98996 86394";
export const PHONE_SECONDARY_SCHEMA = "+91-9899686394";
export const TEL_LINK_SECONDARY = `tel:${PHONE_SECONDARY_E164}`;

/* -------------------------------------------------------------------- links */

/** Pre-filled WhatsApp message — primes the conversation for faster qualification. */
export const WHATSAPP_PREFILL =
  "Hello Judicium Arbitration, I would like to discuss a dispute and book a consultation.";

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_PREFILL
)}`;

export const EMAIL = "Judiciumarbitration@gmail.com";

export const TEL_LINK = `tel:${PHONE_E164}`;
export const MAILTO_LINK = `mailto:${EMAIL}`;

/** Both numbers, primary first — for contact blocks that list every line. */
export const PHONE_NUMBERS = [
  { label: "Primary", display: PHONE_DISPLAY, tel: TEL_LINK },
  {
    label: "Alternate",
    display: PHONE_SECONDARY_DISPLAY,
    tel: TEL_LINK_SECONDARY,
  },
] as const;

/** Business hours, displayed in CTAs and structured data. */
export const HOURS_DISPLAY = "Mon – Fri: 9:00 AM – 6:00 PM IST";

/**
 * A WhatsApp link carrying a message the visitor has already written.
 *
 * Used when the enquiry form cannot deliver. Until `SHEETS_WEBHOOK_URL` is
 * configured, `/api/contact` returns 503 and every submission is lost — the
 * visitor had typed out their whole matter and was then asked to start again
 * somewhere else. Almost nobody does.
 *
 * This carries what they wrote into WhatsApp, which works today, so the lead
 * survives a channel that does not.
 */
export function whatsappWithMessage(parts: {
  name?: string;
  phone?: string;
  email?: string;
  practiceArea?: string;
  message?: string;
  sourcePage?: string;
}): string {
  const lines = [
    "Enquiry from judiciumarbitration.com",
    "",
    parts.name ? `Name: ${parts.name}` : "",
    parts.phone ? `Phone: ${parts.phone}` : "",
    parts.email ? `Email: ${parts.email}` : "",
    parts.practiceArea ? `Matter: ${parts.practiceArea}` : "",
    parts.sourcePage ? `Page: ${parts.sourcePage}` : "",
    "",
    parts.message ?? "",
  ].filter((l) => l !== "");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

/**
 * A WhatsApp link that already knows what the visitor is holding.
 *
 * Every WhatsApp button on the site used the same generic prefill — "I would
 * like to discuss a dispute and book a consultation" — whether the visitor
 * was on the DRC-01 page, the cheque bounce page or a gratuity guide. That
 * costs twice over: the visitor has to explain their situation from scratch
 * at the exact moment of intent, and every message reaching the firm looks
 * identical, so nothing can be triaged by urgency.
 *
 * The plan specifies the better mechanism and calls it the strongest
 * available in this market:
 *
 *   "the client already holds the document, the step costs them nothing, and
 *    the enquiry reaches the firm while the matter is live."
 *
 * So the message names the document and asks for a photo of it. The visitor
 * taps once and attaches; the firm receives a qualified enquiry with the
 * thing it actually needs in order to advise.
 */
export function whatsappAbout(subject: string, opts?: { askForDocument?: boolean }): string {
  const ask = opts?.askForDocument ?? true;
  const body = ask
    ? `Hello Judicium Arbitration. I need help with: ${subject}. I am attaching a photo of the document — please tell me how long I have and what it will involve.`
    : `Hello Judicium Arbitration. I need help with: ${subject}. Please tell me what this will involve.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
}

/**
 * A readable subject derived from the URL, for the site-wide floating button.
 *
 * The floating contact cluster renders on every page from the root layout, so
 * it cannot be handed the page's own data without pulling every dataset into
 * the client bundle. Deriving the subject from the path costs nothing and is
 * accurate enough to be useful: "/services/gst-notice-reply/drc-01-show-cause-notice"
 * becomes "DRC-01 show cause notice", which is exactly what the visitor would
 * have typed anyway.
 */
const ACRONYMS = new Set([
  "gst", "drc", "asmt", "reg", "apl", "tds", "roc", "llp", "nclt", "drt",
  "rera", "msme", "ibc", "cirp", "din", "kyc", "esi", "pf", "posh", "fssai",
  "mcd", "ndmc", "dpcc", "itc", "noc",
]);

export function subjectFromPath(pathname: string): string | null {
  const seg = pathname
    .split("?")[0]
    .split("#")[0]
    .replace(/\/+$/, "")
    .split("/")
    .filter(Boolean);
  if (seg.length === 0) return null;

  // Hubs and legal pages carry no specific subject worth naming.
  const SKIP = new Set([
    "about", "contact", "team", "tools", "guides", "glossary", "insights",
    "services", "locations", "practice-areas", "formats", "privacy-policy",
    "terms-of-service", "disclaimer",
  ]);
  const last = seg[seg.length - 1];
  if (seg.length === 1 && SKIP.has(last)) return null;

  const words = last.split("-");
  const out: string[] = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const isAcronym = ACRONYMS.has(w.toLowerCase());

    // "drc" + "01" is a form number, not two words: DRC-01, ASMT-10, REG-17.
    if (isAcronym && /^\d+$/.test(words[i + 1] ?? "")) {
      out.push(`${w.toUpperCase()}-${words[i + 1]}`);
      i += 1;
      continue;
    }
    if (isAcronym) {
      out.push(w.toUpperCase());
      continue;
    }
    // "148a" is a section number with a sub-clause letter: 148A.
    if (/^\d+[a-z]$/.test(w)) {
      out.push(w.slice(0, -1) + w.slice(-1).toUpperCase());
      continue;
    }
    // A lone letter after a section number is a sub-clause: 148A(b).
    if (/^[a-z]$/.test(w) && out.length > 0 && /\d/.test(out[out.length - 1])) {
      out[out.length - 1] += `(${w})`;
      continue;
    }
    if (/^\d+$/.test(w)) {
      out.push(w);
      continue;
    }
    out.push(w.charAt(0).toUpperCase() + w.slice(1));
  }
  return out.join(" ");
}


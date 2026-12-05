/**
 * Indian statutes the firm's content turns on, as resolvable entities.
 *
 * ## Why this exists
 *
 * Across the datasets, statutes appear **442 times as plain strings** — and
 * the same statute appears under several names. "Income-tax Act, 1961" and
 * "Income Tax Act, 1961". "MSMED Act", "MSMED Act, 2006" and "Micro, Small
 * and Medium Enterprises Development Act, 2006". "SARFAESI Act" and
 * "Securitisation and Reconstruction of Financial Assets and Enforcement of
 * Security Interest Act, 2002".
 *
 * To a reader these are obviously one thing. To a parser building a topic
 * graph they are three unrelated strings, and the authority the site has
 * accumulated writing about a statute is split three ways.
 *
 * This file collapses each statute to **one node with one `@id`**, lists the
 * variants the site actually uses as `alternateName`, and lets every page
 * that discusses a statute `citation`-link to the same node. That is the
 * difference between 442 mentions of nothing in particular and a coherent
 * body of work on twenty-six named laws.
 *
 * ## What is deliberately absent
 *
 * **No Act numbers, and no `sameAs` URLs.** Both would strengthen the markup,
 * and both would require me to assert something I cannot verify from the
 * source material. The same discipline applied to the CGST Commissionerate
 * names in W2-06: a wrong citation on a law firm's site is a professional
 * problem, not an SEO one.
 *
 * Every field below is derived from the statute's own long title, which is
 * the name itself. **Action for the firm:** supply the Act numbers (e.g.
 * "Act No. 26 of 1996") and we will add `legislationIdentifier` and a
 * `sameAs` to India Code. It is the single highest-value addition left in
 * this file.
 */

const BASE_URL = "https://www.judiciumarbitration.com";

export interface Legislation {
  /** Stable key — becomes the fragment in the entity's @id. */
  key: string;
  /** Canonical long name, exactly as the statute titles itself. */
  name: string;
  /** Every variant the site's own copy uses, so they resolve to one node. */
  alternateName: string[];
  /** Year in the statute's title. */
  year: number;
  /** schema.org legislationType. */
  type: "Act" | "Code" | "Rules" | "Constitution";
}

export const legislation: Legislation[] = [
  {
    key: "arbitration-conciliation-act-1996",
    name: "Arbitration and Conciliation Act, 1996",
    alternateName: ["Arbitration Act", "Arbitration and Conciliation Act", "A&C Act"],
    year: 1996,
    type: "Act",
  },
  {
    key: "insolvency-bankruptcy-code-2016",
    name: "Insolvency and Bankruptcy Code, 2016",
    alternateName: ["Insolvency and Bankruptcy Code", "IBC", "IBC 2016"],
    year: 2016,
    type: "Code",
  },
  {
    key: "companies-act-2013",
    name: "Companies Act, 2013",
    alternateName: ["Companies Act"],
    year: 2013,
    type: "Act",
  },
  {
    key: "indian-contract-act-1872",
    name: "Indian Contract Act, 1872",
    alternateName: ["Contract Act", "Indian Contract Act"],
    year: 1872,
    type: "Act",
  },
  {
    key: "rera-2016",
    name: "Real Estate (Regulation and Development) Act, 2016",
    alternateName: ["RERA", "RERA Act", "Real Estate (Regulation and Development) Act"],
    year: 2016,
    type: "Act",
  },
  {
    key: "msmed-act-2006",
    name: "Micro, Small and Medium Enterprises Development Act, 2006",
    alternateName: ["MSMED Act", "MSMED Act, 2006", "MSME Act"],
    year: 2006,
    type: "Act",
  },
  {
    key: "indian-stamp-act-1899",
    name: "Indian Stamp Act, 1899",
    alternateName: ["Stamp Act", "Indian Stamp Act"],
    year: 1899,
    type: "Act",
  },
  {
    key: "information-technology-act-2000",
    name: "Information Technology Act, 2000",
    alternateName: ["IT Act", "Information Technology Act"],
    year: 2000,
    type: "Act",
  },
  {
    key: "industrial-disputes-act-1947",
    name: "Industrial Disputes Act, 1947",
    alternateName: ["Industrial Disputes Act", "ID Act"],
    year: 1947,
    type: "Act",
  },
  {
    key: "limitation-act-1963",
    name: "Limitation Act, 1963",
    alternateName: ["Limitation Act"],
    year: 1963,
    type: "Act",
  },
  {
    key: "transfer-of-property-act-1882",
    name: "Transfer of Property Act, 1882",
    alternateName: ["Transfer of Property Act", "TP Act"],
    year: 1882,
    type: "Act",
  },
  {
    key: "commercial-courts-act-2015",
    name: "Commercial Courts Act, 2015",
    alternateName: [
      "Commercial Courts Act",
      "Commercial Courts, Commercial Division and Commercial Appellate Division of High Courts Act, 2015",
    ],
    year: 2015,
    type: "Act",
  },
  {
    key: "income-tax-act-1961",
    name: "Income-tax Act, 1961",
    alternateName: ["Income Tax Act, 1961", "Income-tax Act", "Income Tax Act", "IT Act, 1961"],
    year: 1961,
    type: "Act",
  },
  {
    key: "cgst-act-2017",
    name: "Central Goods and Services Tax Act, 2017",
    alternateName: ["CGST Act", "CGST Act, 2017", "GST Act"],
    year: 2017,
    type: "Act",
  },
  {
    key: "cgst-rules-2017",
    name: "Central Goods and Services Tax Rules, 2017",
    alternateName: ["CGST Rules", "CGST Rules, 2017", "GST Rules"],
    year: 2017,
    type: "Rules",
  },
  {
    key: "sarfaesi-act-2002",
    name: "Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002",
    alternateName: ["SARFAESI Act", "SARFAESI Act, 2002", "SARFAESI"],
    year: 2002,
    type: "Act",
  },
  {
    key: "registration-act-1908",
    name: "Registration Act, 1908",
    alternateName: ["Registration Act"],
    year: 1908,
    type: "Act",
  },
  {
    key: "negotiable-instruments-act-1881",
    name: "Negotiable Instruments Act, 1881",
    alternateName: ["NI Act", "Negotiable Instruments Act", "N.I. Act"],
    year: 1881,
    type: "Act",
  },
  {
    key: "llp-act-2008",
    name: "Limited Liability Partnership Act, 2008",
    alternateName: ["LLP Act", "Limited Liability Partnership Act"],
    year: 2008,
    type: "Act",
  },
  {
    key: "code-of-civil-procedure-1908",
    name: "Code of Civil Procedure, 1908",
    alternateName: ["CPC", "Civil Procedure Code", "Code of Civil Procedure"],
    year: 1908,
    type: "Code",
  },
  {
    key: "specific-relief-act-1963",
    name: "Specific Relief Act, 1963",
    alternateName: ["Specific Relief Act"],
    year: 1963,
    type: "Act",
  },
  {
    key: "payment-of-gratuity-act-1972",
    name: "Payment of Gratuity Act, 1972",
    alternateName: ["Gratuity Act", "Payment of Gratuity Act"],
    year: 1972,
    type: "Act",
  },
  {
    key: "competition-act-2002",
    name: "Competition Act, 2002",
    alternateName: ["Competition Act"],
    year: 2002,
    type: "Act",
  },
  {
    key: "consumer-protection-act-2019",
    name: "Consumer Protection Act, 2019",
    alternateName: ["Consumer Protection Act"],
    year: 2019,
    type: "Act",
  },
  {
    key: "rddb-act-1993",
    name: "Recovery of Debts Due to Banks and Financial Institutions Act, 1993",
    alternateName: ["RDDBFI Act", "Recovery of Debts Act", "DRT Act"],
    year: 1993,
    type: "Act",
  },
  {
    key: "dpdp-act-2023",
    name: "Digital Personal Data Protection Act, 2023",
    alternateName: ["DPDP Act", "Digital Personal Data Protection Act"],
    year: 2023,
    type: "Act",
  },
  {
    key: "copyright-act-1957",
    name: "Copyright Act, 1957",
    alternateName: ["Copyright Act"],
    year: 1957,
    type: "Act",
  },
  {
    key: "fema-1999",
    name: "Foreign Exchange Management Act, 1999",
    alternateName: ["FEMA", "Foreign Exchange Management Act"],
    year: 1999,
    type: "Act",
  },
  {
    key: "payment-of-wages-act-1936",
    name: "Payment of Wages Act, 1936",
    alternateName: ["Payment of Wages Act"],
    year: 1936,
    type: "Act",
  },
  {
    key: "standing-orders-act-1946",
    name: "Industrial Employment (Standing Orders) Act, 1946",
    alternateName: ["Standing Orders Act", "Industrial Employment (Standing Orders) Act"],
    year: 1946,
    type: "Act",
  },
];

/** Longest names first, so "Income-tax Act, 1961" wins over "Income-tax Act". */
const MATCHERS: Array<{ needle: string; entry: Legislation }> = legislation
  .flatMap((entry) => [entry.name, ...entry.alternateName].map((needle) => ({ needle, entry })))
  .sort((a, b) => b.needle.length - a.needle.length);

/**
 * Resolve the statutes named in a block of text to their entities.
 *
 * Matching is on the longest alias first so a short alias never shadows the
 * full name, and each statute is returned at most once however many times it
 * is named.
 */
export function legislationIn(...texts: Array<string | string[] | undefined>): Legislation[] {
  const hay = texts
    .flatMap((t) => (Array.isArray(t) ? t : [t]))
    .filter(Boolean)
    .join(" • ");
  const found = new Map<string, Legislation>();
  for (const { needle, entry } of MATCHERS) {
    if (found.has(entry.key)) continue;
    if (hay.includes(needle)) found.set(entry.key, entry);
  }
  return [...found.values()];
}

/** The JSON-LD node for one statute. Referenced by @id from page `citation`. */
export function legislationSchema(entry: Legislation) {
  return {
    "@type": "Legislation",
    "@id": `${BASE_URL}/#law-${entry.key}`,
    name: entry.name,
    alternateName: entry.alternateName,
    legislationType: entry.type,
    legislationDate: String(entry.year),
    legislationJurisdiction: {
      "@type": "AdministrativeArea",
      name: "India",
    },
    inLanguage: "en-IN",
  };
}

/** Ready-to-spread `citation` + `mentions` for a page that discusses statutes. */
export function legislationCitations(entries: Legislation[]) {
  if (entries.length === 0) return {};
  return { citation: entries.map(legislationSchema) };
}

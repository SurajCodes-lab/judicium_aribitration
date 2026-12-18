import { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Button from "@/components/Button";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageProvenance } from "@/lib/schemaGraph";

const BASE_URL = "https://www.judiciumarbitration.com";
const PAGE = `${BASE_URL}/tools`;

/**
 * /tools — the hub for the free tools.
 *
 * The plan's note against this page type is "attracts links and captures
 * enquiries". The hub exists so the tools read as a set, and so there is one
 * page for another site to link to when citing them.
 */

const TOOLS = [
  {
    href: "/tools/notice-decoder",
    icon: "🔎",
    name: "Notice decoder",
    blurb:
      "Type the form number on your notice — DRC-01, ASMT-10, 148A, 138 — and see what it is, how long you have, and what happens if you leave it.",
    answers: "What is this document?",
  },
  {
    href: "/tools/notice-reply-deadline-calculator",
    icon: "🗓️",
    name: "Reply deadline calculator",
    blurb:
      "Enter the date your notice was served and see the deadlines that follow — and whether the period is fixed by statute or set by the notice itself.",
    answers: "How long do I actually have?",
  },
];

export const metadata: Metadata = {
  title: "Free Legal Tools",
  description:
    "Free tools for anyone holding a legal or tax notice in India — identify the notice from its form number, and work out the deadline to reply.",
  alternates: {
    canonical: PAGE,
    languages: { "en-IN": PAGE, "x-default": PAGE },
  },
  openGraph: {
    title: "Free Legal Tools | Judicium Arbitration",
    description:
      "Identify your notice and work out the reply deadline. Free, no sign-up, nothing leaves your browser.",
    type: "website",
    locale: "en_IN",
    siteName: "Judicium Arbitration",
    url: PAGE,
  },
};

export default function ToolsHubPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${PAGE}#tools`,
    name: "Free legal tools",
    numberOfItems: TOOLS.length,
    itemListElement: TOOLS.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      url: `${BASE_URL}${t.href}`,
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Tools", item: PAGE },
    ],
  };

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${PAGE}#webpage`,
    url: PAGE,
    name: "Free Legal Tools",
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    ...pageProvenance({ layer: "week5", about: `${PAGE}#tools` }),
    breadcrumb: { "@id": `${PAGE}#breadcrumb` },
    mainEntity: { "@id": `${PAGE}#tools` },
  };

  return (
    <main className="min-h-screen pt-20 sm:pt-22 md:pt-24 bg-bg-dark">
      {[itemList, breadcrumb, collection].map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <section className="relative py-14 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(240,194,70,0.14),transparent_60%)]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tools" }]} />
          </div>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-5">
              <span className="text-gold-secondary text-xs font-semibold uppercase tracking-widest">
                Free
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white tracking-tight leading-[1.05] mb-5">
              Tools
            </h1>
            <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
              Two questions come before anyone decides they need a lawyer:
              what is this document, and how long do I have. These answer
              both. Free, no sign-up, and nothing you type leaves your
              browser.
            </p>
          </div>
        </div>
      </section>

      <Section>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TOOLS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="group flex flex-col rounded-2xl border border-gold-primary/20 bg-bg-alt-dark p-7 hover:border-gold-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 mb-5 bg-gold-primary/10 border border-gold-primary/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl" aria-hidden>
                    {t.icon}
                  </span>
                </div>
                <span className="text-[11px] uppercase tracking-wider text-gold-secondary/70 mb-2">
                  {t.answers}
                </span>
                <h2 className="font-display text-xl font-semibold text-white group-hover:text-gold-primary mb-3 transition-colors">
                  {t.name}
                </h2>
                <p className="text-sm text-foreground/65 leading-relaxed flex-1">
                  {t.blurb}
                </p>
                <span className="mt-5 text-sm font-semibold text-gold-primary">
                  Open →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <Section variant="gold">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-bg-dark mb-3">
            Not sure what you are holding?
          </h2>
          <p className="text-bg-dark/80 mb-7 leading-relaxed">
            Send a photo of the first page. We will tell you what it is and
            how long you have, before you decide anything.
          </p>
          <Button href="/contact">Speak to an advocate</Button>
        </div>
      </Section>
    </main>
  );
}

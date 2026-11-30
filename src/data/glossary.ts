/**
 * Arbitration & commercial-law glossary.
 *
 * Powers /glossary — a hub of short, schema-marked (DefinedTerm) definitions of
 * the terms clients and answer engines search for ("what is Section 9", "seat vs
 * venue", "CIRP"). Each term is a citation magnet for AI answer engines (AEO) and
 * an internal-link anchor that strengthens topical authority across the site.
 *
 * Definitions are neutral, textbook-accurate statements of Indian law — no firm
 * self-promotion in the definition itself. See docs/SEO-PLAYBOOK.md → "Phase 2".
 */

export type GlossaryCategory =
  | "Arbitration"
  | "Insolvency"
  | "Banking & Recovery"
  | "Real Estate"
  | "Corporate"
  | "Litigation";

export interface GlossaryTerm {
  term: string;
  slug: string;
  category: GlossaryCategory;
  /** One-sentence dictionary definition (the schema DefinedTerm description) */
  shortDefinition: string;
  /** 2-3 sentence practical expansion shown on the page */
  explanation: string;
  relatedActs: string[];
}

export const glossaryTerms: GlossaryTerm[] = [
  { "term": "Section 9 (Arbitration Act)", "slug": "section-9-arbitration-act", "category": "Arbitration", "shortDefinition": "The provision allowing a party to apply to a court for interim measures of protection before, during, or after arbitral proceedings but before enforcement of the award.", "explanation": "Under Section 9 of the Arbitration and Conciliation Act, 1996, a court can grant relief such as preservation of property, securing the disputed amount, interim injunctions, or appointment of a receiver. Once a tribunal is constituted, Section 9(3) restricts court intervention unless the Section 17 remedy would not be efficacious.", "relatedActs": ["Arbitration and Conciliation Act, 1996", "Code of Civil Procedure, 1908"] },
  { "term": "Section 11 (Arbitration Act)", "slug": "section-11-arbitration-act", "category": "Arbitration", "shortDefinition": "The provision empowering courts to appoint an arbitrator where the parties' agreed appointment mechanism fails or the parties cannot agree.", "explanation": "Under Section 11 of the Arbitration and Conciliation Act, 1996, applications go to the Supreme Court for international commercial arbitration and the High Court for domestic arbitration. Following the seven-judge ruling In Re Interplay (2023), the court's scrutiny is confined to a prima facie examination of whether an arbitration agreement exists, leaving validity and stamping to the tribunal.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "Section 17 (Arbitration Act)", "slug": "section-17-arbitration-act", "category": "Arbitration", "shortDefinition": "The provision empowering an arbitral tribunal to grant interim measures of protection during proceedings or after the award but before its enforcement.", "explanation": "Under Section 17 of the Arbitration and Conciliation Act, 1996, in its post-2015 form, the tribunal has the same powers to order interim relief as a court has under Section 9. Section 17(2) deems such an order to be an order of the court, enforceable under the Code of Civil Procedure, 1908.", "relatedActs": ["Arbitration and Conciliation Act, 1996", "Code of Civil Procedure, 1908"] },
  { "term": "Section 34 (Arbitration Act)", "slug": "section-34-arbitration-act", "category": "Arbitration", "shortDefinition": "The provision under which a party may apply to a court to set aside a domestic arbitral award on limited statutory grounds.", "explanation": "Under Section 34 of the Arbitration and Conciliation Act, 1996, an award may be set aside only on narrow grounds such as incapacity, invalidity of the agreement, lack of proper notice, the award exceeding the scope of submission, or conflict with the public policy of India. The application must generally be made within three months, extendable by a further thirty days, and does not permit a review of the merits.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "Section 36 (Arbitration Act)", "slug": "section-36-arbitration-act", "category": "Arbitration", "shortDefinition": "The provision governing enforcement of a domestic arbitral award as a decree of the court once the time for challenge has expired.", "explanation": "Under Section 36 of the Arbitration and Conciliation Act, 1996, an award becomes enforceable like a court decree under the Code of Civil Procedure, 1908. After the 2015 amendments, the mere filing of a Section 34 challenge does not automatically stay enforcement; a separate application for stay must be made and the court may impose conditions.", "relatedActs": ["Arbitration and Conciliation Act, 1996", "Code of Civil Procedure, 1908"] },
  { "term": "Seat of Arbitration", "slug": "seat-of-arbitration", "category": "Arbitration", "shortDefinition": "The legal place of arbitration that determines the curial law governing the proceedings and which courts have supervisory jurisdiction.", "explanation": "The seat fixes the procedural law of the arbitration and the courts that exercise supervisory powers, such as setting aside an award. Indian courts, including in BALCO and subsequent rulings, have distinguished the seat from the mere venue, holding that designation of a seat operates as an exclusive jurisdiction clause for the supervising courts.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "Venue of Arbitration", "slug": "venue-of-arbitration", "category": "Arbitration", "shortDefinition": "The geographical location where arbitral hearings are physically conducted, as distinct from the legally significant seat.", "explanation": "The venue is merely a convenient place for hearings and does not by itself confer supervisory jurisdiction on the local courts. Indian courts examine the contract and surrounding circumstances to determine whether a stated venue is in fact intended to be the juridical seat of the arbitration.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "Arbitral Tribunal", "slug": "arbitral-tribunal", "category": "Arbitration", "shortDefinition": "The sole arbitrator or panel of arbitrators constituted to adjudicate a dispute referred to arbitration.", "explanation": "Under the Arbitration and Conciliation Act, 1996, the tribunal derives its authority from the arbitration agreement and may rule on its own jurisdiction. It conducts proceedings, decides the dispute, and renders a binding award, which is generally required to be made within the statutory timelines prescribed under Section 29A.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "Kompetenz-Kompetenz", "slug": "kompetenz-kompetenz", "category": "Arbitration", "shortDefinition": "The principle that an arbitral tribunal has the power to rule on its own jurisdiction, including objections to the existence or validity of the arbitration agreement.", "explanation": "This doctrine is embodied in Section 16 of the Arbitration and Conciliation Act, 1996, which treats the arbitration clause as separable from the main contract. Indian courts, particularly after In Re Interplay (2023), favour leaving jurisdictional and validity questions, including stamping, to the tribunal rather than deciding them at the appointment stage.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "Ad-hoc Arbitration", "slug": "ad-hoc-arbitration", "category": "Arbitration", "shortDefinition": "Arbitration administered directly by the parties and the tribunal without the supervision of an arbitral institution.", "explanation": "In ad-hoc arbitration the parties manage procedure, appointments, and logistics themselves, and arbitrator fees are commonly governed by the Fourth Schedule of the Arbitration and Conciliation Act, 1996. It remains the most common form of arbitration in India by volume, though it can lack the procedural efficiency of institutional administration.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "Institutional Arbitration", "slug": "institutional-arbitration", "category": "Arbitration", "shortDefinition": "Arbitration conducted under the rules and administration of a specialised arbitral institution.", "explanation": "An institution such as DIAC or MCIA provides established procedural rules, case management, a panel of arbitrators, and a published fee schedule. The Arbitration and Conciliation Act, 1996 supports institutional references, and institutional rules typically offer features such as emergency arbitrators and expedited procedures.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "Emergency Arbitrator", "slug": "emergency-arbitrator", "category": "Arbitration", "shortDefinition": "An arbitrator appointed on an urgent basis under institutional rules to grant interim relief before the main tribunal is constituted.", "explanation": "Most leading institutions provide for appointment of an emergency arbitrator within days to grant urgent interim measures. In Amazon.com NV Investment Holdings v. Future Retail (2021), the Supreme Court held that an emergency arbitrator's order in an India-seated arbitration is an order under Section 17(1) of the Arbitration and Conciliation Act, 1996 and is enforceable under Section 17(2).", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "New York Convention", "slug": "new-york-convention", "category": "Arbitration", "shortDefinition": "The 1958 international treaty providing for the recognition and enforcement of foreign arbitral awards among contracting states.", "explanation": "India is a signatory, and the Convention is given effect through Part II, Chapter I of the Arbitration and Conciliation Act, 1996. An award qualifies for enforcement only if made in a country notified by the Central Government as a Convention country, and enforcement may be refused only on the narrow grounds set out in Section 48.", "relatedActs": ["Arbitration and Conciliation Act, 1996", "New York Convention on the Recognition and Enforcement of Foreign Arbitral Awards, 1958"] },
  { "term": "Foreign Award", "slug": "foreign-award", "category": "Arbitration", "shortDefinition": "An arbitral award made in a New York Convention or Geneva Convention country, enforceable in India under Part II of the Arbitration and Conciliation Act, 1996.", "explanation": "A foreign award is enforced by filing a petition before the High Court having jurisdiction over the award debtor's assets, supported by the award, the arbitration agreement, and any required translations. Once the court is satisfied that no Section 48 ground for refusal applies, the award is deemed a decree and is executable.", "relatedActs": ["Arbitration and Conciliation Act, 1996", "New York Convention on the Recognition and Enforcement of Foreign Arbitral Awards, 1958"] },
  { "term": "Interim Relief", "slug": "interim-relief", "category": "Arbitration", "shortDefinition": "Provisional measures of protection granted to preserve the status quo or secure assets pending the final resolution of a dispute.", "explanation": "In arbitration, interim relief may be sought from a court under Section 9 or from the tribunal under Section 17 of the Arbitration and Conciliation Act, 1996, and includes injunctions, asset freezes, and appointment of receivers. The choice of route depends on factors such as whether the tribunal is constituted and whether relief is needed against third parties.", "relatedActs": ["Arbitration and Conciliation Act, 1996", "Code of Civil Procedure, 1908"] },
  { "term": "Arbitration Agreement", "slug": "arbitration-agreement", "category": "Arbitration", "shortDefinition": "A written agreement by which parties undertake to submit present or future disputes arising out of a defined legal relationship to arbitration.", "explanation": "Section 7 of the Arbitration and Conciliation Act, 1996 requires the agreement to be in writing and treats it as separable from the underlying contract. A valid arbitration agreement is the foundation for invoking arbitration and for court support under Sections 8, 9, and 11.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "DIAC", "slug": "diac", "category": "Arbitration", "shortDefinition": "The Delhi International Arbitration Centre, an arbitral institution operating under the aegis of the Delhi High Court.", "explanation": "DIAC administers arbitrations under its own rules, providing case management, an empanelled pool of arbitrators, emergency arbitrator provisions, and expedited procedures. It is a common institutional choice for commercial disputes with a Delhi or North India nexus where court support may be sought from the Delhi High Court.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "MCIA", "slug": "mcia", "category": "Arbitration", "shortDefinition": "The Mumbai Centre for International Arbitration, a leading institution for international and domestic commercial arbitration in India.", "explanation": "Established in 2016, MCIA administers arbitrations under rules that draw on international models and include provisions for joinder, consolidation, emergency arbitration, and expedited procedure. It is frequently chosen for Mumbai-headquartered and international commercial disputes seated in India.", "relatedActs": ["Arbitration and Conciliation Act, 1996"] },
  { "term": "CIRP", "slug": "cirp", "category": "Insolvency", "shortDefinition": "The Corporate Insolvency Resolution Process, the time-bound mechanism under the IBC for resolving the insolvency of a corporate debtor.", "explanation": "Under the Insolvency and Bankruptcy Code, 2016, CIRP may be initiated by a financial creditor (Section 7), an operational creditor (Section 9), or the corporate debtor (Section 10). It involves appointment of a resolution professional, constitution of the committee of creditors, and consideration of resolution plans, and is required to be completed within the outer limit of 330 days including extensions.", "relatedActs": ["Insolvency and Bankruptcy Code, 2016"] },
  { "term": "Committee of Creditors", "slug": "committee-of-creditors", "category": "Insolvency", "shortDefinition": "The body of financial creditors that takes key commercial decisions during a corporate insolvency resolution process.", "explanation": "Under the Insolvency and Bankruptcy Code, 2016, the committee of creditors (CoC) is constituted by the resolution professional and votes on critical matters, including approval of a resolution plan, by the prescribed voting thresholds. The Supreme Court has emphasised that the commercial wisdom of the CoC is given primacy and limited judicial review.", "relatedActs": ["Insolvency and Bankruptcy Code, 2016"] },
  { "term": "Resolution Professional", "slug": "resolution-professional", "category": "Insolvency", "shortDefinition": "The licensed insolvency professional who manages the affairs of a corporate debtor and conducts the corporate insolvency resolution process.", "explanation": "Under the Insolvency and Bankruptcy Code, 2016, the resolution professional takes over management of the corporate debtor as a going concern, collates creditor claims, constitutes the committee of creditors, and invites and examines resolution plans. The professional must be registered with the Insolvency and Bankruptcy Board of India and act in accordance with the IBBI regulations.", "relatedActs": ["Insolvency and Bankruptcy Code, 2016"] },
  { "term": "Moratorium (IBC)", "slug": "moratorium-ibc", "category": "Insolvency", "shortDefinition": "The statutory standstill under Section 14 of the IBC that prohibits suits, recovery, and enforcement actions against a corporate debtor during the resolution process.", "explanation": "On admission of a CIRP, the adjudicating authority declares a moratorium under Section 14 of the Insolvency and Bankruptcy Code, 2016, barring institution or continuation of proceedings, transfer of assets, and enforcement of security interests. The moratorium protects the corporate debtor as a going concern and continues until the resolution process concludes.", "relatedActs": ["Insolvency and Bankruptcy Code, 2016"] },
  { "term": "Operational Creditor", "slug": "operational-creditor", "category": "Insolvency", "shortDefinition": "A creditor to whom an operational debt is owed, such as for goods or services supplied, including dues to suppliers, employees, and the government.", "explanation": "Under the Insolvency and Bankruptcy Code, 2016, an operational creditor may initiate CIRP under Section 9 after issuing a demand notice under Section 8, provided the debt is undisputed and meets the minimum default threshold. Operational creditors do not vote on the committee of creditors unless their dues meet prescribed proportions.", "relatedActs": ["Insolvency and Bankruptcy Code, 2016"] },
  { "term": "Financial Creditor", "slug": "financial-creditor", "category": "Insolvency", "shortDefinition": "A creditor to whom a financial debt is owed, typically arising from money borrowed against the payment of interest or similar financing arrangements.", "explanation": "Under the Insolvency and Bankruptcy Code, 2016, a financial creditor may initiate CIRP under Section 7 on proof of default. Financial creditors form the committee of creditors and exercise voting rights in proportion to the debt owed to them, giving them control over key resolution decisions.", "relatedActs": ["Insolvency and Bankruptcy Code, 2016"] },
  { "term": "SARFAESI Act", "slug": "sarfaesi-act", "category": "Banking & Recovery", "shortDefinition": "The 2002 law allowing secured creditors to enforce security interests and recover non-performing assets without court intervention.", "explanation": "The Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002 permits banks and financial institutions to issue a notice under Section 13(2) and take possession of secured assets under Section 13(4) once an account is classified as a non-performing asset. A borrower may challenge enforcement measures by filing an application under Section 17 before the Debt Recovery Tribunal.", "relatedActs": ["SARFAESI Act, 2002"] },
  { "term": "Debt Recovery Tribunal (DRT)", "slug": "debt-recovery-tribunal-drt", "category": "Banking & Recovery", "shortDefinition": "A specialised tribunal that adjudicates applications by banks and financial institutions for recovery of debts and hears challenges to SARFAESI enforcement.", "explanation": "Established under the Recovery of Debts Due to Banks and Financial Institutions Act, 1993, the DRT decides recovery applications above the prescribed monetary threshold and securitisation applications under Section 17 of the SARFAESI Act, 2002. Appeals from the DRT lie to the Debt Recovery Appellate Tribunal (DRAT).", "relatedActs": ["Recovery of Debts Due to Banks and Financial Institutions Act, 1993", "SARFAESI Act, 2002"] },
  { "term": "RERA", "slug": "rera", "category": "Real Estate", "shortDefinition": "The Real Estate (Regulation and Development) Act, 2016 and the regulatory authorities it establishes to protect homebuyers and bring transparency to the real estate sector.", "explanation": "RERA mandates registration of real estate projects and agents, escrow of project funds, and disclosure of project details with the State Real Estate Regulatory Authority. Allottees can seek remedies such as refund with interest, possession with interest, and compensation before the Authority, with appeals to the Real Estate Appellate Tribunal.", "relatedActs": ["Real Estate (Regulation and Development) Act, 2016"] },
  { "term": "Real Estate Appellate Tribunal", "slug": "real-estate-appellate-tribunal", "category": "Real Estate", "shortDefinition": "The appellate body that hears appeals against orders of a State Real Estate Regulatory Authority or adjudicating officer under RERA.", "explanation": "Constituted under the Real Estate (Regulation and Development) Act, 2016, the Real Estate Appellate Tribunal (REAT) hears appeals filed by aggrieved promoters or allottees within the prescribed period. A promoter appealing against an order to pay amounts is generally required to deposit a percentage of the amount due as a condition of appeal.", "relatedActs": ["Real Estate (Regulation and Development) Act, 2016"] },
  { "term": "Commercial Courts Act", "slug": "commercial-courts-act", "category": "Litigation", "shortDefinition": "The 2015 law establishing specialised commercial courts and divisions to adjudicate commercial disputes of a specified value in a time-bound manner.", "explanation": "The Commercial Courts Act, 2015 provides for commercial courts, commercial divisions of High Courts, and commercial appellate divisions to hear disputes of a Specified Value, and introduces case-management procedures and pre-institution mediation. It also governs the forum for arbitration-related applications above the specified value.", "relatedActs": ["Commercial Courts Act, 2015", "Code of Civil Procedure, 1908"] },
  { "term": "Section 18 MSMED Act", "slug": "section-18-msmed-act", "category": "Banking & Recovery", "shortDefinition": "The provision enabling a micro or small enterprise to refer a payment dispute to the Micro and Small Enterprises Facilitation Council for conciliation and arbitration.", "explanation": "Under Section 18 of the Micro, Small and Medium Enterprises Development Act, 2006, a supplier may approach the Facilitation Council, which first attempts conciliation and, on failure, conducts arbitration itself or refers the matter to an arbitral institution. The arbitration is treated as conducted under the Arbitration and Conciliation Act, 1996, and challenges to an award generally require a pre-deposit of seventy-five percent of the amount.", "relatedActs": ["Micro, Small and Medium Enterprises Development Act, 2006", "Arbitration and Conciliation Act, 1996"] },
];

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  "Arbitration",
  "Insolvency",
  "Banking & Recovery",
  "Real Estate",
  "Corporate",
  "Litigation",
];

/** Terms in a category, alphabetised. */
export function getGlossaryByCategory(category: GlossaryCategory): GlossaryTerm[] {
  return glossaryTerms
    .filter((t) => t.category === category)
    .sort((a, b) => a.term.localeCompare(b.term));
}

export function getGlossaryTermBySlug(slug: string): GlossaryTerm | undefined {
  return glossaryTerms.find((t) => t.slug === slug);
}

/** Every term slug — drives generateStaticParams for the /glossary/[slug] pages. */
export function getAllGlossarySlugs(): string[] {
  return glossaryTerms.map((t) => t.slug);
}

/**
 * Sibling terms for internal linking on a term page: same category first
 * (alphabetised, excluding the current term), topped up with other terms so
 * every page links out to a healthy set of related definitions.
 */
/**
 * Rotate the candidate list by the current item's position before slicing.
 *
 * A plain `.slice(0, limit)` on a fixed-order array always returns the same
 * head items, so entries near the tail are never surfaced and end up with no
 * inbound internal links at all — which is what put several of them in
 * Search Console's "Discovered – currently not indexed" with no referring
 * page. Rotating distributes the links evenly and is deterministic, which
 * static generation requires.
 */
function rotateFrom<T>(pool: T[], index: number, limit: number): T[] {
  if (pool.length === 0) return [];
  const start = ((index % pool.length) + pool.length) % pool.length;
  return [...pool.slice(start), ...pool.slice(0, start)].slice(0, limit);
}

export function getRelatedGlossaryTerms(
  slug: string,
  limit = 6
): GlossaryTerm[] {
  const current = getGlossaryTermBySlug(slug);
  if (!current) return [];
  const idx = glossaryTerms.findIndex((t) => t.slug === slug);
  const sameCategory = getGlossaryByCategory(current.category).filter(
    (t) => t.slug !== slug
  );
  if (sameCategory.length >= limit) return rotateFrom(sameCategory, idx, limit);
  const others = glossaryTerms.filter(
    (t) => t.slug !== slug && t.category !== current.category
  );
  return [
    ...sameCategory,
    ...rotateFrom(others, idx, limit - sameCategory.length),
  ].slice(0, limit);
}

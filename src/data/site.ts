/**
 * Central, typed site configuration.
 *
 * Phase 0 rule: only values that are safe to state live here. Business facts
 * that still need owner confirmation (phone, e-mail, opening hours, legal
 * operator, final domain) must NOT be added as if they were confirmed;
 * see ROADMAP.md sections 6 and 9.
 */
export const site = {
  name: 'Die Wunderkammer',
  locale: 'de-DE',
  lang: 'de',
  /**
   * The demo must stay out of search indexes until the owner confirms the
   * facts, photos/image rights and legal pages. Pages may only opt out of
   * noindex explicitly once that confirmation exists.
   */
  defaultNoIndex: true,
  address: 'Roßbachstraße 1, 88212 Ravensburg',
  claim: 'Jedes Stück ein Fundstück.',
} as const;

export const navItems = [
  { path: '/', label: 'Home' },
  { path: '/blumen-und-straeusse/', label: 'Blumen' },
  { path: '/hochzeitsfloristik/', label: 'Hochzeit' },
  { path: '/trauerfloristik/', label: 'Trauer' },
  { path: '/eventfloristik/', label: 'Events' },
  { path: '/pflanzen-und-accessoires/', label: 'Accessoires' },
  { path: '/ueber-uns/', label: 'Über uns' },
] as const;

export interface PlannedRoute {
  /** URL path with trailing slash, matching astro.config trailingSlash. */
  path: string;
  /** German navigation label (final wording is Phase 3). */
  label: string;
  /** Roadmap phase that implements the page. */
  phase: number;
}

/**
 * Planned information architecture from ROADMAP.md section 3.
 * This is a manifest for later phases — routes are NOT generated from it yet,
 * so no thin placeholder pages are published.
 */
export const plannedRoutes: PlannedRoute[] = [
  { path: '/', label: 'Home', phase: 5 },
  { path: '/blumen-und-straeusse/', label: 'Blumen & Sträuße', phase: 6 },
  { path: '/hochzeitsfloristik/', label: 'Hochzeitsfloristik', phase: 6 },
  { path: '/trauerfloristik/', label: 'Trauerfloristik', phase: 6 },
  { path: '/eventfloristik/', label: 'Eventfloristik', phase: 6 },
  { path: '/pflanzen-und-accessoires/', label: 'Pflanzen & Accessoires', phase: 6 },
  { path: '/ueber-uns/', label: 'Über uns', phase: 6 },
  { path: '/kontakt/', label: 'Kontakt', phase: 6 },
  { path: '/impressum/', label: 'Impressum (Muster)', phase: 7 },
  { path: '/datenschutz/', label: 'Datenschutz (Muster)', phase: 7 },
];

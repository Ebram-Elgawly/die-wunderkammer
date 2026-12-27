# Design System — Die Wunderkammer (Phase 1)

Technische Referenz. Implementierung: `src/styles/tokens.css`
(Custom Properties), Basis: `src/styles/global.css`.
Richtung: **Contemporary Wunderkammer** (`docs/BRAND-DIRECTION.md`).
Regel: Komponenten verwenden Tokens, keine hartcodierten Werte.

## 1. Farben

Primitives und semantische Rollen stehen in `tokens.css`
(`--color-*`). Verwendung:

- `--color-bg` Ivory: Standard-Seitenhintergrund.
- `--color-bg-raised` Paper: Karten, Panels, Formulare.
- `--color-bg-inverse` Deep Green: dunkle Sektionen, Footer;
  Text darauf `--color-text-inverse` (Ivory).
- `--color-bg-soft` Sage: ruhige Hervorhebungen, Auswahl.
- `--color-primary` Botanical: primäre Buttons, Links;
  Hover `--color-primary-hover`, Text `--color-on-primary`.
- `--color-accent` Clay: CTA-Akzent, Fokus, Link-Hover.
- `--color-accent-soft` Dusty Rose: nur Flächen/Akzente auf Dunkel.
- `--color-copper` / `--color-marigold`: nur große/grafische Elemente
  auf Hell (Kontrast < 4.5:1); Kupfer-Text immer `--color-copper-text`.
- `--color-border` Linien; `--color-border-strong` Eingabefelder/
  notwendige Abgrenzungen.
- Semantik: `--color-success|error|warning|info` — immer mit Icon/Text,
  nie Farbe allein.

## 2. Typografie

| Token | Wert | Einsatz |
|---|---|---|
| `--font-display` | Fraunces | Hero, große Statements |
| `--font-heading` | Fraunces | H1–H4 |
| `--font-body` / `--font-ui` | Manrope | Text, Navigation, Buttons |
| `--text-display` | clamp 2.75–5.5 rem | Hero |
| `--text-3xl` | clamp 2.125–3.5 rem | H1 |
| `--text-2xl` | clamp 1.625–2.25 rem | H2 |
| `--text-xl` | clamp 1.25–1.5 rem | H3, Lead |
| `--text-lg` | 1.125 rem | Lead-Absätze |
| `--text-base` | 1 rem | Fließtext (Minimum) |
| `--text-sm` / `--text-xs` | 0.875 / 0.75 rem | Meta, Labels |
| `--leading-*` | 1.05 / 1.15 / 1.65 / 1.4 | Display/Heading/Body/UI |
| `--tracking-*` | −0.02 / −0.01 / 0.14 em | Display/Heading/Eyebrow |

Gewichte: 400 Text, 500 UI, 600 Hervorhebung/Buttons, 700 selten.
Eyebrows: Manrope 600, `--text-xs`, uppercase, `--tracking-eyebrow`,
Farbe `--color-copper-text` oder `--color-accent`.
Fonts: OFL 1.1, Selbst-Hosting WOFF2 (latin + latin-ext) in späterer
Phase; keine externen Font-Requests.

## 3. Layout

- Container: `--container-narrow` 46 rem (Text), `-content` 72 rem,
  `-wide` 90 rem (editoriale Bildstrecken); Gutter `--space-gutter`.
- Raster: 4 Spalten mobil, 8 Tablet, 12 Desktop; `--grid-gap`.
- Breakpoints (Referenzwerte, Media Queries in rem):
  sm 40, md 48, lg 64, xl 80 rem.
- Sektionsabstand `--space-section`; Abstandsskala `--space-1..10`
  (4-px-Basis).
- Bild-Ratios: `--ratio-portrait` 4/5, `-editorial` 3/2,
  `-wide` 16/10, `-square` 1/1.
- Radius: sm/md/lg/pill + `--radius-arch` (Signatur-Bogenform).
- Schatten: `--shadow-sm|md|lg`, warm-grün getönt, sparsam.

## 4. Motion

`--duration-fast|base|slow` mit `--ease-out`. Nur opacity/transform,
keine Layout-Animationen, keine Dauerbewegung.
`prefers-reduced-motion` deaktiviert Übergänge (global.css).

## 5. Komponenten-Regeln (Bau ab Phase 4)

- **Buttons:** primär Botanical/Paper-Text, sekundär Outline
  Botanical, Akzent Clay nur für den wichtigsten CTA pro Ansicht;
  Höhe ≥ `--touch-target` (48 px), Radius pill oder md, Manrope 600,
  Hover = Farbwechsel + dezentes Anheben, Fokus = globaler Fokus-Ring,
  Disabled = reduzierte Deckkraft + `aria-disabled`/echtes `disabled`.
- **Links:** Botanical, unterstrichen im Fließtext
  (`text-underline-offset`), Hover Clay; externe Ziele kennzeichnen.
- **Cards:** Paper auf Ivory oder Ivory auf Deep, `--radius-lg`,
  `--shadow-sm`, Bild oben im Token-Ratio, Titel Fraunces,
  Meta Manrope `--text-sm` muted; ganze Karte nur verlinkt, wenn
  ein klares Ziel existiert (keine verschachtelten Links).
- **Bildcontainer:** festes Ratio (kein CLS), `object-fit: cover`,
  Arch-Radius für Signaturbilder, sonst `--radius-lg`;
  Alt-Text Pflicht, dekorative Bilder `alt=""`.
- **Navigation:** Manrope 500, aktive Seite mit Unterstrich + Gewicht
  (nicht nur Farbe), Mobile-Menü mit Fokusfalle und Escape (Phase 4).
- **Section Headings:** Eyebrow + Fraunces-Titel + optionaler Lead;
  linksbündig editorial, zentriert nur für ruhige Momente (Trauer).
- **Badges:** pill, Sage- oder Dusty-Fläche mit Deep-Text,
  `--text-xs` 600 uppercase; nie als einzige Informationsquelle.
- **Formulare:** Labels immer sichtbar, Felder Paper mit
  `--color-border-strong`, Fokus-Ring global, Fehler = Text + Icon +
  `--color-error`, Hilfe-/Fehlertexte per `aria-describedby`.
- **Footer:** Deep Green, Ivory-Text, klare Spalten, Rechtslinks
  (Impressum/Datenschutz) immer erreichbar.

## 6. Accessibility — geprüfte Kontraste (WCAG 2.2 AA)

Berechnet nach relativer Luminanz; Ziel ≥ 4.5:1 Text, ≥ 3:1 groß/UI.

| Paar | Verhältnis | Ergebnis |
|---|---|---|
| Ink auf Ivory | 14.29:1 | AAA |
| Ink auf Paper | 15.55:1 | AAA |
| Muted auf Ivory | 5.41:1 | AA |
| Botanical auf Ivory | 9.97:1 | AAA |
| Clay auf Ivory | 5.91:1 | AA |
| Berry auf Ivory | 8.29:1 | AAA |
| Copper-Text auf Ivory | 5.69:1 | AA |
| Ivory auf Deep Green | 13.54:1 | AAA |
| Paper auf Botanical | 10.85:1 | AAA |
| Dusty Rose auf Deep | 8.05:1 | AAA |
| Sage auf Deep | 11.58:1 | AAA |
| Success/Error/Warning/Info auf Ivory | 6.08–6.77:1 | AA |
| Copper/Marigold auf Ivory | 2.79 / 3.20:1 | nur groß/grafisch |
| Dusty Rose auf Ivory | 1.68:1 | verboten als Text |

Weitere Regeln: Fließtext ≥ 16 px, Zeilenlänge `--measure` (68ch),
Fokus 3 px Clay mit Offset, Touch-Ziele ≥ 48 px, semantische
Überschriftenfolge, Reduced Motion, keine Information nur über Farbe.

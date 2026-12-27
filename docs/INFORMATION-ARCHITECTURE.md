# Die Wunderkammer — Informationsarchitektur (Phase 3)

Stand: 27.12.2026. Planungsdokument — in dieser Phase werden keine Seiten,
Komponenten oder Formulare gebaut. Grundlage: `ROADMAP.md`,
`docs/BRAND-DIRECTION.md` (Direction B — Contemporary Wunderkammer),
`docs/DESIGN-SYSTEM.md`, `docs/IMAGE-ASSETS.md`.

Leitidee: **„Jedes Stück ein Fundstück.“** Die Website ist eine kuratierte
Entdeckungskammer für Floristik, Pflanzen, Wohnaccessoires, Lifestyle-Produkte
und Geschenkideen — kein generischer Blumenladen und kein Online-Shop.

## 1. Sitemap (final)

| # | Seite | Route | Zweck in einem Satz |
|---|---|---|---|
| 1 | Home | `/` | Markenwelt öffnen, Angebot verständlich machen, zu Bereichen und Kontakt führen |
| 2 | Blumen & Sträuße | `/blumen-und-straeusse/` | Floristische Gestaltung und individuelle Blumenwünsche |
| 3 | Hochzeitsfloristik | `/hochzeitsfloristik/` | Brautstrauß und florale Gestaltung für Hochzeiten |
| 4 | Trauerfloristik | `/trauerfloristik/` | Ruhige, würdevolle florale Begleitung |
| 5 | Eventfloristik | `/eventfloristik/` | Florale Gestaltung für Veranstaltungen |
| 6 | Pflanzen & Accessoires | `/pflanzen-und-accessoires/` | Pflanzen, Wohnaccessoires, Lifestyle und Geschenkideen |
| 7 | Über uns | `/ueber-uns/` | Haltung und Idee der Wunderkammer |
| 8 | Kontakt | `/kontakt/` | Adresse, Anfahrt und bestätigte Kontaktwege |
| 9 | Impressum (Muster) | `/impressum/` | Rechtliches Muster, nicht veröffentlichungsreif |
| 10 | Datenschutz (Muster) | `/datenschutz/` | Rechtliches Muster, nicht veröffentlichungsreif |

Bewusste Entscheidungen:

- **Keine eigene Galerie-Seite.** Die 16 KI-Bilder sind kuratiert in die
  Themenseiten eingebettet; eine separate Galerie würde dieselben Motive
  wiederholen und die Seiten dünner machen. Falls später echte Arbeitsfotos
  mit Rechten vorliegen, kann eine Galerie ergänzt werden.
- **Keine Shop-/Bestellseite.** Online-Shop, Lieferung und verbindliche
  Online-Bestellung sind nicht bestätigt (siehe `CONTENT-VERIFICATION.md`).
- **Keine getrennte „Geschenke“-Seite.** Geschenkideen sind Teil von
  Pflanzen & Accessoires und der Home-Editorial-Strecke.
- Trauerfloristik bleibt eine eigene, ruhige Seite — sie wird nicht in
  Marketing-Strecken der Home-Seite laut beworben, ist aber über Navigation
  und Footer direkt erreichbar.

## 2. Navigation

### Hauptnavigation (Desktop)

Reihenfolge nach Besucherabsicht, kurze Labels, volle Seitentitel bleiben in
H1/Title:

`Home · Blumen · Hochzeit · Trauer · Events · Accessoires · Über uns · Kontakt`

- „Kontakt“ steht zuletzt und wird als ruhiger CTA-Button abgesetzt
  (Design-System: Button-Regeln), nicht als lauter Werbe-Button.
- Aktiver Zustand: Unterstrich/Punkt in Clay plus `aria-current="page"` —
  nie nur über Farbe.
- Kein Dropdown: acht flache Ziele sind auf Desktop direkt sichtbar und
  tastaturfreundlich.

### Mobile Navigation

- Logo/Wortmarke links, Menü-Button rechts (Touch-Ziel ≥ 48 px,
  `aria-expanded`, `aria-controls`).
- Menü als ruhiges Vollbild-/Sheet-Panel in Deep Green mit großen
  Fraunces-Labels in derselben Reihenfolge; „Kontakt“ zusätzlich als
  Button am Ende.
- Schließen über Button und Escape; Fokus bleibt im Panel, kehrt danach
  zum Menü-Button zurück; Hintergrund-Scroll gesperrt, solange offen.
- Kein Telefon-CTA im mobilen Header, solange die Nummer nicht bestätigt
  ist. Nach Bestätigung kann ein dezentes „Anrufen“ ergänzt werden.

### Footer

Drei ruhige Spalten plus Rechtszeile:

1. **Die Wunderkammer** — ein Satz zur Idee („Floristik, Pflanzen und
   ausgewählte Stücke zum Entdecken — in Ravensburg.“) und Adresse
   Roßbachstraße 1, 88212 Ravensburg.
2. **Entdecken** — Blumen & Sträuße, Hochzeitsfloristik, Trauerfloristik,
   Eventfloristik, Pflanzen & Accessoires, Über uns.
3. **Kontakt** — Link zu `/kontakt/`, Öffnungszeiten nur nach Bestätigung,
   Telefon/E-Mail nur nach Bestätigung.
4. Rechtszeile: Impressum · Datenschutz · © Jahr Die Wunderkammer.
   Solange Muster: sichtbarer Demo-Hinweis statt echter Rechtsdaten.

## 3. Seiten: Zweck, Publikum, Botschaft, CTA, Bilder

### Home `/`
- **Ziel:** In Sekunden verständlich machen, was die Wunderkammer ist, und
  Besucher in ihren Bereich führen.
- **Publikum:** Alle Segmente; Erstbesucher aus Suche, Instagram, Empfehlung.
- **Bedürfnis:** „Ist das der richtige Laden für mein Anliegen?“
- **Botschaft:** Floristik- und Lifestylegeschäft zum Entdecken.
- **Inhalt:** Hero, Marken-Einführung, Bereichs-Karten (Blumen, Hochzeit,
  Events, Accessoires), Editorial-Strecke „Fundstücke“, Pflanzen/Geschenke,
  Über-uns-Teaser, Kontakt-Abschluss. Trauer nur als ruhiger Textlink im
  Bereichsbereich, keine laute Karte.
- **CTA primär:** „Bereiche entdecken“ (Anker) bzw. „Kontakt aufnehmen“.
  **Sekundär:** „Route planen“ (externer Kartenlink, erst nach Prüfung).
- **Bilder:** `hero/hero-signature-still-life.svg` (Desktop),
  `hero/hero-arch-portrait.svg` (Mobil), Bereichsbilder siehe Content-Doku,
  `atmosphere/botanical-shadow-divider.svg` als Trenner.

### Blumen & Sträuße `/blumen-und-straeusse/`
- **Ziel:** Individuelle Blumenwünsche in eine Anfrage/Visite verwandeln.
- **Publikum:** Alltagskäufer, Schenkende, Anlasskäufer.
- **Bedürfnis:** Stil sehen, Ablauf verstehen, Kontakt finden.
- **Botschaft:** Sträuße und Arrangements mit Handschrift, persönlich
  abgestimmt.
- **CTA primär:** „Individuelle Anfrage senden“ → `/kontakt/`.
  **Sekundär:** „Im Geschäft vorbeischauen“.
- **Bilder:** `flowers/bouquet-on-linen.svg`,
  `flowers/bud-vases-exhibits.svg`, `flowers/dahlia-detail.svg`.

### Hochzeitsfloristik `/hochzeitsfloristik/`
- **Ziel:** Brautpaare zu einer persönlichen Anfrage führen.
- **Publikum:** Brautpaare und Trauzeugen in Ravensburg/Umgebung.
- **Bedürfnis:** Stil, Vertrauen, nächster Schritt ohne Preisdruck.
- **Botschaft:** „Ihr Tag. Ihre Blumen. Ihre Geschichte.“
- **CTA primär:** „Hochzeitsanfrage senden“ → `/kontakt/`.
- **Bilder:** `wedding/bridal-bouquet-linen.svg`,
  `wedding/wedding-table-runner.svg`.

### Trauerfloristik `/trauerfloristik/`
- **Ziel:** In einer schweren Situation schnell und würdevoll helfen.
- **Publikum:** Angehörige, oft unter Zeitdruck.
- **Bedürfnis:** Ruhe, Klarheit, direkter Kontaktweg.
- **Botschaft:** „Wenn Worte fehlen, sprechen Blumen.“
- **CTA primär:** „Kontakt aufnehmen“ (ruhig, ohne Verkaufsdruck).
- **Bilder:** `sympathy/quiet-arrangement-stone.svg`,
  `sympathy/single-stem-vase.svg`.

### Eventfloristik `/eventfloristik/`
- **Ziel:** Veranstaltungsanfragen qualifizieren, ohne unbestätigte
  Leistungen zu versprechen.
- **Publikum:** Private und geschäftliche Veranstalter.
- **Bedürfnis:** Bildsprache und Rahmen der Zusammenarbeit verstehen.
- **Botschaft:** Florale Szenen, die einen Raum verändern.
- **CTA primär:** „Eventanfrage senden“ → `/kontakt/`.
- **Bilder:** `events/event-table-installation.svg`,
  `events/event-place-setting.svg`.

### Pflanzen & Accessoires `/pflanzen-und-accessoires/`
- **Ziel:** Entdeckungs- und Geschenkbesuche auslösen.
- **Publikum:** Lifestyle- und Geschenkkäufer, Pflanzenliebhaber.
- **Bedürfnis:** Inspiration und Grund, vorbeizukommen.
- **Botschaft:** Ausgewählte Stücke, die man nicht überall findet.
- **CTA primär:** „Im Geschäft vorbeischauen“ → `/kontakt/`.
- **Bilder:** `plants-accessories/plant-terracotta-plinth.svg`,
  `plants-accessories/gift-still-life.svg`,
  `plants-accessories/vase-collection.svg`.

### Über uns `/ueber-uns/`
- **Ziel:** Vertrauen über Haltung statt erfundener Geschichte.
- **Publikum:** Alle, die vor Anfrage/Besuch mehr wissen wollen.
- **Botschaft:** Warum es die Wunderkammer gibt und wie sie auswählt.
- **CTA primär:** „Kontakt aufnehmen“. **Sekundär:** „Bereiche entdecken“.
- **Bilder:** `atmosphere/material-flat-lay.svg`,
  `atmosphere/botanical-shadow-divider.svg`.
- **Regel:** Keine Gründungsstory, kein Inhabername, kein Team, solange
  nicht bestätigt.

### Kontakt `/kontakt/`
- **Ziel:** Jeden Kontaktwunsch ohne Reibung ans Ziel bringen.
- **Publikum:** Entschiedene Besucher aller Segmente.
- **Inhalt:** Adresse, Anfahrt/Route, bestätigte Kontaktwege,
  Öffnungszeiten nur nach Bestätigung, Anfrage-Hinweise je Anlass
  (Hochzeit/Event/Trauer/Blumen) als Auswahlhilfe.
- **CTA primär:** je nach bestätigtem Kanal „Anrufen“, „E-Mail schreiben“
  oder Formular (nur mit Backend/Empfänger und Datenschutz, siehe unten).
- **Bilder:** `atmosphere/botanical-shadow-divider.svg` als ruhiger Kopf
  oder kein Bild — Kontakt darf funktional bleiben.

### Impressum / Datenschutz (Muster)
- Nur Demo-Muster mit Platzhaltern (Phase 7), `noindex` bis zur echten
  rechtlichen Freigabe. Kein Inhalt aus dieser Phase wird als Rechtstext
  übernommen.

## 4. User Journeys

1. **Alltag/Geschenk:** Suche „Blumen Ravensburg“ oder Instagram → Home →
   Blumen bzw. Accessoires → Kontakt/Route → Besuch.
2. **Hochzeit:** Suche „Hochzeitsfloristik Ravensburg“ → Hochzeitsseite →
   Stil und Ablauf → Anfrage über Kontakt (mit Termin/Ort als
   Formular-Hinweis, falls Formular später kommt).
3. **Trauer:** Suche oder Empfehlung → Trauerseite direkt → ruhiger
   Kontakt-CTA → persönliches Gespräch. Kein Umweg über Marketing-Seiten.
4. **Event:** Home oder Suche → Eventseite → Anfrage mit Rahmenbedingungen.
5. **Entdecken:** Social/Altstadt-Laufkundschaft → Home → Accessoires →
   Besuch im Geschäft.

Jede Themenseite endet mit demselben ruhigen Kontakt-Abschluss (Adresse +
CTA), damit kein Journey in einer Sackgasse endet.

## 5. Interne Verlinkung

- Home verlinkt jeden Bereich genau einmal prominent (Karte) plus
  Textlinks im Editorial-Teil.
- Themenseiten verlinken quer nur, wo es inhaltlich trägt:
  Blumen ↔ Accessoires (Geschenk), Hochzeit ↔ Events (Feier),
  Über uns → alle Bereiche, Kontakt ← alle Seiten.
- Ankertexte beschreibend („Hochzeitsfloristik in Ravensburg“), nie
  „hier klicken“.
- Breadcrumbs nur, falls Phase 4 sie ohne visuelle Unruhe trägt; flache
  IA braucht sie nicht zwingend.

## 6. Kontakt- und Formular-Flow (Planung)

- Bis zur Bestätigung von Telefon/E-Mail: CTAs führen auf `/kontakt/`,
  dort stehen Adresse und Route; Telefon/E-Mail erscheinen erst nach
  Inhaber-Bestätigung (`[ZU BESTÄTIGEN]`, siehe Content-Verification).
- Ein Kontaktformular wird nur gebaut, wenn Empfänger/Backend feststehen:
  Felder Name, E-Mail oder Telefon, Anlass (Auswahl), Nachricht,
  Datenschutz-Hinweis mit Link, Spam-Schutz ohne Tracking (z. B.
  Honeypot/Zeitprüfung), Erfolg-/Fehlertexte auf Deutsch, keine Speicherung
  über den Versand hinaus ohne Grundlage. Bis dahin kein Formular, das
  Versand vortäuscht.
- WhatsApp nur bei bestätigtem offiziellem Geschäftskonto.
- Route: externer Kartenlink (kein Embed ohne Einwilligung), Zieladresse
  Roßbachstraße 1, 88212 Ravensburg.

## 7. Bildverwendung (Phase-2-Bibliothek)

- Alle 16 Bilder sind KI-generiertes visuelles Konzept, keine echten
  Laden-/Team-/Kundenfotos und keine Verfügbarkeitsbehauptung.
- Ablage aktuell: WebP in SVG-Containern unter `public/images/**.svg`
  (GitHub-Connector überträgt nur UTF-8). Vor Launch: WebP 1:1 extrahieren
  und als `.webp` ablegen, Pfade/Alt-Texte aus `docs/IMAGE-ASSETS.md`
  übernehmen, responsive Varianten in Phase 8 erzeugen. In Phase 3 werden
  keine Assets verändert.
- Crop-Regeln: Hero Desktop 1.60:1 mit Negativfläche links für Text,
  Hero Mobil 0.80:1 Arch, Karten 1.50:1 oder 1.00:1, Detail/Portrait
  0.80:1. Alt-Texte stehen in `docs/WEBSITE-CONTENT.md` je Abschnitt.

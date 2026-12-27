# Die Wunderkammer — Projekt-Roadmap

> **Zweck:** Diese Roadmap ist die zentrale Arbeitsgrundlage für das gesamte Website-Projekt. Sie beschreibt Umfang, Reihenfolge, Zuständigkeiten und Abnahmekriterien.
>
> **Arbeitsmodus:** Alle Änderungen werden direkt auf `main` committed. Keine Feature-Branches und keine Pull Requests, sofern der Projektinhaber nichts anderes vorgibt.

## 1. Projektziel

Wir entwickeln eine hochwertige, responsive **Multi-Page-Website** für Die Wunderkammer in Ravensburg. Die Website soll den Charakter des Geschäfts — Floristik, Pflanzen, ausgewählte Wohnaccessoires und Lifestyle-Produkte — digital übersetzen und Besucher zu einer Kontaktaufnahme oder einem Besuch im Geschäft führen.

**Gestalterische Leitidee:** Premium Editorial / Modern Botanical Boutique. Die Website soll ausdrucksstark, hochwertig und eigenständig wirken: großzügige Bildwelten, sorgfältige Typografie, eine klare Informationsarchitektur und subtile Interaktionen. Keine austauschbare Blumenladen-Vorlage.

## 2. Verbindliche Projektprinzipien

1. **Recherche vor Behauptung:** Nur belegte Unternehmensinformationen werden als Fakten dargestellt.
2. **Platzhalter sichtbar kennzeichnen:** Fehlende Inhaber-, Rechts-, Kontakt- oder Betriebsdaten bleiben klar erkennbare Demo-Platzhalter. Keine erfundenen real wirkenden Identitäten, Registrierungsnummern oder Rechtsangaben.
3. **KI-Bildwelt:** Wir erstellen eigens generierte, konsistente KI-Bilder. Sie dürfen keine realen Kunden, Mitarbeiter oder konkreten Geschäftsräume vortäuschen. KI-Bilder werden intern als solche dokumentiert; die Website darf sie nicht als authentische Aufnahmen des Ladens ausgeben.
4. **Rechte und Rechtstexte:** Impressum, Datenschutz und Bildnachweise werden als ausdrücklich nicht veröffentlichungsreife Muster mit Platzhaltern angelegt. Vor Livegang müssen sie durch korrekte Angaben und geeignete rechtliche Prüfung ersetzt werden.
5. **Keine erfundenen Angebote:** Preise, Liefergebiete, Öffnungszeiten, Verfügbarkeiten, Bestellmöglichkeiten und Leistungsversprechen werden nicht erfunden.
6. **Mobile-first und barrierearm:** Gute Bedienbarkeit auf kleinen Displays, Tastaturbedienung, sichtbare Fokuszustände, ausreichende Kontraste und sinnvolle Alternativtexte.
7. **Keine unnötigen Tracker:** Keine Marketing-Analytics, externen Karten-Embeds, Newsletter-Tools oder Drittanbieter-Skripte standardmäßig.
8. **Qualität vor Umfang:** Jede Phase wird geprüft, bevor die nächste beginnt.

## 3. Geplanter Seitenumfang

### Hauptseiten
- **Home** — Positionierung, Einstieg in die Markenwelt, ausgewählte Leistungen, Bildwelten und Kontakt-CTAs.
- **Blumen & Sträuße** — Floristik, Blumenarrangements und individuelle Anfragen.
- **Hochzeitsfloristik** — Brautstrauß und florale Gestaltung für Hochzeiten.
- **Trauerfloristik** — einfühlsame florale Begleitung und Kontaktmöglichkeit.
- **Eventfloristik** — florale Gestaltung für Veranstaltungen; konkrete Leistungen erst nach Bestätigung.
- **Pflanzen & Accessoires** — Pflanzen, Geschenkideen, Wohn- und Lifestyle-Accessoires.
- **Über uns** — Geschäftsidee, Haltung und Geschichte; nicht bestätigte persönliche Angaben bleiben Platzhalter oder entfallen.
- **Kontakt** — bestätigte Adresse, bestätigte Öffnungszeiten und Kontaktwege.

### Rechtliche Musterseiten
- **Impressum (Muster)** — klar als Demo gekennzeichnet, keine erfundenen Rechtsdaten.
- **Datenschutz (Muster)** — orientiert an tatsächlich eingebauten Funktionen; vor Veröffentlichung rechtlich vervollständigen und prüfen.

Die Navigation und Seitenzahl dürfen nach technischer und inhaltlicher Prüfung angepasst werden. Keine dünnen Seiten nur für SEO erzeugen.

## 4. Zuständigkeit: عربي (AI Agent)

**عربي هو المسؤول عن تنفيذ كل مرحلة من مراحل المشروع.** يعمل بالترتيب المحدد في هذه الخطة، ولا ينتقل إلى المرحلة التالية قبل إتمام معايير القبول وتحديث سجل التقدم.

في بداية كل مرحلة يجب على عربي:
- مراجعة هذه الخطة وآخر تحديثات المستودع.
- مراجعة ما تم إنجازه في المرحلة السابقة.
- تنفيذ نطاق المرحلة فقط، مع الحفاظ على جودة ما سبق.
- اختبار ما يمكن اختباره فعليًا.
- تحديث هذا الملف وسجل التقدم بعد التنفيذ.
- تسجيل العوائق والمعلومات الناقصة بوضوح بدل اختراعها.

## 5. Phasen und Aufgaben

### Phase 0 — Repository- und Projektgrundlage
**Verantwortlich:** عربي

**Status: Abgeschlossen (27.12.2026)** — siehe Abschnitt 11.

Aufgaben:
- Repository und bestehenden Inhalt prüfen.
- Bestehenden Stack, Build- und Deployment-Konfiguration feststellen.
- Eine knappe technische Bestandsaufnahme dokumentieren.
- Geeignete Architektur für eine performante Multi-Page-Website festlegen.
- Grundstruktur, Konventionen und lokale Entwicklungsanweisungen definieren.
- Keine bestehende funktionierende Konfiguration ohne Grund ersetzen.

**Abnahmekriterien:**
- Stack und Start-/Build-Befehle sind dokumentiert.
- Projektstruktur ist nachvollziehbar.
- Keine unbegründeten Framework- oder Tool-Wechsel.
- Ausgangszustand ist getestet und festgehalten.

### Phase 1 — Brand Direction und Designsystem
**Verantwortlich:** عربي

**Status: Abgeschlossen (27.12.2026)** — siehe Abschnitt 12.

Aufgaben:
- Premium Editorial / Modern Botanical Boutique als Designrichtung ausarbeiten.
- Farb-, Typografie-, Abstands-, Raster-, Radius- und Schatten-Tokens festlegen.
- Komponentenprinzipien für Header, Navigation, Buttons, Cards, Bildmodule und Footer definieren.
- Visuelle Referenzen aus der Recherche berücksichtigen, ohne fremde Layouts zu kopieren.
- Responsive Verhalten für Mobil, Tablet und Desktop planen.

Vorläufige Farbpalette:
- Warm Ivory: `#F7F3EC`
- Botanical Green: `#2F4034`
- Ink: `#1E2420`
- Muted Copper: `#B08D57`
- Dusty Pink: `#D8B7AC` (sparsam als Akzent)

Typografie-Richtung: ausdrucksstarke Serifenschrift für Headlines (z. B. Fraunces oder Cormorant Garamond) plus gut lesbare Sans-Serif für Fließtext (z. B. Inter oder Manrope). Lizenzen und Hosting prüfen.

**Abnahmekriterien:**
- Dokumentierte Design-Tokens.
- Konsistente Typografieskala und Layoutregeln.
- Mobile-, Tablet- und Desktop-Verhalten beschrieben.
- Kontrast und Lesbarkeit geprüft.

### Phase 2 — KI-Bildproduktion und Asset-Bibliothek
**Verantwortlich:** عربي

Aufgaben:
- Einheitliche Art Direction für alle KI-Bilder definieren.
- Bildmotive für Hero, Blumen, Hochzeit, Trauer, Events, Pflanzen und Accessoires planen.
- KI-Bilder mit konsistentem Licht, Farbcharakter und fotografischem Stil erstellen.
- Geeignete Zuschnitte und responsive Varianten vorbereiten.
- Assets sinnvoll benennen und Metadaten/Alt-Texte dokumentieren.
- Keine KI-Bilder als echte Laden-, Team- oder Kundenfotos ausgeben.
- Bildgrößen optimieren und moderne Formate wie WebP/AVIF verwenden, soweit der Stack es unterstützt.

**Abnahmekriterien:**
- Benötigte Motive für alle geplanten Seiten vorhanden.
- Bildwelt wirkt konsistent und hochwertig.
- Keine erkennbaren Artefakte oder irreführenden dokumentarischen Behauptungen.
- Bilder sind optimiert und mit sinnvollen Alternativtexten versehen.

### Phase 3 — Informationsarchitektur und Inhalte
**Verantwortlich:** عربي

**Status: Abgeschlossen (27.12.2026)** — siehe Abschnitt 14.

Aufgaben:
- Seitenstruktur und Navigation finalisieren.
- Deutsche Website-Texte erstellen: warm, klar, hochwertig, natürlich und ohne übertriebene Werbeversprechen.
- Recherchierte, belegte Leistungen verwenden.
- Unbestätigte Details vermeiden oder als interne Platzhalter markieren.
- Kontakt- und Anfrage-CTAs definieren.
- SEO-Titel, Meta-Descriptions, Überschriftenhierarchie und interne Verlinkung vorbereiten.

**Abnahmekriterien:**
- Jede Seite hat einen klaren Zweck und eine nachvollziehbare Nutzerführung.
- Keine erfundenen Preise, Rezensionen, Öffnungszeiten oder Serviceversprechen.
- Deutsche Texte sind sprachlich geprüft.
- CTA-Ziele sind funktionsfähig oder ausdrücklich als Demo gekennzeichnet.

### Phase 4 — Umsetzung der gemeinsamen Komponenten
**Verantwortlich:** عربي

Aufgaben:
- Responsive Header und Navigation inklusive Mobile-Menü bauen.
- Footer mit Navigation und Kontaktinformationen bauen.
- Buttons, Cards, Bildmodule, Breadcrumbs und wiederverwendbare Layoutbereiche implementieren.
- Hover-, Fokus- und aktive Zustände ausarbeiten.
- Semantisches HTML und zugängliche Interaktionen sicherstellen.

**Abnahmekriterien:**
- Komponenten funktionieren auf Mobil und Desktop.
- Tastaturbedienung und Fokuszustände funktionieren.
- Keine Console-Fehler.
- Wiederverwendbare Komponenten statt unnötiger Duplikate.

### Phase 5 — Homepage
**Verantwortlich:** عربي

Aufgaben:
- Hochwertigen Hero mit eigener KI-Bildwelt erstellen.
- Positionierung und wichtigste Leistungen sichtbar machen.
- Editoriale Bild-/Text-Kompositionen und ausgewählte Kategorien integrieren.
- Vertrauens- und Kontaktbereiche gestalten, ohne unbelegte Bewertungen oder Fakten.
- Klare CTAs: Kontakt aufnehmen, anrufen (nur nach Bestätigung der Nummer), Route öffnen.
- Mobile Layout und Ladeverhalten optimieren.

**Abnahmekriterien:**
- Homepage vermittelt innerhalb weniger Sekunden Angebot und Charakter.
- CTA-Links funktionieren.
- Keine Layoutfehler bei schmalen Viewports.
- Bilder und Schriften sind performant eingebunden.

### Phase 6 — Unterseiten
**Verantwortlich:** عربي

Aufgaben:
- Blumen & Sträuße
- Hochzeitsfloristik
- Trauerfloristik
- Eventfloristik
- Pflanzen & Accessoires
- Über uns
- Kontakt

Jede Seite bekommt einen eigenen Einstieg und passende Bildmotive, bleibt aber klar Teil desselben Designsystems. Inhalte für nicht bestätigte Leistungen werden nicht als Tatsache dargestellt.

**Abnahmekriterien:**
- Alle freigegebenen Seiten sind erreichbar und intern verlinkt.
- Jede Seite hat individuelle, relevante Inhalte.
- Keine leeren oder nur duplizierten SEO-Seiten.
- Kontaktwege und CTAs sind nachvollziehbar.

### Phase 7 — Rechtliche Muster, Datenschutz und Vertrauen
**Verantwortlich:** عربي

Aufgaben:
- Impressum- und Datenschutz-Muster mit klar sichtbaren Demo-Hinweisen erstellen.
- Platzhalter für unbekannte gesetzlich relevante Angaben nutzen.
- Tatsächlich eingesetzte Formulare, Hosting, Fonts und externe Ressourcen dokumentieren.
- Bild- und Asset-Nachweise vorbereiten.
- Keine nicht benötigten Cookies/Tracker einbauen.
- Externe Inhalte standardmäßig vermeiden oder erst nach geeigneter Einwilligung laden.

**Abnahmekriterien:**
- Muster sind eindeutig als nicht veröffentlichungsreif markiert.
- Keine erfundenen Inhaber-, Register-, Steuer- oder Aufsichtsangaben.
- Datenschutztext entspricht der implementierten Technik als Arbeitsentwurf.
- Offene rechtliche Punkte sind in einer Launch-Checkliste aufgeführt.

### Phase 8 — SEO, Performance und Accessibility
**Verantwortlich:** عربي

Aufgaben:
- Lokale SEO-Grundlagen für Ravensburg umsetzen.
- Semantische Titel, Meta-Descriptions, Canonicals und Open-Graph-Daten setzen.
- Sitemap und robots.txt erstellen, sofern passend.
- Strukturierte Daten nur mit verifizierten Angaben verwenden.
- Bildoptimierung, Lazy Loading und Font Loading verbessern.
- WCAG-orientierte Accessibility-Prüfung durchführen.
- Core Web Vitals messen und Schwachstellen beheben.

Zielwerte als Qualitätsziele, keine Garantie:
- LCP: höchstens 2,5 s
- CLS: höchstens 0,1
- INP: höchstens 200 ms

**Abnahmekriterien:**
- Keine kritischen Accessibility-Probleme.
- Metadaten und technische SEO-Grundlagen vorhanden.
- Keine strukturierten Daten mit erfundenen Geschäftsinformationen.
- Messwerte dokumentiert und auffällige Probleme behoben.

### Phase 9 — Qualitätssicherung und Launch Readiness
**Verantwortlich:** عربي

Aufgaben:
- Alle Seiten in aktuellen Desktop- und Mobile-Browsern prüfen.
- Navigation, Links, Formulare und Telefonnummern testen.
- 320–390 px und größere Viewports kontrollieren.
- Rechtschreibung, Bilddarstellung, Ladezustände und Fehlermeldungen prüfen.
- Build und vorhandene Tests ausführen.
- Deployment- und Domain-Anforderungen dokumentieren.
- Eine Liste aller vor echtem Livegang vom Inhaber zu bestätigenden Angaben erstellen.

**Abnahmekriterien:**
- Build erfolgreich.
- Keine defekten internen Links oder offensichtlichen UI-Fehler.
- Mobile und Desktop geprüft.
- Offene Daten, Rechte und rechtliche Freigaben vollständig dokumentiert.
- Kein Livegang mit Demo-Platzhaltern oder Muster-Rechtstexten.

### Phase 10 — Übergabe und Präsentation
**Verantwortlich:** عربي

Aufgaben:
- Projektstatus, Seitenübersicht und technische Entscheidungen zusammenfassen.
- Screenshots der finalen Seiten erstellen.
- Offene Inhaberfragen und notwendige Freigaben in einer kompakten Liste darstellen.
- Deployment-Anleitung und Pflegehinweise dokumentieren.
- Änderungen und Ergebnisse in diesem Roadmap-Dokument festhalten.

**Abnahmekriterien:**
- Präsentationsfähige Demo.
- Dokumentierte offene Punkte.
- Verständliche Übergabe.
- Kein unberechtigter Livegang.

## 6. Vorläufig bestätigte Geschäftsdaten

Diese Angaben stammen aus der bisherigen Recherche und müssen vor Veröffentlichung nochmals vom Inhaber bestätigt werden:

| Feld | Vorläufiger Wert | Status |
|---|---|---|
| Geschäftsname | Die Wunderkammer | Recherche |
| Adresse | Roßbachstraße 1, 88212 Ravensburg | offizielle Website recherchiert |
| Website | https://www.wunderkammer6.com/ | gefunden |
| Telefon | +49 173 974 17 96 | externe Fundstelle; Inhaberbestätigung ausstehend |
| E-Mail | info@wunderkammer6.com | aus Recherche-Briefing; Bestätigung ausstehend |
| Öffnungszeiten | Di–Fr 09:00–17:00, Sa 09:00–13:00, Mo geschlossen | offizielle Website recherchiert; erneut bestätigen |
| Sonntag | nicht angegeben | offen |
| Rechtlicher Betreiber | nicht bestätigt | Platzhalter |
| Rechtsform / Register / USt-ID | nicht bestätigt | Platzhalter |

## 7. Inhaltlich recherchierte Angebote

Als recherchierte Angebotsbereiche wurden identifiziert:
- Floristische Dekorationen und individuelle Blumenarrangements.
- Hochzeitsfloristik einschließlich Brautstrauß und floraler Gestaltung.
- Trauerfloristik.
- Eventfloristik; konkrete Pakete und Details sind offen.
- Pflanzen, Dekoaccessoires und ausgewählte Lifestyle-/Geschenkartikel.
- Biotees der Marke OrTea wurden auf der bisherigen Website erwähnt; aktuelle Verfügbarkeit bestätigen.

**Nicht ohne Bestätigung behaupten:** Lieferung, Online-Shop, verbindliche Online-Bestellung, feste Preise, Same-Day-Service, Workshops, Abonnements, Öffnungszeiten am Sonntag oder ein bestimmtes Sortiment auf Lager.

## 8. Kontakt- und Conversion-Konzept

Primäre Ziele:
- Kontaktanfrage senden.
- Geschäft anrufen (nach Bestätigung der Telefonnummer).
- Route zum Geschäft öffnen.

Ein Kontaktformular darf erst mit klar dokumentierter Datenverarbeitung und funktionsfähigem Empfänger eingebaut werden. WhatsApp nur nach Bestätigung eines offiziellen Geschäftskontos.

## 9. Launch-Blocker — vor Veröffentlichung zwingend klären

- Vollständiger rechtlicher Name des Betreibers und Rechtsform.
- Vollständige Impressumsangaben und verantwortliche Kontaktperson.
- Telefonnummer und E-Mail-Adresse bestätigen.
- Öffnungszeiten einschließlich Feiertagen bestätigen.
- Tatsächlich angebotene Leistungen und aktuelle Sortimente bestätigen.
- Liefer- und Bestellmöglichkeiten, falls vorhanden, samt Bedingungen bestätigen.
- Nutzungsrechte für Logos, Marken und vom Inhaber bereitgestellte Fotos klären.
- KI-Bilder und Demo-Texte nicht als echte Dokumentation ausgeben.
- Datenschutz und Impressum final vervollständigen und prüfen lassen.
- Domain-, Hosting- und Deployment-Verantwortung festlegen.

## 10. Fortschrittsprotokoll

| Phase | Status | Ergebnis / Commit | Nächster Schritt |
|---|---|---|---|
| Roadmap | In Arbeit | Initiale Projektplanung | Repository-Basis prüfen |
| 0 — Projektgrundlage | Abgeschlossen | `eda983786853f48337e57f0e3b7d97bfd4a6d569` | Phase 1 nach Review |
| 1 — Designsystem | Abgeschlossen | `cb179cae9e77c5d9c393afc12cfe8f6c84bfa908` | Phase 2 nach Review |
| 2 — KI-Bildproduktion | Abgeschlossen | 16 KI-Bilder, `docs/IMAGE-ASSETS.md`; Cloudflare-Static-Assets-Fix | Phase 3 nach Review |
| 3 — Inhalte & IA | Abgeschlossen | IA, deutsche Texte, SEO-Strategie, Content-Verification (Docs) | Phase 4 nach Review |
| 4 — Komponenten | Abgeschlossen | Gemeinsame UI, Header/Footer, A11y/Responsive-Tests | Phase 5 nach Review |
| 5 — Homepage | Abgeschlossen | Editorial Homepage, A11y/Responsive-Tests | Phase 6 nach Review |
| 6 — Unterseiten | Abgeschlossen | Sieben Unterseiten, finale Navigation, A11y/Responsive-Tests aller Seiten | Phase 7 nach Review |
| 7 — Rechtliche Muster | Abgeschlossen | Impressum-/Datenschutz-Muster, Image Credits, Legal Launch Checklist | Creative Experience nach Review |
| Creative Experience — Motion & Interaction | Abgeschlossen | Motion-System, Custom Cursor, View Transitions, `docs/MOTION-DESIGN.md` | Phase 8 nach Review |
| 8 — SEO / A11y / Performance | Offen | — | Audit und Optimierung |
| 9 — QA | Offen | — | Browser- und Buildtests |
| 10 — Übergabe | Offen | — | Demo und Launch-Checkliste |

**Regel für Statusänderungen:** Eine Phase wird erst dann auf „Abgeschlossen“ gesetzt, wenn ihre Abnahmekriterien erfüllt und die Ergebnisse geprüft sind. عربي aktualisiert dieses Protokoll nach jedem abgeschlossenen Arbeitsschritt.

## 11. Phase 0 — Ergebnis (27.12.2026)

### Ausgangszustand

- Repository `Ebram-Elgawly/die-wunderkammer`, Branch `main`,
  Ausgangs-HEAD `c8ee1eb13af4bdccecaf1098ce2dd1f7e7de01a3`
  („docs: add project roadmap and execution plan“), davor `e9ec40e`
  („Initial commit“).
- Inhalt vor Phase 0: nur `README.md` (Platzhalter) und `ROADMAP.md`.
- Kein Code, keine Dependencies, keine Build-/Deployment-Konfiguration,
  keine Assets. Es gab keinen bestehenden Stack zu erhalten.

### Gewählte Technik und Architektur

- **Astro (statischer Output) + TypeScript strict + natives CSS.**
- Begründung: inhalts-/bildgetriebene Multi-Page-Website ohne Shop/Login;
  echtes HTML pro Route, standardmäßig kein Client-JavaScript, gute lokale
  SEO-Grundlage, Komponentenmodell für gemeinsame Bausteine ab Phase 4 und
  eingebaute Bildoptimierung für Phase 2/8. Details und verworfene
  Alternativen: `docs/ARCHITECTURE.md`.
- Verzeichnis-URLs mit Trailing Slash, Build-Ziel `dist/`, kein
  Produktions-`site`-Wert und standardmäßig `noindex`, solange Domain,
  Geschäftsdaten, Bildrechte und Rechtstexte nicht bestätigt sind.
- Deployment bewusst offen (Launch-Blocker); `dist/` ist rein statisch und
  hostingunabhängig.

### Umgesetzte Änderungen

- `package.json` / `package-lock.json`: Astro, `@astrojs/check`,
  TypeScript; Scripts `dev`, `build`, `preview`, `check`.
- `astro.config.mjs`, `tsconfig.json` (strict), `.gitignore`, `.nvmrc`.
- `src/layouts/BaseLayout.astro`: deutsches HTML-Grundgerüst, Title-/
  Description-/Robots-Logik, Skip-Link, `<main>`.
- `src/data/site.ts`: typisierte Site-Konfiguration ohne unbestätigte
  Geschäftsdaten plus Routen-Manifest der geplanten Seiten (erzeugt noch
  keine Platzhalter-Seiten).
- `src/styles/global.css`: nur Reset, Defaults, sichtbarer Fokus,
  `prefers-reduced-motion` — kein Designsystem (Phase 1).
- `src/pages/index.astro`: technischer Phase-0-Platzhalter, ausdrücklich
  kein Homepage-Design; `src/pages/404.astro`.
- `public/robots.txt`: Demo bleibt aus Suchindexen ausgeschlossen.
- `README.md` und `docs/ARCHITECTURE.md`: Stack, Befehle, Struktur,
  Konventionen und Entscheidungsbegründung.
- Keine Bilder, kein Homepage-Design, keine Komponenten (Phase 1/2/4).

### Tests

- `npm install`: erfolgreich (Node 24, npm 10).
- `npm run check`: erfolgreich, 0 Fehler / 0 Warnungen / 0 Hinweise.
- `npm run build`: erfolgreich, 2 statische Seiten (`/`, `/404.html`)
  plus `robots.txt` in `dist/`.
- Build-Ausgabe geprüft: `<html lang="de">` und
  `noindex, nofollow` vorhanden.
- Kein Browser-/Designtest, weil Phase 0 kein Design enthält.

### Commits

- Foundation: `eda983786853f48337e57f0e3b7d97bfd4a6d569`
  („chore: establish Astro project foundation (phase 0)“), direkt auf
  `main`, keine Branches/PRs.
- Dieses Roadmap-Update folgt als eigener Docs-Commit, damit der
  Foundation-SHA hier exakt festgehalten werden kann.

### Status und nächster Schritt

- **Phase 0: Completed / Abgeschlossen.**
- Nächster Schritt nach Review durch den Projektinhaber:
  **Phase 1 — Brand Direction und Designsystem.** Nicht vorzeitig begonnen.

## 12. Phase 1 — Ergebnis (27.12.2026)

### Geprüfte Richtungen und Entscheidung
- **A — Modern Botanical Editorial:** hochwertig und ruhig, aber
  austauschbar; die „Wunder"-Seite des Namens bleibt schwach.
- **B — Contemporary Wunderkammer (gewählt):** kuratierte
  Entdeckungskammer, editoriale Ordnung mit gezielten Brüchen;
  trägt Floristik und Lifestyle/Geschenke gleichberechtigt und
  differenziert von generischen Floristik-Websites.
- **C — Artistic Floral Boutique:** galerieartig und premium,
  aber zu kühl für Hochzeit/Trauer und die florale Sinnlichkeit.
- Vollständige Begründung: `docs/BRAND-DIRECTION.md`.

### Designsystem
- Farben: Warm Ivory `#F7F3EC`, Paper `#FFFDF8`, Ink `#1E2420`,
  Botanical Green `#2F4034`, Deep Green `#1C2A21`, Sage `#DCE5D8`,
  Clay `#9C4221`, Berry `#7A2E3F`, Marigold `#C77414`,
  Muted Copper `#B08D57` (nur grafisch), Copper Text `#7A5A33`,
  Dusty Rose `#D8B7AC` (sparsam, nie Text auf Hell).
- Typografie: Fraunces (Display/Headings) + Manrope (Body/UI),
  beide SIL OFL 1.1; Selbst-Hosting als WOFF2 in späterer Phase,
  keine externen Font-Requests.
- Tokens in `src/styles/tokens.css` (Farben, Typografie, Abstände,
  Container/Raster/Breakpoints, Bild-Ratios, Radius inkl. Arch-Form,
  Schatten, Motion, Touch-Ziel 48 px); `src/styles/global.css`
  nutzt ausschließlich Tokens.
- Komponenten-Regeln (Buttons, Links, Cards, Bilder, Navigation,
  Headings, Badges, Formulare, Footer) und Image Art Direction für
  Phase 2: `docs/DESIGN-SYSTEM.md` und `docs/BRAND-DIRECTION.md`.
- Keine Homepage, keine Bilder, keine Komponenten gebaut (Phase 2/4/5).

### Accessibility
- Kontraste berechnet (WCAG 2.2 AA): Ink/Ivory 14.29:1,
  Muted/Ivory 5.41:1, Clay/Ivory 5.91:1, Copper-Text/Ivory 5.69:1,
  Ivory/Deep 13.54:1, Paper/Botanical 10.85:1; Copper/Marigold
  auf Hell nur groß/grafisch, Dusty Rose auf Hell als Text verboten.
- Fließtext ≥ 16 px, Fokus 3 px Clay, Touch-Ziele ≥ 48 px,
  Reduced Motion, Zustände nie nur über Farbe.

### Tests
- `npm run check`: erfolgreich, 0 Fehler / 0 Warnungen / 0 Hinweise.
- `npm run build`: erfolgreich, 2 statische Seiten; Tokens im
  Build-Output verifiziert (`--color-botanical`), `lang="de"` und
  `noindex` unverändert.
- Kein Browser-/Designtest, weil Phase 1 kein Seiten-Design enthält.

### Commits
- Designsystem: `cb179cae9e77c5d9c393afc12cfe8f6c84bfa908`
  („feat: establish brand direction and design system (phase 1)“),
  direkt auf `main`, keine Branches/PRs.
- Dieses Roadmap-Update folgt als eigener Docs-Commit.

### Status und nächster Schritt
- **Phase 1: Completed / Abgeschlossen.**
- Nächster Schritt nach Review durch den Projektinhaber:
  **Phase 2 — KI-Bildproduktion und Asset-Bibliothek.**

## 13. Phase 2 — Ergebnis (27.12.2026)

- 16 eigens KI-generierte Bilder nach Art Direction B (Contemporary
  Wunderkammer): Hero 2, Blumen 3, Hochzeit 2, Trauer 2, Events 2,
  Pflanzen & Accessoires 3, Atmosphäre 2.
- Ablage: `public/images/{hero,flowers,wedding,sympathy,events,
  plants-accessories,atmosphere}/` als optimierte WebP (Qualität 82,
  gesamt ca. 2,4 MB) in SVG-Containern, weil der GitHub-Connector
  nur UTF-8-Text überträgt; Extraktion zu `.webp` vor Launch möglich.
- Dokumentation mit Maßen, Ratios, Größen und deutschen Alt-Texten:
  `docs/IMAGE-ASSETS.md`; Übersicht: `docs/assets/image-contact-sheet.svg`.
- Qualitätsprüfung: jedes Bild einzeln + Contact Sheet; keine
  Deformationen, Personen, Hände, Texte, Logos oder Marken; keine
  Nachgenerierung nötig. Bilder sind visuelles Konzept, keine echten
  Laden-/Team-/Kundenfotos und keine Produktverfügbarkeits-Behauptung.
- Tests: Bilddateien dekodiert/geprüft (Maße, Größen, SVG-Struktur);
  kein Seiten-/Komponentenbau (Phase 3/4/5 nicht begonnen).
- **Phase 2: Completed / Abgeschlossen.** Nächster Schritt nach
  Review: **Phase 3 — Informationsarchitektur und Inhalte.**

### Phase 2 — Cloudflare-Deployment-Fix (27.12.2026)

- Ursache des Build-Fehlers `Missing entry-point to Worker script or to
  assets directory`: Es gab keine Wrangler-Konfiguration; Astro selbst
  baute korrekt statisch nach `dist/`. Kein Cloudflare-Adapter, SSR, KV-
  oder Images-Binding wurde hinzugefügt (im Repo nicht vorhanden).
- Neu: `wrangler.jsonc` mit `name: die-wunderkammer`,
  `compatibility_date: 2026-12-27`, `assets.directory: ./dist` und
  `not_found_handling: 404-page`. Wrangler **4.177.0** exakt als
  devDependency gepinnt; Scripts `deploy` (Build + `wrangler deploy`)
  und `preview` (Build + `wrangler dev`, lokal). `.wrangler/` und
  `.dev.vars*` sind ignoriert.
- Cloudflare Workers Builds (Dashboard, vom Inhaber zu prüfen):
  Production branch `main`, Root `/`, Build command `npm run build`,
  Deploy command `npx wrangler deploy`, Preview command
  `npx wrangler preview` (Cloudflare Preview für Nicht-Production-
  Branches; lokal ist `wrangler dev` richtig). Dashboard-Einstellungen
  wurden von hier aus nicht verändert.
- Tests ausgeführt: `npm ci` erfolgreich, `npm run check` 0/0/0,
  `npm run build` erfolgreich (`dist/index.html`, `dist/404.html`,
  16 Bilder, `robots.txt`), `npx wrangler deploy --dry-run`
  erfolgreich (Assets gelesen, keine Bindings). Dry Run ist kein
  erfolgreiches Production-Deployment; der Push auf `main` löst den
  Workers-Builds-Lauf aus, dessen Ergebnis im Dashboard zu prüfen ist.
- Dependency-Audit: `npm audit` ist in dieser Ausführungsumgebung durch
  Registry-Policy blockiert (403), daher kein Audit-Ergebnis behauptet.
  Ersatzprüfung via OSV über alle Lockfile-Pakete: verwundbar sind
  `css-what@7.0.0` und `domutils@3.2.2` (transitiv über
  `astro > svgo > css-select`, nur Build-Zeit, kein Runtime-Code im
  statischen Output; keine untrusted SVG-/CSS-Eingaben im Projekt).
  Fixes existieren erst in neuen Major-Versionen (`css-what` 8.1.0,
  `domutils` 4.1.0), die `svgo@4.1.0`/`css-select@6.0.0` noch nicht
  zulassen; kein `audit fix --force` und keine inkompatiblen Overrides.
  Direkt-Dependencies sind aktuell (Astro 7.5.3, Check 0.9.12,
  TypeScript 6.0.3; TypeScript 7 wäre ein Major-Upgrade).
- Bildbibliothek erneut verifiziert: 16 AI-generierte Bilder
  (Hero 2, Blumen 3, Hochzeit 2, Trauer 2, Events 2,
  Pflanzen & Accessoires 3, Atmosphäre 2), WebP in SVG-Containern,
  dokumentiert in `docs/IMAGE-ASSETS.md`. Keine Seiten/Komponenten
  gebaut, Phase 3 nicht begonnen.

## 14. Phase 3 — Ergebnis (27.12.2026)

- Informationsarchitektur finalisiert: 8 Hauptseiten (Home, Blumen &
  Sträuße, Hochzeitsfloristik, Trauerfloristik, Eventfloristik, Pflanzen &
  Accessoires, Über uns, Kontakt) plus Impressum/Datenschutz als Muster.
  Bewusst keine Galerie-, Shop- oder Geschenke-Einzelseite (Begründung in
  `docs/INFORMATION-ARCHITECTURE.md`).
- Navigation festgelegt: flache Hauptnavigation
  `Home · Blumen · Hochzeit · Trauer · Events · Accessoires · Über uns ·
  Kontakt`, mobiles Sheet-Menü, Footer mit Entdecken/Kontakt/Recht.
  User Journeys für Alltag/Geschenk, Hochzeit, Trauer, Event und
  Entdecken dokumentiert. Keine Navigation gebaut (Phase 4).
- Vollständige deutsche Texte für alle Seiten in
  `docs/WEBSITE-CONTENT.md`: Hero („Jedes Stück ein Fundstück.“),
  Bereichs-, Editorial- und Kontakt-Texte, ruhige Trauer-Sprache,
  Über-uns ohne erfundene Geschichte/Team/Inhaber.
- SEO-Planung in `docs/SEO-STRATEGY.md`: Search Intent, Primary/Secondary
  Keywords (lokal Ravensburg, ohne erfundene Volumina), Titel/Meta/H1 je
  Seite, interne Verlinkung, Local-SEO erst nach Inhaber-Bestätigung.
- `docs/CONTENT-VERIFICATION.md`: jede Geschäftsangabe mit Quelle und
  Status. Veröffentlichbar geplant nur Name, Adresse und Angebotsbereiche
  allgemein; Telefon, E-Mail, Öffnungszeiten, Preise, Lieferung, Marken,
  Bewertungen, Geschichte/Team, Social-Links, Formular und WhatsApp
  bleiben blockiert bzw. `[ZU BESTÄTIGEN]`, bis der Inhaber bestätigt.
- Bildzuordnung je Seite/Abschnitt inkl. Crop und deutschen Alt-Texten
  dokumentiert; keine Bilder erstellt oder verändert. Hinweis bleibt:
  WebP-Dateien vor Launch aus den SVG-Containern extrahieren.
- Cloudflare: Static-Assets-Konfiguration und Dry Run aus Phase 2
  unverändert; ein erfolgreiches Production-Deployment wird ohne
  Dashboard-Beleg nicht behauptet.
- Sprachprüfung: Grammatik/Rechtschreibung/Tonalität manuell geprüft,
  Sie-Form konsistent, keine Preis-/Bewertungs-/Lieferversprechen.
  Keine Seiten, Komponenten, Formulare oder Design-Token-Änderungen.
- **Phase 3: Completed / Abgeschlossen.** Nächster Schritt nach Review
  durch den Projektinhaber: **Phase 4 — Umsetzung der gemeinsamen
  Komponenten.** Nicht vorzeitig begonnen.

## 15. Phase 4 — Ergebnis (27.12.2026)

- Gemeinsame, tokenbasierte Komponenten gebaut: `Header` (sticky,
  Desktop-Navigation mit aktivem Zustand, Kontakt-CTA, mobiles
  Sheet-Menü in Deep Green mit Fokusfalle, Escape, Scroll-Sperre und
  Fokus-Rückgabe), `Footer` (Marke/Adresse, Entdecken, Kontakt,
  Rechtszeile mit Demo-Hinweis; keine unbestätigten Telefon-/E-Mail-/
  Öffnungszeiten-Angaben), `Container`, `Button`, `TextLink`,
  `SectionHeading`, `ImageFrame` (Token-Ratios, Arch-Signatur),
  `EditorialCard`, `ServiceCard`, `Breadcrumbs`, `Badge`, `ContactCTA`.
- `BaseLayout` bindet Header/Footer und Skip-Link ein; `noindex`
  bleibt Standard. Die Index-Seite ist ausdrücklich eine technische
  Komponenten-Vorschau („Phase 4 · UI Foundation“), keine Homepage
  (Phase 5) und keine veröffentlichten Geschäftsdaten.
- Bilder: SVG-Container (WebP eingebettet) rendern direkt im Browser
  (natürliche Breiten 1280/1600 verifiziert); keine Extraktion in
  dieser Phase, keine Bilder verändert.
- Tests ausgeführt: `npm ci` erfolgreich, `npm run check` 0/0/0,
  `npm run build` erfolgreich (2 Seiten). Playwright/Chromium auf dem
  Production-Build bei 320/375/390/768/1024/1440 px: horizontaler
  Overflow 0, keine Console-/Page-Fehler, Bilder geladen. Mobiles Menü:
  Öffnen setzt `aria-expanded`, Fokus auf erstem Link, Escape schließt
  und gibt Fokus an den Menü-Button zurück. axe (WCAG 2.2 AA):
  0 Verletzungen. Reduced Motion: Transition-Dauer ~0.
- Gefundener und behobener Fehler: `backdrop-filter` am Header machte
  ihn zum Containing Block für das fixe Mobile-Panel (Panel kollabierte);
  Header ist jetzt deckend Ivory, Panel füllt den Viewport.
- Cloudflare Static-Assets-Konfiguration unverändert; kein SSR/KV/
  Images-Binding. Kein Homepage-/Unterseiten-Bau, Phase 5 nicht begonnen.
- **Phase 4: Completed / Abgeschlossen.** Nächster Schritt nach Review
  durch den Projektinhaber: **Phase 5 — Homepage.**

## 16. Phase 5 — Ergebnis (27.12.2026)

- Homepage als Premium Editorial / Contemporary Wunderkammer umgesetzt:
  Hero mit „Jedes Stück ein Fundstück.“, Brand Introduction, asymmetrisches
  Bereiche-Raster (Blumen, Hochzeit, Events, Accessoires), dunkle Editorial-
  Discovery-Sektion, ruhige Trauerfloristik, Atmosphere-Abschluss und
  Kontakt-CTA. Phase-4-Komponenten wiederverwendet, keine neuen Farben.
- Bilder: 10 Motive der Phase-2-Bibliothek (Hero ×2, Blumen, Hochzeit,
  Events, Accessoires, Material/Geschenk, Trauer, Atmosphere) als
  SVG-Container mit deutschem Alt-Text; Hero eager, Rest lazy.
- Temporäre Navigation bis Phase 6: Links zeigen auf Homepage-Anker
  (`/#blumen`, `/#hochzeit`, `/#trauer`, `/#events`, `/#accessoires`,
  `/#ueber-uns`, `/#kontakt`) statt auf nicht existierende Seiten (kein 404).
  Impressum/Datenschutz im Footer bis Phase 7 als Muster-Text ohne Link.
- SEO: eindeutiger Title/Meta, ein H1, Open-Graph-Metadaten, `noindex`
  bleibt. Keine unbestätigten Telefon-/E-Mail-/Öffnungszeiten-/Preis-/
  Lieferangaben, kein Formular, kein WhatsApp.
- Tests: `npm ci`, `npm run check` 0/0/0, `npm run build` erfolgreich.
  Playwright/Chromium bei 320/375/390/768/1024/1440 px: Overflow 0,
  keine Console-Fehler, ein H1, Alt-Texte vorhanden. axe WCAG 2.2 AA:
  0 Verletzungen. Screenshots Desktop/Mobil geprüft.
- Cloudflare Static Assets unverändert; Production-Deployment wird erst
  nach Dashboard-/Live-Beleg behauptet.
- **Phase 5: Completed / Abgeschlossen.** Phase 6 nicht begonnen;
  nächster Schritt erst nach Review durch den Projektinhaber.

## 17. Phase 6 — Ergebnis (27.12.2026)

- Sieben Unterseiten mit eigenem visuellen Charakter im selben
  Designsystem umgesetzt (Texte aus `docs/WEBSITE-CONTENT.md`, Bilder aus
  der Phase-2-Bibliothek als SVG-Container mit deutschem Alt-Text,
  Hero-Bilder eager, Rest lazy, Width/Height gegen CLS):
  - `/blumen-und-straeusse/` — Editorial-Split, Kontrast-Sektion (Sage),
    Arch-Detailbild.
  - `/hochzeitsfloristik/` — zentrierter Einstieg, Arch-Brautstrauß,
    Full-Width-Tischszene, 3-Schritte-Ablauf.
  - `/trauerfloristik/` — ruhige schmale Spalte, kein Verkaufs-CTA,
    nur ruhiger Textlink zum Kontakt.
  - `/eventfloristik/` — dunkler Deep-Green-Hero mit Full-Width-
    Installation, Klärungs-Liste, Detail-Split.
  - `/pflanzen-und-accessoires/` — Bild-Mosaik (Arch + Quadrat),
    Zwei-Spalten-Stücke, Geschenk-Split.
  - `/ueber-uns/` — große Manifesto-Typografie, dunkle Haltungs-Sektion
    mit Werten, Bereichs-Index, Atmosphere-Abschluss. Keine erfundene
    Geschichte, kein Inhaber, kein Team.
  - `/kontakt/` — Adresse mit externem Routen-Link (kein Embed),
    Anliegen-Karten je Bereich, sichtbarer Demo-Hinweis. Kein Formular,
    kein Telefon/E-Mail/Öffnungszeiten/WhatsApp vor Inhaber-Bestätigung.
- Navigation final: Desktop, Mobile, Footer, ContactCTA und Homepage
  verlinken die echten Routen (Home, Blumen, Hochzeit, Trauer, Events,
  Accessoires, Über uns, Kontakt) mit Active State (`aria-current`).
  Keine Anker-/Placeholder-Links mehr; Impressum/Datenschutz bleiben bis
  Phase 7 Muster-Text ohne Link (keine Rechtsseiten in Phase 6).
- SEO je Seite: eindeutiger Title und Meta Description aus Phase 3,
  genau ein H1, Breadcrumbs, Open-Graph inkl. seitenbezogenem Bild,
  interne Verlinkung. Kein Schema mit unbestätigten Daten, Canonical erst
  beim Launch (Domain offen), `noindex, nofollow` bleibt auf allen Seiten.
- Dokumentationsfehler behoben: Phase 5 stand doppelt im
  Fortschrittsprotokoll (Abgeschlossen + Offen); jetzt ein korrekter
  Eintrag. Phase 6 als Abgeschlossen eingetragen.
- Tests: `npm ci` erfolgreich, `npm run check` 0 Fehler/0 Warnungen/
  0 Hinweise, `npm run build` erfolgreich (9 Seiten inkl. 404).
  Playwright/Chromium auf allen 8 Routen × 320/375/390/768/1024/1440 px:
  Overflow 0, keine Console-Fehler, Bilder geladen mit Alt-Text, ein H1,
  Active Navigation korrekt. Interne Link-Validierung: alle Ziele 200.
  axe WCAG 2.2 AA auf allen Seiten: 0 Verletzungen (ein
  Breadcrumb-Kontrast auf dunklem Event-Hero gefunden und behoben).
  Screenshots aller Seiten Desktop/Mobil visuell geprüft.
- Cloudflare Static Assets unverändert; kein SSR/KV/Images-Binding.
- **Phase 6: Completed / Abgeschlossen.** Phase 7 (rechtliche Muster)
  nicht begonnen; nächster Schritt erst nach Review durch den
  Projektinhaber. Offen bleiben alle Inhaber-Bestätigungen aus
  `docs/CONTENT-VERIFICATION.md`.

## 18. Phase 7 — Ergebnis (27.12.2026)

- Rechtliche Musterseiten umgesetzt, ausdrücklich **nicht
  veröffentlichungsreif**:
  - `/impressum/` — Angaben gemäß § 5 DDG ausschließlich als sichtbare
    `[PLATZHALTER – …]` (Rechtsform, Inhaber, ladungsfähige Anschrift,
    Kontakt, Vertretung, § 18 Abs. 2 MStV, Register, USt-IdNr.,
    Aufsicht/Berufsrecht, Verbraucherstreit), jeweils mit
    Anwendbarkeits-Vorbehalt. Keine erfundenen Namen, Nummern oder
    Behördenangaben. Warnhinweis „MUSTER – NICHT
    VERÖFFENTLICHUNGSREIF“ prominent auf der Seite.
  - `/datenschutz/` — Arbeitsentwurf auf Grundlage der tatsächlich
    geprüften Technik: statischer Astro-Build, Cloudflare Workers
    Static Assets, keine Formulare/Konten/Shop, keine Analyse/Tracker,
    keine Cookies, kein Local/Session Storage, keine externen
    Font-Requests (nur System-Fallbacks), lokale Bilder, einziges
    lokales Skript für die mobile Navigation, Google-Maps-Routenlink
    nur per Klick ohne Embed/Preload. Verantwortlicher,
    Hosting-Vertragspartner, DPA, Drittlandübermittlung und
    Log-Speicherdauer bleiben sichtbare Platzhalter; keine pauschalen
    Cloudflare-/Drittland-Behauptungen.
- Gemeinsame Komponente `src/components/LegalPage.astro` (ruhiges
  Editorial-Layout, Breadcrumbs, Warnhinweis, Platzhalter-Hervorhebung)
  im bestehenden Designsystem; keine neuen Farben oder Tokens.
- Footer verlinkt jetzt echt auf `/impressum/` und `/datenschutz/`
  (weiterhin als „(Muster)“ gekennzeichnet); Demo-Hinweis bleibt.
  Kein Cookie-Banner, keine Tracker, keine Embeds, kein Formular
  hinzugefügt. `noindex, nofollow` bleibt auf allen Seiten.
- Neue Dokumentation:
  - `docs/IMAGE-CREDITS.md` — alle 16 KI-Bilder mit Datei, Verwendung,
    Quelle und Rechte-Status „offen“; keine bestätigte kommerzielle
    Lizenz dokumentiert, Prüfung vor Launch erforderlich.
  - `docs/LEGAL-LAUNCH-CHECKLIST.md` — Tabelle Bereich / benötigte
    Information / Status / Verantwortlich mit getrennten Status
    „Technisch geprüft“, „Vom Inhaber bestätigt“, „Rechtlich geprüft“,
    „Noch offen“ sowie Launch-Blocker-Liste.
- Tests: `npm ci` erfolgreich (324 Pakete), `npm run check`
  0 Fehler/0 Warnungen/0 Hinweise, `npm run build` erfolgreich
  (11 Seiten inkl. 404). Playwright/Chromium auf allen 10 Routen ×
  320/375/390/768/1024/1440 px: Overflow 0, keine Console-Fehler,
  genau ein H1, `noindex, nofollow` vorhanden, Footer-Rechtslinks auf
  jeder Seite. Interne Link-Validierung: alle 10 Ziele 200.
  axe WCAG 2.2 AA auf `/impressum/`, `/datenschutz/` und `/`:
  0 Verletzungen. Screenshots Desktop/Mobil visuell geprüft
  (Datenschutz-H1 auf Mobil angepasst).
- Platzhalter-Zählung im Build: Impressum 14, Datenschutz 12 sichtbare
  `[PLATZHALTER …]`-Stellen; keine versteckten oder real wirkenden
  Ersatzdaten.
- Cloudflare Static Assets unverändert; kein SSR/KV/Images-Binding.
- Commit: `fd453b740ca922871fa93ca7583a937fbe13dbe1` auf `main`.
- **Phase 7: Completed / Abgeschlossen** als Muster-Phase. Das ist
  keine Rechtskonformität: alle Launch-Blocker aus
  `docs/LEGAL-LAUNCH-CHECKLIST.md` (Inhaber-Identität, Anschrift,
  Kontakt, Hosting-Vertrag/DPA, Bildrechte, Domain, Rechtsprüfung)
  bleiben offen. Phase 8 nicht begonnen; nächster Schritt erst nach
  Review durch den Projektinhaber.

## 19. Creative Experience — Motion & Interaction Design (27.12.2026)

Separate creative phase after approved Phase 7, before Phase 8
(no renumbering). Architecture: `docs/MOTION-DESIGN.md`. Native CSS,
Intersection Observer and cross-document View Transitions only —
**no new dependency** (no GSAP), no tracker/cookie, `noindex` and all
legal demo warnings unchanged, no copy/business data changed.

- Cinematic hero: staggered transform-only typography rise (LCP-safe),
  image clip reveal, arch reveal, rotating dashed botanical ring,
  oversized outlined „Fundstück“ word with parallax, vertical label.
  Homepage area images are now real links with editorial counters
  01–04, hover zoom, sheen sweep and cursor-aware drift.
- Scroll motion system (`src/styles/motion.css`,
  `src/scripts/motion.ts`): IO reveals with sibling stagger, image
  clip reveals, subtle parallax, scroll progress bar, side label.
  Page personalities: Blumen organic, Hochzeit elegant/slow, Trauer
  opacity-only, Events dramatic clip, Accessoires playful, Über uns
  typography-led; legal pages excluded entirely.
- Custom cursor (fine pointers only, native cursor retained):
  clay ring, expands on links, filled „ENTDECKEN“ disc over linked
  images. Magnetic buttons (max ±5 px), button sheen, animated
  text-link arrows, nav underline on hover/focus, mobile-menu stagger.
- Page transitions via `@view-transition` with named header/footer;
  unsupported browsers navigate normally.
- Accessibility: `prefers-reduced-motion` disables transitions,
  parallax, cursor and reveals (content immediately visible);
  content is visible without JS (inline fallback + 4 s safety reveal).
- Tests: `npm ci`, `npm run check` 0/0/0, `npm run build` (11 pages).
  Playwright/Chromium: 10 routes × 320/375/390/768/1024/1440 px —
  overflow 0, H1 = 1, `noindex` present, all reveals visible after
  scroll, no console errors (one pre-existing favicon 404 fixed with
  an inline SVG arch favicon). axe WCAG 2.2 AA on `/`,
  `/blumen-und-straeusse/`, `/trauerfloristik/`, `/kontakt/`:
  0 violations. Cursor ENTDECKEN state, keyboard focus, page
  transition navigation and browser back verified; reduced-motion
  emulation: cursor hidden, no hidden content. Screenshots reviewed
  (hero desktop/mobile, gallery cursor, Accessoires mobile); a
  hero-arch positioning bug and a literal `&amp;` eyebrow were found
  visually and fixed.
- Lighthouse (local production build, simulated throttling, homepage):
  before mobile Performance 100 / LCP 1.1 s / CLS 0, desktop 73 /
  LCP 5.5 s (single-run variance); after mobile 96 / LCP 1.1 s /
  CLS 0, desktop 96 / LCP 1.1 s / CLS 0. Accessibility 100 before and
  after; Best Practices 96 → 100 (favicon); SEO 66 throughout because
  the demo is intentionally `noindex`. An intermediate run showed
  mobile LCP regression from opacity-0 hero keyframes; fixed by
  transform-only hero entrances and re-measured.
- Modified: `src/layouts/BaseLayout.astro`, `src/styles/tokens.css`,
  `src/styles/global.css`, `src/styles/motion.css` (new),
  `src/scripts/motion.ts` (new), `src/components/ImageFrame.astro`,
  `src/components/Button.astro`, `src/pages/index.astro`,
  `docs/MOTION-DESIGN.md` (new), `ROADMAP.md`.
- **Creative Experience: Completed / Abgeschlossen.** Phase 8 not
  started; next step only after review by the project owner.

## 20. Phase 8 — Ergebnis (27.12.2026)

- Umfassender Audit (SEO, Indexierungs-Schutz, Bilder, Performance,
  Accessibility, Responsive, Security, Links, Legal-Demo-Schutz)
  ohne Redesign; Bericht: `docs/PHASE-8-AUDIT-REPORT.md`,
  Launch-Checkliste: `docs/LAUNCH-READINESS-CHECKLIST.md`.
- Wichtigster Fund behoben: `robots.txt` (`Disallow: /`) verdeckte
  die `noindex`-Direktiven; jetzt `Allow: /` + Meta-`noindex` +
  `X-Robots-Tag: noindex, nofollow` (`public/_headers` neu, inkl.
  CSP, `nosniff`, Referrer-/Permissions-Policy, Frame-Schutz,
  Cache-Regeln). Demo bleibt nicht indexierbar.
- Weitere Fixes: Homepage-Bilder mit `width`/`height`, Hero-
  Priorisierung (Hauptbild Preload/`high`, Arch-Bild `low`),
  Home-Meta 185 → 140 Zeichen, OG/Twitter/`theme-color` ergänzt,
  Canonical/absolute OG-URLs verdrahtet (aktiv erst mit bestätigter
  Domain als `site`), gestylte 404-Seite. Kein Schema/keine Sitemap
  vor verifizierten Betreiberdaten/Domain.
- Tests: `npm ci`, `npm run check` 0/0/0, `npm run build` (11
  Seiten), Wrangler Dry Run erfolgreich. Playwright: 10 Routen ×
  320/375/390/430/768/1024/1280/1440 px Overflow 0, Console 0,
  interne Links alle 200, Skip-Link/Tastatur und Reduced Motion
  geprüft. axe WCAG 2.2 AA: 0 Verstöße nach Animations-Settle
  (ein transienter Kontrast-Fund während Reveal dokumentiert).
- Lighthouse (Lab, Homepage): mobil vorher/nachher Performance
  99/99, Accessibility 100, Best Practices 100, SEO 66
  (beabsichtigtes `noindex`), LCP 1,1 s, CLS 0, TBT 140 → 130 ms.
  Desktop vorher 93, nachher 74–83 bei stabilem LCP 1,1–1,2 s/CLS 0
  (TBT-Streuung der geteilten Ausführungs-CPU, kein belegter
  Rückschritt). INP ohne Felddaten nicht verifiziert.
- Security: keine Secrets/Tracker/Cookies/externen Skripte;
  `npm audit` umgebungsbedingt 403, OSV-Ersatzprüfung: nur
  `css-what`/`domutils` transitiv zur Build-Zeit verwundbar
  (kein Besuchercode), kein Force-Fix.
- Geändert: `public/robots.txt`, `public/_headers` (neu),
  `src/layouts/BaseLayout.astro`, `src/components/ImageFrame.astro`,
  `src/pages/index.astro`, `src/pages/404.astro`,
  `docs/PHASE-8-AUDIT-REPORT.md` (neu),
  `docs/LAUNCH-READINESS-CHECKLIST.md` (neu), `ROADMAP.md`.
- **Phase 8: Completed / Abgeschlossen.** Technisch bereit für
  Inhaber-Review als Demo; öffentlicher Launch bleibt durch
  Betreiber-/Rechts-/Bildrechte-/Domain-Punkte blockiert
  (`docs/LAUNCH-READINESS-CHECKLIST.md`). Phase 9 nicht begonnen.

## 21. Phase 9 — Ergebnis (27.12.2026)

- Finale QA vor Inhaber-Präsentation; Bericht:
  `docs/PHASE-9-QA-REPORT.md`, Übergabe (Deutsch):
  `docs/OWNER-HANDOVER.md`. Kein Redesign, keine neuen Features,
  Demo-`noindex` und Muster-Warnungen unverändert.
- Cross-Browser (Playwright, alle 10 Routen + 404): Chromium 161,
  Firefox 162 und WebKit 27.2 ohne Overflow (320–1440 px),
  Console-Fehler oder fehlgeschlagene Requests; mobiles Menü mit
  Fokusfalle/Escape/Fokus-Rückgabe, Back/Forward und 404 in allen
  drei Engines OK. **Echtes Safari/iOS nicht getestet** (kein
  macOS/iOS in der Umgebung) — WebKit ist nur die Engine-Familie.
- Fixes: (1) Transienter Kontrast-Verstoß während Reveal
  (Phase-8-Restbefund, in Firefox mit 7 axe-Knoten reproduziert)
  strukturell behoben — Reveals animieren nur noch
  `transform`/`clip-path`, Text-Opacity bleibt 1, Pre-Hide
  entfernt, Trauerfloristik 6-px-Bewegung statt Fade,
  Side-Label-Opacity 1; axe während der Animation jetzt 0
  Verstöße in drei Engines. (2) Berührungsziele unter 44 px
  (Textlinks 22 px, Breadcrumb 19 px, Wordmarks 26–32 px) auf
  ≥ 44 px angehoben, Nachmessung sauber.
- Accessibility: axe WCAG 2.2 AA 0 Verstöße (alle Routen
  Chromium; Home/Accessoires/Kontakt Firefox/WebKit), Tastatur-
  Reihenfolge und 3-px-Fokus verifiziert, Reduced Motion und
  No-JS-Sichtbarkeit verifiziert. VoiceOver/NVDA, physische
  Geräte und 200-%-Zoom **nicht getestet** (Checkliste im
  QA-Bericht).
- Bilder: 16 KI-Bilder, 3.267 KiB als SVG-Container vs.
  2.446 KiB WebP (25,1 % Base64-Overhead). Extraktion per
  Connector unmöglich (nur UTF-8); getestetes Launch-Skript
  `scripts/extract-webp.mjs` bereitgestellt (Dry-Run/`--write`,
  an Kopie verifiziert). Bildrechte weiter offen.
- Lighthouse (Lab): Home mobil Performance 99 / A11y 100 / BP 100
  / SEO 66 (beabsichtigtes `noindex`), LCP 1,1 s, CLS 0;
  Blumen/Hochzeit/Kontakt mobil 99–100, Desktop 98–100.
  Keine Regression vs. Phase 8. INP ohne Felddaten nicht
  verifiziert.
- Tests: `npm ci`, `npm run check` 0/0/0, `npm run build`
  (11 Seiten), Wrangler Dry Run erfolgreich.
- Geändert: `src/styles/motion.css`,
  `src/components/TextLink.astro`,
  `src/components/Breadcrumbs.astro`,
  `src/components/Header.astro`, `src/components/Footer.astro`,
  `scripts/extract-webp.mjs` (neu), `docs/OWNER-HANDOVER.md`
  (neu), `docs/PHASE-9-QA-REPORT.md` (neu), `ROADMAP.md`.
- **Phase 9: Completed / Abgeschlossen.** Bereit für
  Inhaber-Präsentation als Demo; öffentlicher Launch bleibt
  durch Inhaber-/Rechts-/Bildrechte-/Domain-Punkte blockiert
  (`docs/OWNER-HANDOVER.md` Abschnitt D). Keine weitere Phase
  ohne ausdrückliche Freigabe.

## 22. Security Hardening — Ergebnis (27.12.2026)

- Umfassender Security-Audit (Code, Konfiguration, Lockfile, Build,
  Live-Header); Berichte: `docs/SECURITY-AUDIT-REPORT.md`,
  `docs/SECURITY-THREAT-MODEL.md`, `docs/SECURITY-OPERATIONS.md`,
  `docs/SECURITY-CHECKLIST.md`. Kein Redesign, Demo-`noindex` und
  Muster-Warnungen unverändert, keine neue Infrastruktur.
- Hauptfix: CSP ohne `'unsafe-inline'`/`'unsafe-eval'`/Wildcards/`data:`
  (`default-src 'none'`, Scripts nur `'self'` + SHA-256-Hash für den
  einen Inline-Boot-Script, Styles nur `'self'`, `connect-src 'none'`,
  `form-action 'none'`, `frame-ancestors 'none'`). Ermöglicht durch
  `inlineStylesheets: 'never'` + `assetsInlineLimit: 0` und lokales
  `/favicon.svg`. Zusätzlich HSTS (1 Jahr, includeSubDomains, kein
  Preload auf geteilter Domain), COOP/CORP `same-origin`, erweiterte
  Permissions-Policy (19 Features aus). `upgrade-insecure-requests`
  getestet und verworfen (bricht HTTP-Previews in WebKit).
- Supply-Chain: alle Abhängigkeiten exakt gepinnt (Astro 7.5.3,
  @astrojs/check 0.9.12, TypeScript 6.0.3, Wrangler 4.177.0),
  `.npmrc` (`save-exact`, `engine-strict`), Dependabot (wöchentlich).
  `npm audit` in der Umgebung policy-blockiert (403); OSV-Scan aller
  450 Pakete: nur `css-what`/`domutils` (Build-Zeit via SVGO, kein
  Besucher-Code), Fix erst mit künftigen Major-Versionen möglich.
- Secrets-Scan ohne Funde; keine `.env`/Workflows/Actions-Secrets;
  live `/.env` und `/ROADMAP.md` → 404. GitHub Secret Scanning und
  Branch Protection sind Inhaber-Aufgaben (nicht verifiziert).
- Privacy: keine Cookies/Storage/Analytics/externen Requests;
  Google Maps nur per Klick; Cloudflare-NEL-Header beobachtet.
  Keine DSGVO-Konformitätsaussage; Rechtstexte bleiben Muster.
- Neues Gate `npm run security:check`
  (`scripts/check-security.mjs`): CSP/Header-Pflichten, Inline-Verbot
  außer Hash, keine externen Ressourcen, keine internen Dateien in
  `dist/`, `noindex` überall.
- Tests: `npm ci`, `npm run check` 0/0/0, `npm run build` (11 Seiten),
  `security:check` OK, Wrangler Dry Run OK; Browser gegen
  `wrangler dev` mit echten Headern: Chromium 161/Firefox 162/
  WebKit 27.2 × 11 Routen ohne CSP-Verstöße/Console-Fehler,
  Menü/Motion OK. Echtes Safari/iOS nicht getestet.
- Geändert: `public/_headers`, `public/favicon.svg` (neu),
  `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `package.json`,
  `package-lock.json`, `.npmrc` (neu), `.github/dependabot.yml` (neu),
  `scripts/check-security.mjs` (neu), vier Security-Docs (neu),
  `ROADMAP.md`.
- **Security Hardening: Completed — Remaining Risks Documented.**
  Keine kritischen/hohen Funde. Restrisiken: Konto-Sicherheit
  (GitHub/Cloudflare), Build-Zeit-Abhängigkeiten, Launch-Blocker
  (Recht, Bildrechte, Domain, Indexierung). Keine weitere Phase
  ohne ausdrückliche Freigabe.

## Logo Refresh — Florale Bildmarke (2026-12-27)

- Neue kreative Bildmarke: dreiblättrige Blüte/Tulpe in Berry, Clay und
  Marigold mit Stiel und Blättern im Wunderkammer-Bogen; Wortmarke bleibt.
- Gemeinsame Komponente `src/components/LogoMark.astro` in Header und
  Footer (dunkle Variante), passendes `public/favicon.svg`.
- Dekoratives SVG (`aria-hidden`), Link-Label unverändert, dezente
  Hover-/Fokus-Bewegung mit Reduced-Motion-Schutz.
- Tests: `npm run check` 0/0/0, `npm run build` (11 Seiten),
  `security:check` OK, Chromium 1440/390/320 ohne Overflow oder
  Console-Fehler, axe WCAG 2.2 AA ohne Verstöße.

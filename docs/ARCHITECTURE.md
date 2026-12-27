# Architektur & Konventionen — Phase 0

Stand: 27.12.2026. Dieses Dokument hält die technische Bestandsaufnahme und
die in Phase 0 getroffenen Entscheidungen fest. Verbindliche Produkt- und
Inhaltsregeln stehen in `../ROADMAP.md`.

## 1. Bestandsaufnahme vor Phase 0

- Repository `Ebram-Elgawly/die-wunderkammer`, Branch `main`.
- Ausgangs-HEAD: `c8ee1eb` („docs: add project roadmap and execution plan“),
  davor `e9ec40e` („Initial commit“).
- Inhalt: nur `README.md` (Platzhalter) und `ROADMAP.md`.
- Kein bestehender Code, keine Dependencies, keine Build- oder
  Deployment-Konfiguration, keine Assets. Es gab also keinen Stack zu
  erhalten und keine funktionierende Konfiguration zu ersetzen.

## 2. Gewählter Stack und Begründung

**Astro (statisch) + TypeScript strict + natives CSS.**

- Die Website ist eine inhalts- und bildgetriebene Multi-Page-Website ohne
  Shop, Login oder App-Logik. Statisches HTML pro Route ist dafür das
  schnellste und robusteste Modell: echte URLs, serverseitig gerenderter
  Inhalt, gute lokale SEO-Grundlage, kein Hydration-Ballast.
- Astro liefert standardmäßig **null JavaScript** an den Browser; interaktive
  Inseln können später gezielt und nur bei Bedarf ergänzt werden
  (Mobile-Menü, dezente Animationen), statt ein SPA-Framework zu erzwingen.
- Komponentenmodell und Datei-Routing passen zur geplanten Seitenstruktur
  (Home, Blumen, Hochzeit, Trauer, Event, Pflanzen & Accessoires, Über uns,
  Kontakt, Impressum, Datenschutz) und zu gemeinsamen Komponenten ab Phase 4.
- Eingebaute Bildoptimierung (`astro:assets`) unterstützt Phase 2/8
  (responsive WebP/AVIF-Varianten) ohne zusätzliche Bild-Pipeline.
- TypeScript strict schützt Datenmodelle (Site-Konfiguration, Routen,
  später Leistungen/FAQ) vor stillen Fehlern.
- Natives CSS mit Custom Properties vermeidet Framework-Overhead und hält
  das in Phase 1 definierte Designsystem direkt im Code abbildbar.
- Kein Tracker, keine externen Fonts/Embeds standardmäßig — passend zu
  DSGVO- und Performance-Zielen der Roadmap. Fonts werden in Phase 1
  lizenzgeprüft und selbst gehostet.

Alternativen verworfen: React/Vite SPA (unnötiges Client-JS, schwächere
SEO-/Multi-Page-Ergonomie für diesen Inhalt), Next.js (Server-/Hosting-
Komplexität ohne Bedarf), reines HTML ohne Build (Komponenten- und
Bildwiederholung über zehn Seiten), WordPress (Wartungs-/Sicherheitslast,
nicht Teil der Roadmap).

## 3. Architektur

- **Output:** `static`, Verzeichnis-URLs mit Trailing Slash
  (`/hochzeitsfloristik/`), Build-Ziel `dist/`.
- **Kein `site`-Wert** in `astro.config.mjs`, solange finale Domain und
  Hosting nicht vom Inhaber bestätigt sind; dadurch entstehen keine falschen
  Canonicals. `BaseLayout` setzt bis dahin standardmäßig
  `noindex, nofollow`, und `public/robots.txt` sperrt die Demo zusätzlich.
- **Layout:** `src/layouts/BaseLayout.astro` besitzt `<html lang="de">`,
  Meta-Grundgerüst (Title-Muster, Description, Robots), Skip-Link und
  `<main id="inhalt">`. Seiten liefern nur Titel, Beschreibung und Inhalt.
- **Daten:** `src/data/site.ts` ist die typisierte zentrale Konfiguration.
  Unbestätigte Geschäftsdaten (Telefon, E-Mail, Öffnungszeiten, Betreiber,
  Domain) werden dort **nicht** als Fakten eingetragen.
  `plannedRoutes` dokumentiert die geplante Informationsarchitektur, erzeugt
  aber noch keine dünnen Platzhalter-Seiten.
- **Seiten:** `src/pages/index.astro` ist nur ein technischer
  Phase-0-Platzhalter (kein Homepage-Design, Phase 5) plus `404.astro`.
- **Styles:** `src/styles/global.css` enthält nur Reset, lesbare Defaults,
  sichtbaren Fokus und `prefers-reduced-motion`. Farben/Typografie/Tokens
  sind Phase 1; die zwei neutralen Basiswerte sind keine Designentscheidung.
- **Deployment (Phase-2-Fix, 27.12.2026):** Cloudflare Workers Static
  Assets ohne Adapter/SSR/KV/Images. `wrangler.jsonc` (`name:
  die-wunderkammer`, `assets.directory: ./dist`, `not_found_handling:
  404-page`), Wrangler 4.177.0 exakt als devDependency gepinnt.
  Workers Builds: Build `npm run build`, Deploy `npx wrangler deploy`,
  Preview `npx wrangler preview`; lokales Ansehen via `npm run preview`
  (`wrangler dev`). Domain/Launch bleiben Launch-Blocker bis zur
  Inhaberbestätigung.

## 4. Konventionen

- **Dateien:** Routen und Datenmodule `kebab-case`
  (`hochzeitsfloristik.astro`, `site.ts`); Komponenten und Layouts
  `PascalCase` (`BaseLayout.astro`, später `SiteHeader.astro`).
- **Routen:** deutsche, sprechende Pfade mit Umlaut-Umschreibung
  (`ueber-uns`, `blumen-und-straeusse`), immer mit Trailing Slash.
- **Komponenten:** eine Verantwortung pro Datei in `src/components/`,
  Props als TypeScript-`interface Props`, keine Geschäftslogik in
  Präsentationskomponenten.
- **Daten vor Markup:** wiederkehrende Inhalte (Leistungen, FAQ, Öffnungs-
  zeiten nach Bestätigung) als typisierte Daten in `src/data/`, nicht als
  kopiertes HTML.
- **Bilder:** ab Phase 2 über `src/assets/` + `astro:assets`, sprechende
  Dateinamen, dokumentierte Alt-Texte und KI-Herkunft; nie als echte
  Laden-/Team-/Kundenfotos ausgeben.
- **SEO:** jede Seite eigener Titel + Description über `BaseLayout`;
  strukturierte Daten erst mit verifizierten Angaben (Phase 8).
- **Accessibility:** semantisches HTML, sichtbarer Fokus, ausreichende
  Kontraste, Tastaturbedienung, `prefers-reduced-motion` respektieren.
- **Wahrheit:** keine erfundenen Preise, Zeiten, Leistungen, Bewertungen
  oder Rechtsdaten; Platzhalter sichtbar als Demo kennzeichnen
  (Roadmap Abschnitt 2, 6, 9).
- **Git:** direkt auf `main`, keine Branches/PRs, klare Commit-Messages
  (`feat:`, `fix:`, `docs:`, `chore:`), Roadmap-Fortschritt nach jeder Phase
  aktualisieren.

## 5. Befehle und Prüfung

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # astro check (TypeScript strict)
npm run build    # statischer Build nach dist/
npm run preview   # Build + wrangler dev (lokal wie Cloudflare)
npm run deploy    # Build + wrangler deploy
```

Phase-0-Prüfung: `npm install`, `npm run check` und `npm run build`
ausgeführt; Ergebnisse und Commit-SHA stehen im Fortschrittsprotokoll der
`ROADMAP.md`.

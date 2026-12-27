# Die Wunderkammer — Website

Hochwertige, responsive Multi-Page-Website für Die Wunderkammer in Ravensburg
(Floristik, Pflanzen, ausgewählte Wohnaccessoires und Lifestyle-Produkte).

Die verbindliche Projektplanung steht in [`ROADMAP.md`](ROADMAP.md). Der
aktuelle Stand ist **Phase 2 — KI-Bildproduktion und Asset-Bibliothek**:
Designsystem und 16 dokumentierte KI-Bilder sind vorhanden, aber noch kein
Homepage-Design und keine veröffentlichten Geschäftsdaten.
Die Demo bleibt bis zur Inhaberbestätigung `noindex`.

## Tech Stack

- **Astro** (statischer Output) — Multi-Page-Website mit minimalem JavaScript
- **TypeScript** (strict) für Daten, Konfiguration und Komponenten-Props
- **Natives CSS** mit Custom Properties (Design-Tokens folgen in Phase 1)
- Kein UI-Framework, keine Tracker, keine externen Embeds standardmäßig

Begründung und Architektur: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Voraussetzungen

- Node.js `>=22.23.4` (siehe `.nvmrc`, entwickelt mit Node 24)
- npm `>=9.6.5`

## Befehle

```bash
npm install     # Abhängigkeiten installieren
npm run dev     # Entwicklungsserver (http://localhost:4321)
npm run check   # TypeScript-/Astro-Prüfung
npm run build   # Produktions-Build nach dist/
npm run preview # Build erzeugen und wie auf Cloudflare lokal ansehen (wrangler dev)
npm run deploy  # Build erzeugen und mit Wrangler deployen
```

## Projektstruktur

```text
src/
  components/   Wiederverwendbare UI-Komponenten (ab Phase 4)
  data/         Typisierte Site-Konfiguration und Daten (site.ts)
  layouts/      Seiten-Layouts (BaseLayout mit SEO-/noindex-Logik)
  pages/        Routen als Dateien (Multi-Page, Verzeichnis-URLs)
  styles/       Globale Styles (Designsystem ab Phase 1)
public/         Statische Dateien, die unverändert kopiert werden
docs/           Architektur- und Konventionsdokumentation
```

## Konventionen

Siehe [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): Dateinamen, Komponenten,
Routen, Datenhaltung, Bild- und SEO-Regeln sowie die verbindlichen
Wahrheitsregeln aus der Roadmap (keine erfundenen Geschäftsdaten, Platzhalter
sichtbar kennzeichnen, KI-Bilder nie als echte Aufnahmen ausgeben).

## Deployment (Cloudflare Workers Static Assets)

Das Projekt bleibt rein statisch (`output: "static"`), ohne Cloudflare-
Adapter, SSR, KV oder Images-Bindings. `wrangler.jsonc` zeigt mit
`assets.directory` auf `./dist`; Wrangler ist als devDependency exakt
gepinnt (4.177.0), damit Workers Builds dieselbe Version nutzt.

Cloudflare Workers Builds:

- Production branch: `main`
- Root directory: `/`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command: `npx wrangler preview` (erzeugt eine Cloudflare Preview
  für Nicht-Production-Branches; nicht mit lokalem `wrangler dev` verwechseln)

Lokal prüft `npx wrangler deploy --dry-run` die Konfiguration, ohne zu
deployen. Domain-, Hosting- und Launch-Verantwortung bleiben bis zur
Inhaberbestätigung offen; die Demo bleibt `noindex`.

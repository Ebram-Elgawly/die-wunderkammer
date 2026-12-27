# Die Wunderkammer — Website

Hochwertige, responsive Multi-Page-Website für Die Wunderkammer in Ravensburg
(Floristik, Pflanzen, ausgewählte Wohnaccessoires und Lifestyle-Produkte).

Die verbindliche Projektplanung steht in [`ROADMAP.md`](ROADMAP.md). Der
aktuelle Stand ist **Phase 0 — Repository- und Projektgrundlage**: technische
Basis ohne Homepage-Design, ohne Bilder und ohne veröffentlichte Geschäftsdaten.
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
npm run preview # Build lokal ansehen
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

## Deployment

Noch nicht eingerichtet. Domain-, Hosting- und Deployment-Verantwortung sind
Launch-Blocker in der Roadmap und werden erst nach Inhaberbestätigung
festgelegt. Der Build erzeugt ein rein statisches `dist/`, das auf jedem
statischen Hosting (EU) laufen kann.

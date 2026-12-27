# Phase 9 — Final QA, Cross-Browser Testing & Production Readiness

Stand: 27.12.2026. Geprüft: lokaler Production-Build (`dist/`,
Astro static, 11 Seiten inkl. 404) ab Commit `ab9c0dc` (Phase 8)
plus den Phase-9-Fixes unten; Live-Demo
https://die-wunderkammer.ebram-a.workers.dev/ (Deployment nach dem
Phase-9-Commit verifiziert, siehe ROADMAP). Kein Redesign, keine
neuen Features, Demo-Schutz (`noindex`) unverändert aktiv.

Legende: **Verified** = ausgeführt und gemessen · **Fixed** =
gefunden und behoben · **Partially verified** = eingeschränkt
geprüft · **Not tested** = nicht ausgeführt · **Owner** = braucht
Inhaber-Bestätigung.

## 1. Executive Summary

Die Website ist als Demo präsentationsreif: alle 10 Routen + 404 in
Chromium, Firefox und Playwright-WebKit ohne Overflow, Console-
Fehler oder axe-Verstöße; Lighthouse mobil Performance 99–100.
Zwei echte Befunde wurden behoben: (1) der aus Phase 8 bekannte
transiente Kontrast-Verstoß während der Reveal-Animation ist
strukturell beseitigt (Text wird nicht mehr per Opacity gefadet),
(2) zu kleine Berührungsziele (Textlinks 22 px, Breadcrumb 19 px,
Wordmarks 26–32 px) sind jetzt ≥ 44 px. Nicht verifiziert bleiben
echtes Safari/iOS, physische Geräte, VoiceOver/NVDA und
INP-Felddaten. Öffentlicher Launch bleibt durch Inhaber-/Rechts-/
Bildrechte-Punkte blockiert (`docs/OWNER-HANDOVER.md`).

## 2. Browser Compatibility — Verified (mit Grenze)

Playwright (headless), alle 10 Routen, 390 px + Breitenmatrix:

| Engine | Version | Routen | Overflow | Console-/Page-Fehler | Bilder | Menü/Esc/Fokus | Back/Forward/404 |
|---|---|---|---|---|---|---|---|
| Chromium | 161.0.8219.4 | 10/10, Status 200 | 0 | 0 | alle geladen, Alt vorhanden | OK | OK |
| Firefox | 162.0.1 | 10/10, Status 200 | 0 | 0 | alle geladen | OK | OK |
| WebKit (Playwright) | 27.2 | 10/10, Status 200 | 0 | 0 | alle geladen | OK | OK |

- **Safari selbst wurde nicht getestet** (kein macOS/iOS in dieser
  Umgebung). Playwright-WebKit ist die Engine-Familie von Safari,
  aber kein Ersatz für echtes Safari/iPhone-Safari-Verhalten
  (z. B. View Transitions, `100vh`-Verhalten, Scroll-Bouncing).
  Status: **Partially verified**.
- View Transitions: in Chromium per Navigation + Back/Forward
  verifiziert; Firefox/WebKit navigieren ohne Fehler (Fallback
  bzw. native Unterstützung, kein Blank-Screen beobachtet).
- Custom Cursor „Entdecken“ über verlinkten Bildern in Chromium
  verifiziert (Klasse `is-discover`); nativer Cursor bleibt
  sichtbar, `pointer-events: none`.
- Screenshots Desktop/Mobil in allen drei Engines visuell
  geprüft (Home, Kontakt, Trauer): keine Layout-Brüche,
  Typografie und Bildausschnitte konsistent.

## 3. Mobile Responsiveness — Verified (Emulation)

- Breiten 320/375/390/430/768/1024/1280/1440 px (Home) und
  390 px (alle Routen) in drei Engines: horizontaler Overflow 0.
- Mobiles Menü: öffnet als Panel, Fokus wandert hinein,
  `aria-expanded` korrekt, Escape schließt und gibt den Fokus an
  den Menü-Button zurück (alle drei Engines).
- Berührungsziele: **Fixed** — Textlinks (22 px), Breadcrumb-
  „Home“ (19 px) und Wordmarks (26–32 px) auf mindestens 44 px
  angehoben (`TextLink.astro`, `Breadcrumbs.astro`,
  `Header.astro`, `Footer.astro`); Nachmessung: keine Ziele
  unter 44 px Höhe mehr auf allen 10 Routen (390 px).
- Physische Geräte / echtes iPhone-Safari: **Not tested**.

## 4. Functional Testing — Verified

- Alle internen Links zeigen auf die 10 Routen (Inventar aus dem
  Build: keine Platzhalter-`#`-Links außer `#inhalt`/`#bereiche`);
  alle Ziele 200, unbekannte Route liefert gestylte 404 mit
  Status 404 und H1 „Dieses Fundstück gibt es hier nicht.“
- Kein Formular vorhanden (bewusst, kein bestätigter Empfänger) —
  Formular-Tests entfallen; keine Telefon-/E-Mail-/Social-Links,
  weil unbestätigt (**Owner**). Einziger externer Link:
  Google-Maps-Routenlink auf `/kontakt/` mit
  `rel="noopener noreferrer"` und Screenreader-Hinweis.
- Ohne JavaScript: H1, Volltext und Bilder sichtbar
  (Chromium, JS deaktiviert) — Inhalt hängt nicht an Animation.
- Keine fehlgeschlagenen Requests, keine Console-Fehler auf
  allen Routen in drei Engines.

## 5. Accessibility Testing — Verified / Fixed

- **Fixed (Phase-8-Restbefund):** axe meldete in Firefox während
  der Reveal-Animation 7 `color-contrast`-Knoten
  (Opacity-Übergang). Fix in `src/styles/motion.css`: Reveals
  animieren nur noch `transform`/`clip-path`, Text-Opacity bleibt
  durchgehend 1; das Pre-Hide von Überschriften/Karten vor dem
  Motion-Modul ist entfernt; Trauerfloristik erhält statt
  Opacity-Fade eine 6-px-Bewegung; Side-Label-Opacity .75 → 1.
  Nachmessung: axe **während** der Animation (250 ms nach Scroll)
  0 Verstöße in Chromium, Firefox und WebKit.
- axe WCAG 2.2 AA nach Settle: 0 Verstöße auf allen 10 Routen
  (Chromium) bzw. Home/Accessoires/Kontakt (Firefox/WebKit).
- Tastatur: Tab-Reihenfolge logisch (Skip-Link zuerst, dann
  Wordmark, Nav, Hero-CTAs, Bild-Links), Fokus-Outline 3 px
  solid auf allen geprüften Elementen, keine Fokusfallen außer
  dem gewollten mobilen Menü.
- Überschriften-Hierarchie ohne Sprünge, genau eine H1 je Seite,
  keine leeren Alt-Texte, keine namenlosen Links.
- `prefers-reduced-motion` (emuliert, drei Engines): keine
  versteckten Inhalte, Cursor und Progress-Bar aus.
- **Not tested:** VoiceOver (iOS/macOS), NVDA, 200-%-Zoom
  manuell, Windows-Kontrastmodus. Manuelle Checkliste für den
  Inhaber-Review: VoiceOver-Rotor (Überschriften/Links),
  Menü per VoiceOver öffnen/schließen, Formular — entfällt,
  200 % Zoom bei 1280 px ohne Overflow, Fokus-Sichtbarkeit auf
  dunklen Sektionen.

## 6. Animation Testing — Verified

- Hero-Reveal, Scroll-Reveals, Parallax, Custom Cursor,
  magnetische Buttons, Bild-Hover, View Transitions und
  Mikro-Interaktionen in Chromium/Firefox/WebKit ohne
  Console-Fehler; Inhalte verschwinden nie (Opacity-Fix oben,
  4-s-Sicherheitsnetz im Motion-Modul, Sichtbarkeit ohne JS).
- Reveal-Elemente, die in WebKit beim schnellen Scrollen noch
  nicht `is-visible` waren, sind seit dem Fix trotzdem lesbar
  (nur versetzt) und spätestens nach dem Sicherheitsnetz am
  Zielplatz (nach 5,2 s: 0 ausstehende Reveals, 0 mit Opacity 0).
- Keine neuen Animationen in Phase 9; keine Layout-Shifts durch
  Animation (CLS 0, siehe §8).

## 7. Image Optimization — Partially verified / Owner

- 16 KI-Bilder, WebP (Qualität 82) in SVG-Containern:
  3.267 KiB gesamt; die eingebetteten WebP-Dateien allein sind
  2.446 KiB — Base64-Overhead 25,1 %. Alle Bilder mit
  `width`/`height`, deutschem Alt-Text, Hero eager
  (`fetchpriority` gestaffelt), Rest lazy; alle laden in drei
  Engines fehlerfrei.
- Extraktion in echte `.webp`-Dateien ist über den
  GitHub-Connector nicht möglich (nur UTF-8-Text, Binärdateien
  würden korrumpieren). Stattdessen liegt jetzt ein getestetes
  Skript bereit: `scripts/extract-webp.mjs` (Dry-Run Standard,
  `--write` extrahiert 1:1 und schreibt Referenzen in `src/` um;
  an einer Kopie verifiziert: 16 Dateien, 9 Quelldateien
  aktualisiert, gültiges WebP). Ausführung ist ein Launch-Schritt
  mit normalem Git-Zugang, nach Rechteklärung.
- Keine `srcset`-Varianten, solange SVG-Container verwendet
  werden; nach Extraktion ergänzen. Herkunft/Rechte:
  `docs/IMAGE-CREDITS.md` — kommerzielle Lizenz **offen (Owner)**.
  Die Bilder zeigen keine reale Ladenfläche/Personen und sind im
  OG-Alt-Text als KI-Konzeptbild gekennzeichnet.

## 8. Performance Regression — Verified (Lab)

Lighthouse 13.9.1, lokaler Production-Build, simulierte
Drosselung. SEO 66 überall = beabsichtigtes Demo-`noindex`.

| Seite | Mobil Perf/A11y/BP/SEO | LCP | CLS | TBT | Desktop Perf | LCP | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 99/100/100/66 | 1,1 s | 0 | 140 ms | 98 | 1,1 s | 0 |
| `/blumen-und-straeusse/` | 100/100/100/66 | 0,9 s | 0 | 80 ms | 100 | 0,9 s | 0 |
| `/hochzeitsfloristik/` | 100/100/100/66 | 0,9 s | 0 | 0 ms | 99 | 0,9 s | 0 |
| `/kontakt/` | 99/100/100/66 | 1,0 s | 0 | 110 ms | 100 | 0,9 s | 0 |

Gegenüber Phase 8 (Home mobil Perf 99, LCP 1,1 s, CLS 0) keine
Regression; Desktop-Werte streuen je nach CPU-Last der Umgebung
(TBT), LCP/CLS stabil. INP: **nicht gemessen** (keine Felddaten,
Lab ohne Interaktion) — kein Wert behauptet. JS bleibt ein
kleines Motion-Modul, keine Tracker/Cookies/Webfonts.

## 9. Security and Demo Protection — Verified

- `noindex, nofollow` als Meta auf allen Seiten +
  `X-Robots-Tag` per `public/_headers` + crawlbares
  `robots.txt` (damit Direktiven gelesen werden) — unverändert.
- Impressum/Datenschutz: sichtbare Warnung „MUSTER – NICHT
  VERÖFFENTLICHUNGSREIF“, 14 bzw. 12 `[PLATZHALTER …]`-Stellen,
  keine real wirkenden Ersatzdaten (Build-Textsuche).
- Keine Secrets/`.env`/API-Keys im Repo, keine externen Skripte,
  kein `innerHTML`/`eval`, kein Storage/Tracking; CSP und
  weitere Security-Header aus Phase 8 unverändert.
- `npm audit` in dieser Umgebung weiterhin durch Registry-Policy
  blockiert (403, wie Phase 2/8); OSV-Ersatzbefund unverändert:
  nur `css-what`/`domutils` transitiv zur Build-Zeit
  (Astro/SVGO), kein Besuchercode, kein Force-Fix.

## 10. Known Issues

1. Echtes Safari/iOS und physische Geräte ungetestet (§2/§3).
2. VoiceOver/NVDA, 200-%-Zoom, Windows-Kontrastmodus ungetestet.
3. INP ohne Felddaten unbekannt; Desktop-Lighthouse-TBT streut
   umgebungsbedingt.
4. Bilder als SVG-Container (+25 % Größe, kein `srcset`) bis zur
   Launch-Extraktion per Skript.
5. Alle Inhaber-/Rechts-/Bildrechte-/Domain-Punkte offen
   (`docs/OWNER-HANDOVER.md` Abschnitt D).

## 11. Tests Not Performed

Echtes Safari (macOS/iOS), physische Smartphones/Tablets,
VoiceOver/NVDA/JAWS, manuelles 200-%-Zoom, Feldmessung
(CrUX/INP), Last-/Uptime-Tests der Live-Umgebung, Rechtsprüfung
der Mustertexte. Nichts davon wird als bestanden behauptet.

## 12. Final Technical Readiness Assessment

**Bereit für die Präsentation beim Inhaber als Demo.** Die
Website ist in drei Browser-Engines funktional, barrierearm nach
automatisierter WCAG-2.2-AA-Prüfung, schnell im Lab und ehrlich
als Demo gekennzeichnet. **Nicht bereit für öffentlichen
Launch**, bis Inhaber-Daten, Rechtstexte, Bildrechte und Domain
geklärt sind und die Indexierung ausdrücklich freigegeben wird.
Nächster Schritt ist die Inhaber-Prüfung anhand von
`docs/OWNER-HANDOVER.md` — keine weitere Entwicklungsphase ohne
ausdrückliche Freigabe.

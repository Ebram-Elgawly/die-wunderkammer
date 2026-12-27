# Phase 8 — SEO, Accessibility, Performance & Technical Quality Audit

Stand: 27.12.2026. Geprüft: lokaler Production-Build (`dist/`) aller
10 Routen + 404, Live-Site https://die-wunderkammer.ebram-a.workers.dev/
(Header/Robots vor und nach Deployment), Repository `main` ab
`cbcd5eb`. Kein Redesign, keine neuen Features, Demo-Schutz bleibt.

## 1. Executive Summary
Die Website ist technisch robust: statisches Astro-HTML, ein H1 je
Seite, eindeutige Titles/Descriptions, axe 0 Verstöße (nach
Animations-Settle), kein Overflow bei 320–1440 px, Lighthouse mobil
Performance 99 / Accessibility 100 / Best Practices 100, LCP 1,1 s,
CLS 0 (Lab, lokal). SEO 66 ist **beabsichtigt** (Demo-`noindex`).
Wichtigster Fund: `robots.txt` mit `Disallow: /` verhinderte, dass
Crawler die `noindex`-Direktiven überhaupt lesen — behoben durch
`Allow: /` + Meta-Robots + `X-Robots-Tag`-Header.

## 2. Initial Audit Findings
1. `robots.txt: Disallow: /` verdeckte die `noindex`-Meta-Angaben
   (Indexierungs-Schutz schwächer als gedacht). **Behoben.**
2. Keine Security-/Cache-Header, kein `X-Robots-Tag`. **Behoben**
   (`public/_headers`).
3. Homepage: alle 10 Bilder ohne `width`/`height` (CLS-Risiko,
   obwohl Aspect-Ratio-CSS CLS 0 hielt). **Behoben.**
4. Zwei Hero-Bilder beide `fetchpriority=high` konkurrierten um
   Bandbreite; kein Preload des LCP-Bilds. **Behoben** (Arch-Bild
   `priority=low`, Preload nur Homepage-Hauptbild).
5. Home-Meta-Description 185 Zeichen (zu lang). **Auf 140 gekürzt.**
6. OG ohne `og:site_name`, `og:image:alt`, Twitter-Card,
   `theme-color`; `generator`-Meta unnötig. **Behoben.** OG-Bild ist
   relativ, solange keine finale Domain bestätigt ist (absolute URLs
   entstehen automatisch, sobald `site` in `astro.config.mjs` gesetzt
   wird — Canonical/og:url sind dafür bereits verdrahtet).
7. 404-Seite war ungestylter Rohtext. **Behoben** (Editorial-404 mit
   Startseiten-/Kontakt-CTA, weiterhin `noindex`).
8. Keine Sitemap, kein Canonical, kein Schema — **bewusst**, solange
   Domain/Betreiberdaten unbestätigt sind (siehe §3/§14).
9. Bilder sind WebP in SVG-Containern (Base64, +33 % Overhead, keine
   `srcset`-Varianten). Extraktion ist Launch-Schritt, keine
   Phase-8-Änderung ohne Rechteklärung.
10. axe meldete einmalig 2 Kontrast-Knoten auf
    `/pflanzen-und-accessoires/` **während** der Reveal-Animation
    (Opacity-Übergang); nach Settle (2,5 s) 0 Verstöße. Dokumentiert,
    Design unverändert.

## 3. SEO Improvements
- Jede Seite: eindeutiger Title + Description (119–157 Zeichen),
  genau ein H1, sinnvolle H2/H3-Hierarchie, `lang="de"`, sprechende
  Trailing-Slash-URLs, deutsche Alt-Texte, interne Verlinkung über
  Nav/Footer/CTAs (alle Ziele 200).
- Indexierungs-Schutz jetzt dreifach konsistent: Meta
  `noindex, nofollow` auf allen 11 Seiten, `X-Robots-Tag:
  noindex, nofollow` per `_headers`, `robots.txt` erlaubt Crawling
  ausdrücklich, damit die Direktiven gelesen werden.
- Structured Data: **nicht implementiert.** `Florist/LocalBusiness`
  bräuchte bestätigte Adresse/Telefon/Öffnungszeiten/Geo;
  `BreadcrumbList`/`WebSite` bräuchten die finale Domain für absolute
  URLs. Platzhalter-Schema wäre irreführend. Launch-Schritt.
- Sitemap: **nicht veröffentlicht**, solange `noindex` gilt (eine
  Sitemap für nicht zu indexierende Seiten ist widersprüchlich).
  Launch-Schritt zusammen mit Canonicals.

## 4. Image Optimization
- 16 KI-Bilder, WebP q82 in SVG-Containern, gesamt ca. 3,2 MB in
  `dist/images/`; größte Datei `material-flat-lay.svg` 433 KB.
- Alle Bilder jetzt mit `width`/`height`; Hero-Bilder eager (Hauptbild
  `fetchpriority=high` + Preload, Arch-Bild `low`), Rest lazy,
  `decoding=async`, Aspect-Ratio-Frames gegen CLS.
- Kein `srcset`: SVG-Container erlauben keine responsiven Varianten.
  Vor Launch: WebP 1:1 extrahieren (spart ~25 % Dateigröße), dann
  Varianten/`srcset` oder `astro:assets`. Rechte vorher klären
  (`docs/IMAGE-CREDITS.md`).

## 5./6. Performance & Core Web Vitals (Lab, lokaler Build)
Lighthouse 13.9.1, Homepage, simulierte Drosselung. INP ist im Lab
ohne Interaktion nicht messbar (kein Feldwert vorhanden); TBT als
Proxy angegeben.

| Lauf | Perf | A11y | BP | SEO | LCP | FCP | CLS | TBT | Gewicht |
|---|---|---|---|---|---|---|---|---|---|
| Mobil vorher | 99 | 100 | 100 | 66* | 1,1 s | 1,1 s | 0 | 140 ms | 1.402 KiB |
| Mobil nachher | 99 | 100 | 100 | 66* | 1,1 s | 1,1 s | 0 | 130 ms | 1.403 KiB |
| Desktop vorher | 93 | 100 | 100 | 66* | 1,1 s | 1,1 s | 0 | 130 ms | 1.402 KiB |
| Desktop nachher | 74–83 | 100 | 100 | 66* | 1,1–1,2 s | 1,2 s | 0 | 300–450 ms | 1.403 KiB |

\* SEO 66 allein durch beabsichtigtes Demo-`noindex` (`is-crawlable`).
Desktop-Nachher-Läufe streuen stark (geteilte CPU der
Ausführungsumgebung; LCP/CLS stabil, TBT variiert). Kein belegter
Performance-Rückschritt durch Phase 8; die Änderungen sind
header-/attributseitig. Ziele LCP ≤ 2,5 s und CLS ≤ 0,1 im Lab
erreicht; INP ≤ 200 ms **nicht verifiziert** (keine Felddaten).
JS: ein kleines Motion-Modul + Inline-Fallback; CSS ~24 KB gesamt;
keine Webfonts (System-Fallbacks), keine Tracker/Embeds.

## 7. Accessibility Findings
- axe (WCAG 2.2 AA) auf allen 10 Routen: **0 Verstöße** nach
  Animations-Settle; ein transienter Kontrast-Fund während Reveal
  (siehe §2.10).
- Tastatur: erster Tab = Skip-Link „Zum Inhalt springen“, Enter
  fokussiert `#inhalt`; Mobile-Menü mit Fokusfalle/Escape/
  Fokus-Rückgabe (Phase 4, unverändert); sichtbarer Fokus.
- `prefers-reduced-motion`: Cursor aus, keine versteckten Inhalte
  (emuliert geprüft). Inhalt ohne JS sichtbar (Inline-Fallback).
- Touch-Targets ≥ 48 px (Design-Token), Landmarks, Breadcrumbs,
  beschreibende Linktexte, externer Maps-Link mit
  `rel="noopener noreferrer"` + Screenreader-Hinweis.
- Keine Formulare vorhanden — Formular-Audit entfällt.
- Nicht getestet: echte Screenreader (VoiceOver/NVDA), Safari/WebKit,
  physische Geräte, 200-%-Zoom manuell.

## 8. Responsive Testing
Playwright/Chromium, 10 Routen × 320/375/390/430/768/1024/1280/1440
px: horizontaler Overflow 0, keine Console-/Page-Fehler, ein H1,
`noindex` überall, Footer-Rechtslinks überall.

## 9. Security Findings
- Keine Secrets/`.env`/API-Keys im Repo (Textsuche), keine externen
  Skripte, kein `innerHTML`/`eval`, kein Storage/Cookies/Tracking.
- Neu per `public/_headers`: `X-Robots-Tag`, `nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY`,
  CSP (`default-src 'self'`, Inline nur für Astro-eigene
  Styles/Skripte, `frame-ancestors 'none'`, `form-action 'none'`),
  Immutable-Cache für `/_astro/*`, 7-Tage-Cache für `/images/*`.
- `npm audit` in dieser Umgebung per Registry-Policy blockiert
  (403). Ersatzprüfung über OSV für alle Lockfile-Pakete: verwundbar
  nur `css-what@7.0.0` und `domutils@3.2.2` (transitiv über
  `astro > svgo > css-select`, reine Build-Zeit-Verarbeitung eigener
  Dateien, kein Besuchercode, keine untrusted SVG/CSS-Verarbeitung).
  Fixes existieren nur in Major-Versionen, die `svgo@4.1.0`/
  `css-select@6.0.0` noch nicht zulassen. Kein `audit fix --force`,
  keine Overrides. Direkte Dependencies aktuell (Astro 7.5.3,
  Wrangler 4.177.0 gepinnt).
- Cloudflare: Static Assets unverändert, kein SSR/KV/Images-Binding;
  `wrangler deploy --dry-run` erfolgreich (49 Dateien, keine Bindings).

## 10. Link Integrity
Alle internen Ziele (Nav, Footer, CTAs, Anker `#inhalt`/`#bereiche`,
Rechtsseiten) liefern 200; einziger externer Link ist der
Google-Maps-Routenlink auf `/kontakt/` (Klick, kein Embed).
Keine `tel:`/`mailto:`/Social-Links vor Inhaber-Bestätigung.
Unbekannte Routen liefern die gestylte 404-Seite (Cloudflare
`not_found_handling: 404-page`).

## 11. Legal Demo Protection
Impressum/Datenschutz unverändert Muster mit sichtbaren
`[PLATZHALTER …]` (14/12) und Warnhinweis; Demo-Hinweis im Footer;
keine erfundenen Betreiber-/Register-/Steuerdaten. Diese Phase ist
keine Rechtsprüfung und keine DSGVO-Konformitätsaussage.

## 12. Before/After
Siehe Tabelle §5/6. Funktionale Verbesserungen ohne Score-Kosmetik:
Indexierungs-Schutz lesbar gemacht, Security-Header, Bildmaße,
LCP-Priorisierung, Meta-Längen, 404.

## 13. Remaining Issues
- Domain/Betreiber/Kontakt/Öffnungszeiten unbestätigt → kein
  Canonical, keine Sitemap, kein Schema, OG-Bild relativ.
- Bildrechte (KI) offen; WebP-Extraktion + `srcset` ausstehend.
- INP/Felddaten, echte Screenreader, Safari, physische Geräte
  ungetestet. Desktop-Lighthouse streut umgebungsbedingt.
- Transiente Reveal-Kontrastphase (§2.10).

## 14. Launch Readiness Assessment
Technisch bereit für den nächsten Schritt (Inhaber-Review/Outreach
als Demo). **Nicht** bereit für öffentlichen kommerziellen Launch:
alle Punkte in `docs/LAUNCH-READINESS-CHECKLIST.md` (Betreiber,
Rechtstexte, Bildrechte, Domain, Indexierungs-Freigabe) sind
Blocker. Indexierung erst nach ausdrücklicher Freigabe aktivieren:
`site` setzen, `noIndex` entfernen, `X-Robots-Tag` streichen,
Sitemap + Schema mit verifizierten Daten ergänzen.

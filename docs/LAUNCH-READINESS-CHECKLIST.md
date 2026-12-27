# Launch Readiness Checklist — Die Wunderkammer

Stand: 27.12.2026 (Phase 8). Die Website ist eine **Demo mit
`noindex`-Schutz**. Kein Punkt unten darf durch Annahmen ersetzt
werden; erst Inhaber-Bestätigung, dann Launch.

## Technisch abgeschlossen (verifiziert)
- [x] Statischer Astro-Build, 11 Seiten, `npm run check` 0/0/0
- [x] Responsive 320–1440 px ohne Overflow, axe WCAG 2.2 AA 0
- [x] Lighthouse mobil Perf 99 / A11y 100, LCP 1,1 s, CLS 0 (Lab)
- [x] Indexierungs-Schutz: Meta-`noindex` + `X-Robots-Tag` +
      crawlbares `robots.txt`
- [x] Security-Header/CSP/Cache-Regeln (`public/_headers`)
- [x] Alle internen Links 200, gestylte 404, keine Tracker/Cookies

## Geschäftsinformationen — Inhaber-Bestätigung nötig
- [ ] Rechtsform, Inhaber/Verantwortliche Person
- [ ] Ladungsfähige Geschäftsanschrift (Roßbachstraße 1 bestätigen)
- [ ] Telefon, E-Mail, ggf. WhatsApp (Veröffentlichung freigeben)
- [ ] Öffnungszeiten inkl. Sonntag/Feiertage
- [ ] Leistungen, Lieferung, Vorlaufzeiten, Preise (falls gezeigt)
- [ ] Standort-Widerspruch Argenbühl/Wangen/Isny klären
- [ ] Google Business Profile: Inhaberschaft + Datenabgleich

## Rechtliche Informationen — Prüfung nötig
- [ ] Impressum-Platzhalter ersetzen, § 5 DDG-Angaben final prüfen
- [ ] Datenschutzerklärung finalisieren (Verantwortlicher, Hosting-
      Vertrag/DPA mit Cloudflare, Log-Speicherdauer, Drittland)
- [ ] BFSG-Anwendbarkeit (Unternehmensgröße/Funktion) bewerten
- [ ] Preisangaben-Verordnung, falls Preise veröffentlicht werden
- [ ] Rechtsprüfung der finalen Texte (keine Muster mehr)

## Bild- und Inhaltsrechte — Bestätigung nötig
- [ ] KI-Bildrechte/Lizenz für kommerzielle Nutzung dokumentieren
      (`docs/IMAGE-CREDITS.md`, Status offen)
- [ ] Echte Ladenfotos vs. KI-Konzeptbilder entscheiden
- [ ] Marken-/Logo-Rechte, falls Marken genannt werden
- [ ] WebP-Extraktion aus SVG-Containern + responsive Varianten

## Produktions-Konfiguration
- [ ] Finale Domain bestätigen, `site` in `astro.config.mjs` setzen
      (aktiviert Canonical/absolute OG-URLs automatisch)
- [ ] Hosting-/Domain-Inhaberschaft und Cloudflare-Konto klären
- [ ] Kontaktformular nur mit bestätigtem Empfänger/Backend + DSGVO
- [ ] Sitemap erzeugen und in `robots.txt` verlinken
- [ ] Schema.org `Florist` nur mit verifizierten Daten (Adresse,
      Telefon, Öffnungszeiten, Geo), danach validieren

## Indexierungs-Freigabe (letzter Schritt, ausdrückliche Freigabe)
- [ ] `defaultNoIndex`/`noIndex` entfernen (BaseLayout/site.ts)
- [ ] `X-Robots-Tag` aus `public/_headers` entfernen
- [ ] Demo-Hinweise und Muster-Warnungen entfernen
- [ ] Search Console einrichten, Sitemap einreichen, Indexierung
      nach Livegang kontrollieren

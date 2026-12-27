# Security Audit Report — Die Wunderkammer

Stand: 27.12.2026. Geprüft: Quellcode, Konfiguration, Lockfile,
Build-Artefakt (`dist/`), Live-Deployment
(https://die-wunderkammer.ebram-a.workers.dev/). Keine destruktiven Tests,
kein Pentest gegen Cloudflare-Infrastruktur. Dies ist keine Garantie für
absolute Sicherheit und keine DSGVO-Zertifizierung.

## Executive Summary

Statische Website ohne Backend, Formulare, Konten, Cookies oder Tracking —
die Angriffsfläche ist klein. Hauptbefund war eine CSP mit
`'unsafe-inline'` für Scripts und Styles. Sie wurde beseitigt: Styles und
gebündelte Scripts werden jetzt als externe Dateien ausgeliefert, der
einzige Inline-Boot-Script ist per SHA-256-Hash freigegeben. Zusätzlich
HSTS, COOP/CORP, erweiterte Permissions-Policy, exakte
Abhängigkeits-Pins, Dependabot und ein automatisiertes Security-Gate
(`npm run security:check`). Keine Secrets, keine kritischen oder hohen
Funde. Verbleibende Risiken sind Konto-Sicherheit (GitHub/Cloudflare),
Build-Zeit-Abhängigkeiten und die offenen Launch-Punkte (Recht, Bildrechte,
Domain).

## Threat Model Summary

Siehe `docs/SECURITY-THREAT-MODEL.md`. Relevante Bedrohungen: XSS,
Clickjacking, Supply-Chain, Secret-Exposure, Deployment-Übernahme,
Information Disclosure, Privacy. Nicht anwendbar: CSRF, Injection,
Open Redirect, Formular-/API-Missbrauch (kein Server/Formular).

## Application Security

- Kein `innerHTML`, `eval`, `new Function`, `set:html`, keine
  URL-Parameter-Verarbeitung, keine Client-Daten, kein Debug-Output.
- Einziger externer Link: Google-Maps-Route auf `/kontakt/`
  (`target="_blank" rel="noopener noreferrer"` über `TextLink`).
- Keine Formulare → kein Backend erfunden; CSP `form-action 'none'`.
- Keine Source Maps im Build, keine internen Pfade/Stacktraces.

## Cloudflare Security

- `wrangler.jsonc`: nur Static Assets aus `./dist`, `404-page`,
  Compatibility Date 2026-12-27, keine Bindings (kein KV/D1/R2),
  keine Umgebungsvariablen.
- Wrangler 4.177.0 exakt als devDependency gepinnt (kein unkontrolliertes
  `npx`-Latest im Projekt; Dashboard-Deploy nutzt das Lockfile).
- Live geprüft: `/.env` und `/ROADMAP.md` → 404 mit Security-Headern;
  interne Docs werden nicht deployed.
- Inhaber-Aufgaben (nicht im Repo lösbar): „Always Use HTTPS" prüfen,
  Konto-2FA, minimale API-Token-Rechte, Deployment-Berechtigungen.

## Security Headers & CSP

`public/_headers` (alle Routen):

```
X-Robots-Tag: noindex, nofollow
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: accelerometer=(), autoplay=(), camera=(), … (19 Features deaktiviert)
X-Frame-Options: DENY
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
X-Permitted-Cross-Domain-Policies: none
Content-Security-Policy: default-src 'none';
  script-src 'self' 'sha256-+kkV2W1UQV/D1JbpMe2zynv7jJD3vQ3hhqbhba+UMis=';
  style-src 'self'; img-src 'self'; font-src 'self';
  connect-src 'none'; media-src 'none'; object-src 'none';
  frame-src 'none'; worker-src 'none'; manifest-src 'self';
  base-uri 'none'; form-action 'none'; frame-ancestors 'none'
```

- Kein `unsafe-inline`, kein `unsafe-eval`, keine Wildcards, kein `data:`.
  Möglich durch `build.inlineStylesheets: 'never'` +
  `vite.build.assetsInlineLimit: 0` (astro.config.mjs) und lokales
  `/favicon.svg` statt Data-URI.
- Der eine Hash deckt den Inline-Boot-Script in `BaseLayout.astro`
  (setzt `html.js`, 1,5-s-Sicherheitsnetz). Ändert er sich,
  schlägt `npm run security:check` fehl und der Hash ist bewusst
  zu aktualisieren.
- HSTS ohne `preload`: geteilte `workers.dev`-Domain; Preload erst mit
  eigener Domain und Inhaber-Entscheidung.
- `upgrade-insecure-requests` wurde getestet und wieder entfernt: Es
  bricht lokale HTTP-Previews in WebKit/Safari (Assets werden auf HTTPS
  hochgestuft und schlagen fehl). HTTPS-Erzwingung gehört in Cloudflare
  („Always Use HTTPS", Inhaber-Prüfung).
- Cache: `/_astro/*` immutable (gehashte Dateinamen), `/images/*` 7 Tage,
  HTML `must-revalidate` (Cloudflare-Standard, live bestätigt).

## Dependency Audit

- Direkt: `astro` 7.5.3 (einzige Runtime-Abhängigkeit, Build-Zeit),
  dev: `@astrojs/check` 0.9.12, `typescript` 6.0.3, `wrangler` 4.177.0 —
  jetzt alle exakt gepinnt (vorher Caret-Ranges), Lockfile v3,
  457 Lockfile-Einträge / 450 eindeutige Pakete.
- `npm audit`: in dieser Umgebung durch Registry-Policy blockiert
  (403 auf den Audit-Endpunkt) — kein Ergebnis vorgetäuscht.
- Ersatzprüfung OSV (alle 450 Pakete): nur `css-what@7.0.0`
  (3 Advisories) und `domutils@3.2.2` (6 Advisories), transitiv über
  `astro > svgo > css-select`. Reine Build-Zeit-Werkzeuge; die Website
  verarbeitet kein fremdes SVG/CSS, kein Besucher-Code betroffen.
  Fixes existieren nur in Major-Versionen, die `svgo@4.1.0`/
  `css-select@6.0.0` noch nicht zulassen; kein `audit fix --force`,
  keine erzwungenen Overrides. Bei Astro/SVGO-Update erneut prüfen.
- `npm outdated`: nur TypeScript-Major (7.1.2) verfügbar — kein
  Sicherheitsgrund für ein ungeprüftes Major-Upgrade.
- Install-Scripts: `esbuild`, `fsevents`, `workerd` (bekannte
  Build-Werkzeuge). `.npmrc`: `save-exact=true`, `engine-strict=true`.
- `.github/dependabot.yml`: wöchentliche npm-Update-PRs (max. 5).

## Secrets Review

- Muster-Scan des Repos (Keys/Tokens/Passwörter/Private Keys):
  keine Funde (nur Design-„Tokens").
- Keine `.env`/`.dev.vars` im Projekt; `.gitignore` deckt sie ab.
- Keine GitHub-Actions-Workflows, keine Actions-Secrets.
- Git-Historie lokal nicht vollständig verfügbar (Snapshot-Arbeitskopie);
  GitHub Secret Scanning/Push Protection ist vom Inhaber zu prüfen —
  nicht als geprüft behauptet.

## Privacy Review (technisch, keine Rechtsberatung)

- Keine Cookies (kein `Set-Cookie` live), kein Local/Session Storage,
  keine Analytics/Tracker, keine externen Fonts (System-Fonts),
  keine Embeds, keine externen Requests beim Laden.
- Einziger Drittland-/Drittanbieter-Kontakt: Google Maps erst nach
  Klick auf den Routenlink; Cloudflare als Hoster inkl. NEL-Header
  (`Report-To`/`Nel` an Cloudflare, live beobachtet).
- Kein Cookie-Banner nötig, solange das so bleibt — das ist keine
  DSGVO-Konformitätsaussage. `Datenschutz`/`Impressum` bleiben Muster
  mit Platzhaltern; Logfile-Speicherdauer, DPA/AVV, Verantwortlicher
  sind Launch-Blocker (`docs/LEGAL-LAUNCH-CHECKLIST.md`).

## Security Testing Results

- `npm ci` OK; `npm run check` 0/0/0; `npm run build` 11 Seiten OK.
- `npm run security:check` (neu): CSP ohne unsafe-*/Wildcards/`data:`,
  alle Pflicht-Header, kein Inline-Style, Inline-Scripts nur gehasht,
  keine externen Ressourcen, keine internen Dateien in `dist/`,
  `noindex` auf allen Seiten — OK.
- Browser-Test gegen `wrangler dev` (echte Header): Chromium 161,
  Firefox 162, WebKit 27.2 × 11 Routen (390 px): keine CSP-Verstöße,
  keine Console-/Page-Errors (außer erwartetes 404), Motion aktiv,
  mobiles Menü Öffnen/Escape OK. Echtes Safari/iOS nicht getestet.
- Live-Header vor dem Fix geprüft (CSP mit `unsafe-inline`, kein HSTS);
  Post-Deployment-Verifikation siehe Abschnitt unten.

## Vulnerabilities Found & Fixes Implemented

1. **CSP `unsafe-inline` (Script+Style)** → externe Assets + Hash-CSP.
2. **Kein HSTS** → 1 Jahr + includeSubDomains.
3. **Keine COOP/CORP**, schmale Permissions-Policy → ergänzt/erweitert.
4. **Caret-Ranges** bei Abhängigkeiten → exakte Pins + `.npmrc`.
5. **Kein automatisiertes Gate** → `scripts/check-security.mjs`.
6. **Data-URI-Favicon** (erzwang `img-src data:`) → `/favicon.svg`.

Keine kritischen/hohen Funde; keine Secrets rotiert (keine gefunden).

## Remaining Risks & Recommendations

- Konto-Sicherheit GitHub/Cloudflare (2FA, Branch Protection auf `main`,
  Secret Scanning, minimale Rechte) — Inhaber, höchste Priorität.
- Build-Zeit-Supply-Chain (Install-Scripts, `css-what`/`domutils`
  Advisories) — Dependabot + OSV/`npm audit` bei jedem Update.
- Launch-Blocker: Rechtsidentität, Datenschutz-Fakten (Cloudflare-DPA,
  Logfiles), Bildrechte, Domain, Indexierungs-Freigabe.
- Vor öffentlichem Launch: CSP/HSTS auf eigener Domain erneut prüfen,
  `security.txt` mit echter Kontaktadresse ergänzen, echtes
  Safari/iOS + Screen Reader testen.

## Post-Deployment Verification (2026-12-27, 21:03 CET)

Unabhängige Nachprüfung der Live-Deployment
`https://die-wunderkammer.ebram-a.workers.dev/` gegen Commit
`06e469889bafd5cbcb0706aee324b33579be8410` (HEAD von `main` zum
Prüfzeitpunkt). Keine Codeänderung nötig — keine Abweichung gefunden.

### Live-Response-Header (Startseite, HTTP 200)

- `Content-Security-Policy: default-src 'none'; script-src 'self'
  'sha256-+kkV2W1UQV/D1JbpMe2zynv7jJD3vQ3hhqbhba+UMis='; style-src
  'self'; img-src 'self'; font-src 'self'; connect-src 'none';
  media-src 'none'; object-src 'none'; frame-src 'none';
  worker-src 'none'; manifest-src 'self'; base-uri 'none';
  form-action 'none'; frame-ancestors 'none'` — exakt wie in
  `public/_headers` des geprüften Commits, ohne `unsafe-inline`,
  ohne `unsafe-eval`, ohne Wildcard-Quellen.
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy:` 19 Features deaktiviert (u. a. camera,
  microphone, geolocation, payment, usb)
- `X-Frame-Options: DENY`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`
- `X-Robots-Tag: noindex, nofollow` (Demo-Schutz aktiv)
- Kein `Set-Cookie`.

### Interne Dateien nicht öffentlich

`/.env`, `/ROADMAP.md`, `/docs/SECURITY-AUDIT-REPORT.md` und
`/docs/OWNER-HANDOVER.md` liefern live HTTP 404 (mit denselben
Security-Headern).

### Seiten und Assets

- Alle 10 Inhaltsseiten HTTP 200 mit Titel, genau einem H1,
  Viewport-Meta, `noindex` und Navigation: `/`,
  `/blumen-und-straeusse/`, `/hochzeitsfloristik/`,
  `/trauerfloristik/`, `/eventfloristik/`,
  `/pflanzen-und-accessoires/`, `/ueber-uns/`, `/kontakt/`,
  `/impressum/`, `/datenschutz/`.
- Unbekannte Route liefert HTTP 404 mit der gestalteten
  404-Seite („Seite nicht gefunden“, `noindex`); `/404.html`
  leitet per 307 auf `/404` weiter. Damit sind alle 11 gebauten
  Seiten live erreichbar.
- Alle 33 referenzierten Assets (CSS, JS, Bilder) HTTP 200;
  alle 10 internen Linkziele HTTP 200.
- Motion-/Mobile-Evidenz auf Asset-Ebene: ausgeliefertes CSS/JS
  enthält `prefers-reduced-motion`, View Transitions,
  IntersectionObserver-Reveals und responsive `@media`-Regeln;
  mobiles Menü ist im Markup vorhanden (`aria-expanded`).
  Diese Nachprüfung war HTTP-/Asset-basiert; ein erneuter
  visueller Browser-/Gerätetest wurde in diesem Schritt nicht
  durchgeführt (Browser-Ergebnisse der Security-Phase oben
  bleiben die Referenz; echtes Safari/iOS weiterhin ungetestet).

### Ergebnis

Live-Deployment entspricht Commit `06e4698`. Keine
Deployment-Abweichung, keine Codeänderung, Demo-`noindex`
unverändert aktiv.

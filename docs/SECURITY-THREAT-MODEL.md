# Security Threat Model — Die Wunderkammer

Stand: 27.12.2026. System: statische Astro-Website (11 Seiten), Cloudflare
Workers Static Assets, kein Backend, keine Formulare, keine Konten, keine
Cookies, kein Tracking, keine externen Ressourcen. Einziger externer Link:
Google-Maps-Routenlink auf `/kontakt/` (nur per Klick). Demo mit
`noindex, nofollow`.

## Angriffsfläche (Inventar)

- **Anwendung:** 11 statische HTML-Seiten, 2 gebündelte JS-Dateien
  (Menü, Motion), 1 gehashter Inline-Boot-Script, externe CSS-Dateien,
  16 lokale Bilder (WebP in SVG-Containern), lokales Favicon.
  Keine Nutzereingaben, keine URL-Parameter-Verarbeitung, kein
  `innerHTML`/`eval`, kein `localStorage`/Cookies, keine API-Aufrufe.
- **Infrastruktur:** Cloudflare Workers Static Assets (`wrangler.jsonc`,
  nur `assets.directory: ./dist`), keine KV/D1/R2, keine Worker-Logik,
  keine Umgebungsvariablen/Secrets im Projekt.
- **Lieferkette:** npm-Abhängigkeiten nur zur Build-Zeit (Astro, Wrangler,
  TypeScript, @astrojs/check), Lockfile v3, exakte Versionen.
- **Deployment:** GitHub `main` → Cloudflare Workers Builds
  (`npm run build`, `npx wrangler deploy`).

## Bedrohungen

| Bedrohung | Szenario | Auswirkung | Schutz | Restrisiko |
|---|---|---|---|---|
| XSS | Eingeschleuster Script-Code auf einer Seite | Session-/Content-Manipulation (keine Sessions vorhanden) | Kein User-Content, kein `innerHTML`, CSP `script-src 'self'` + 1 Hash, kein `unsafe-inline`/`unsafe-eval` | Niedrig: nur über kompromittiertes Repo/Build möglich |
| Clickjacking | Einbettung in fremde Seite (Phishing-Rahmen) | Täuschung von Besuchern | `frame-ancestors 'none'`, `X-Frame-Options: DENY` | Vernachlässigbar |
| MIME-Sniffing | Falsch deklarierte Assets als Script ausgeführt | XSS-ähnlich | `X-Content-Type-Options: nosniff`, CSP | Vernachlässigbar |
| Supply-Chain | Kompromittiertes npm-Paket zur Build-Zeit | Manipuliertes Build-Artefakt | Exakte Pins, Lockfile, `npm ci`, Dependabot, `.npmrc` `save-exact`/`engine-strict`, OSV-Scan | Mittel-niedrig: Build läuft mit Install-Scripts (esbuild/workerd/fsevents) |
| Secret-Exposure | Versehentlich committete Keys | Kontoübernahme | Keine Secrets im Projekt nötig; `.gitignore` für `.env*`/`.dev.vars*`; Muster-Scan ohne Funde | Niedrig; GitHub Secret Scanning vom Inhaber zu aktivieren/prüfen |
| Deployment-Übernahme | Fremdzugriff auf GitHub/Cloudflare-Konto | Defacement, Malware-Verteilung | Außerhalb des Repos: 2FA, Branch Protection, minimale Token-Rechte (Inhaber-Aufgaben) | Mittel: hängt allein an Kontosicherheit |
| Information Disclosure | Interne Dateien öffentlich (`.env`, Docs, Source Maps) | Informationsleck | `dist/` enthält nur Seiten/Assets; `security:check` prüft Lecks; live `.env`/`ROADMAP.md` → 404 | Niedrig |
| Open Redirect / CSRF / Injection | — | — | Nicht anwendbar: kein Server, keine Formulare, keine Redirects, keine DB | — |
| Formular-/API-Missbrauch | Spam, Credential Stuffing | — | Nicht anwendbar: kein Formular, kein Backend; CSP `form-action 'none'`, `connect-src 'none'` | — |
| Privacy-Verstoß | Tracking ohne Einwilligung (TDDDG/DSGVO) | Abmahnung/Bußgeld | Keine Cookies/Analytics/externen Fonts/Embeds; Maps nur per Klick; Datenschutz ist Muster mit Platzhaltern | Mittel bis Launch: Cloudflare-Logfiles/DPA und Rechtstexte ungeklärt |
| Downgrade (HTTP) | MITM auf HTTP | Content-Manipulation | HSTS (1 Jahr, includeSubDomains); `upgrade-insecure-requests` bewusst entfernt (bricht lokale HTTP-Previews in WebKit) | Niedrig; „Always Use HTTPS" in Cloudflare vom Inhaber zu prüfen |
| DoS | Traffic-Flut | Nichtverfügbarkeit | Cloudflare-Edge, rein statisch, keine Origin | Niedrig |

## Annahmen und Grenzen

- GitHub- und Cloudflare-Konten sind die eigentliche Vertrauensgrenze;
  dieses Dokument ersetzt keine Konto-Härtung (2FA, Recovery, Rechte).
- Rechtliche Bewertung (DSGVO/TDDDG/DDG) ist nicht Teil dieses Modells;
  siehe `docs/LEGAL-LAUNCH-CHECKLIST.md`.
- Bildrechte der KI-Bilder sind offen (`docs/IMAGE-CREDITS.md`).

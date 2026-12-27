# Security Checklist — Die Wunderkammer

Vor jedem Release abhaken. Stand: 27.12.2026.

## Code & Build

- [ ] `npm ci` erfolgreich (Lockfile unverändert oder bewusst aktualisiert)
- [ ] `npm run check` — 0 Fehler/Warnungen/Hints
- [ ] `npm run build` erfolgreich, erwartete Seitenzahl
- [ ] `npm run security:check` grün (CSP, Header, keine Lecks, `noindex`)
- [ ] Keine neuen Inline-Scripts/-Styles (oder CSP-Hash bewusst aktualisiert)
- [ ] Kein `innerHTML`/`eval`/`set:html` mit fremden Daten
- [ ] Keine Secrets, `.env`-Dateien oder Tokens im Diff

## Abhängigkeiten

- [ ] Dependabot-PRs geprüft; keine ungeprüften Major-Upgrades
- [ ] `npm audit` bzw. OSV-Scan ohne neue kritische/hohe Funde
      (offen bekannt: `css-what`/`domutils`, nur Build-Zeit)
- [ ] Exakte Versionen + Lockfile committed

## Header & CSP (live nach Deployment)

- [ ] CSP ohne `unsafe-inline`/`unsafe-eval`/Wildcards
- [ ] HSTS, `nosniff`, Referrer-/Permissions-Policy, COOP/CORP vorhanden
- [ ] `frame-ancestors 'none'` / `X-Frame-Options: DENY`
- [ ] Browser-Console ohne CSP-Verstöße (Desktop + Mobil, Menü + Motion)

## Privacy & Demo-Schutz

- [ ] Keine Cookies/Analytics/externen Requests ohne neue Prüfung
- [ ] Externe Links nur per Klick, `rel="noopener noreferrer"`
- [ ] Demo: `noindex, nofollow` (Meta + `X-Robots-Tag`) aktiv
- [ ] Impressum/Datenschutz-Muster-Warnungen unverändert (bis Launch)

## Konten & Deployment (Inhaber)

- [ ] GitHub/Cloudflare: 2FA aktiv, Sessions/Tokens aktuell
- [ ] Branch Protection `main`, Secret Scanning aktiv
- [ ] Cloudflare „Always Use HTTPS" aktiv, minimale Token-Rechte
- [ ] Deployment-Ergebnis live verifiziert (nicht nur Build-Erfolg)

## Vor öffentlichem Launch zusätzlich

- [ ] Rechtsidentität, Impressum/Datenschutz final und geprüft
- [ ] Cloudflare-DPA/AVV und Logfile-Speicherdauer geklärt
- [ ] Bildrechte geklärt, Domain bestätigt, Canonical/Sitemap gesetzt
- [ ] Indexierung erst nach ausdrücklicher Inhaber-Freigabe öffnen
- [ ] `security.txt` mit echter Kontaktadresse, HSTS-Preload neu bewerten

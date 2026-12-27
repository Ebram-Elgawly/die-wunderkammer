# Security Operations — Die Wunderkammer

Stand: 27.12.2026. Gilt für die statische Demo und den späteren Launch.

## Sicheres Deployment

1. Nur über GitHub `main` → Cloudflare Workers Builds
   (Build `npm run build`, Deploy `npx wrangler deploy`).
2. Vor jedem Push lokal: `npm ci`, `npm run check`, `npm run build`,
   `npm run security:check`. Alle müssen grün sein.
3. Keine Secrets in Code, Commits, Logs oder Chat. Das Projekt braucht
   aktuell gar keine Secrets/Umgebungsvariablen — dabei bleiben, solange
   kein Backend existiert.
4. Nach Deployment Live-Header prüfen:
   `curl -sI https://die-wunderkammer.ebram-a.workers.dev/`
   (CSP ohne `unsafe-inline`, HSTS, `X-Robots-Tag: noindex` solange Demo).

## Secret Management

- Falls je nötig (z. B. Formular-Backend): Secrets nur in Cloudflare
  (Worker Secrets) bzw. GitHub Actions Secrets, nie im Repo,
  `.env*`/`.dev.vars*` bleiben gitignored.
- Minimale Rechte, getrennte Tokens pro Zweck, Ablaufdaten setzen.
- Verdacht auf Leak: sofort rotieren, dann Historie bereinigen
  (Rotation ist der wirksame Schritt, nicht das Löschen im Repo).

## Dependency Updates

- Dependabot meldet wöchentlich; Updates einzeln prüfen, nie blind
  `npm audit fix --force`.
- Nach jedem Update: `npm ci`, `check`, `build`, `security:check`,
  Browser-Stichprobe (Menü, Motion, CSP-Console).
- Exakte Versionen beibehalten (`.npmrc` `save-exact=true`);
  Lockfile immer mitcommitten.
- Bekannte offene Advisories: `css-what`/`domutils` (Build-Zeit,
  siehe `docs/SECURITY-AUDIT-REPORT.md`) bei Astro/SVGO-Updates
  erneut bewerten.

## Credential Rotation (Inhaber)

- GitHub- und Cloudflare-Passwörter + 2FA (Authenticator/Hardware-Key),
  Recovery-Codes offline sichern.
- Bei Personal-/Gerätewechsel: Sessions und Tokens widerrufen,
  Repo-/Projektzugriffe prüfen.
- Branch Protection für `main` und GitHub Secret Scanning/Push
  Protection aktivieren (Repo-Einstellungen, Inhaber).

## Incident Response

1. **Eindämmen:** Bei Defacement/Kompromittierung Cloudflare-Deployment
   auf letzten guten Commit zurücksetzen (Workers Builds Rollback)
   oder Worker vorübergehend deaktivieren.
2. **Zugänge sichern:** GitHub-/Cloudflare-Passwörter ändern, Sessions
   und API-Tokens widerrufen, 2FA prüfen.
3. **Ursache klären:** Letzte Commits, Deployment-Logs, neue
   Abhängigkeiten, geänderte Header/CSP prüfen
   (`npm run security:check`, Live-Header).
4. **Wiederherstellen:** Sauberer Build von bekanntem gutem Commit,
   Header/CSP verifizieren, `noindex` solange Demo.
5. **Dokumentieren:** Vorfall, Zeitraum, betroffene Daten (aktuell:
   keine Nutzerdaten), Maßnahmen in ROADMAP festhalten.
   Bei personenbezogenen Daten: Meldepflichten mit Rechtsberatung klären.

## Backup & Recovery

- Quelle der Wahrheit ist das GitHub-Repo; `dist/` ist reproduzierbar
  (`npm ci && npm run build`).
- Cloudflare-Konfiguration steht im Repo (`wrangler.jsonc`,
  `public/_headers`) — kein Dashboard-only-Zustand außer
  Build-/Domain-Einstellungen; diese bei Änderungen hier dokumentieren.
- Vor Launch: Domain-/DNS- und Cloudflare-Einstellungen exportieren/
  dokumentieren.

## Laufende Wartung

- Monatlich: Dependabot-PRs, Live-Header, `security:check`.
- Bei jeder neuen Funktion (Formular, Analytics, Embed, Shop):
  Threat Model und Datenschutz zuerst aktualisieren — neue
  Datenverarbeitung nie ohne Rechts-/Einwilligungsprüfung.
- Vor öffentlichem Launch: `docs/LAUNCH-READINESS-CHECKLIST.md` und
  `docs/LEGAL-LAUNCH-CHECKLIST.md` vollständig abarbeiten.

# Die Wunderkammer — Legal Launch Checklist

Stand: 27.12.2026 (Phase 7). Diese Checkliste ersetzt keine Rechtsberatung.

Status-Legende (nicht gleichwertig):

- **Technisch geprüft** — im Code/Build verifiziert, aber nicht vom
  Inhaber bestätigt und nicht rechtlich geprüft.
- **Vom Inhaber bestätigt** — Geschäftsinhaber hat die Angabe freigegeben.
- **Rechtlich geprüft** — durch geeignete Rechtsberatung geprüft.
- **Noch offen** — keine belastbare Angabe vorhanden.

Die Website bleibt `noindex, nofollow`, bis alle Launch-Blocker
geschlossen sind.

## Checkliste

| Bereich | Benötigte Information | Status | Verantwortlich |
|---|---|---|---|
| Geschäftsidentität | Vollständiger Name des Inhabers / Firma und Rechtsform | Noch offen | Inhaber |
| Vertretung | Vertretungsberechtigte Person (falls zutreffend) | Noch offen | Inhaber |
| Geschäftsanschrift | Ladungsfähige Anschrift für Impressum; recherchierte Adresse Roßbachstraße 1, 88212 Ravensburg final bestätigen, Widerspruch Argenbühl/Wangen/Isny klären | Noch offen | Inhaber |
| Kontakt E-Mail | Veröffentlichte Kontakt-E-Mail bestätigen (Briefing-Wert nicht unabhängig belegt) | Noch offen | Inhaber |
| Kontakt Telefon | Telefonnummer und Veröffentlichung bestätigen (nur externer Hinweis) | Noch offen | Inhaber |
| Öffnungszeiten | Zeiten inkl. Sonntag/Feiertage bestätigen, bevor sie erscheinen | Noch offen | Inhaber |
| Impressum § 5 DDG | Alle Platzhalter in `/impressum/` ersetzen; Anwendbarkeit der Einzelangaben prüfen | Noch offen | Inhaber + Rechtsprüfung |
| Verantwortlicher Inhalt | § 18 Abs. 2 MStV: Anwendbarkeit und Person klären | Noch offen | Inhaber + Rechtsprüfung |
| Registereintrag | Registergericht/-nummer, nur falls Eintrag besteht | Noch offen | Inhaber |
| USt-IdNr. | Nur falls vorhanden und anzugeben | Noch offen | Inhaber / Steuerberatung |
| Aufsicht / Berufsrecht | Nur falls Tätigkeit zulassungs-/aufsichtspflichtig | Noch offen | Inhaber + Rechtsprüfung |
| Verbraucherstreit | Angabe nach § 36 VSBG rechtlich klären | Noch offen | Rechtsprüfung |
| Datenschutz-Verantwortlicher | Name, Anschrift, Datenschutz-Kontakt einsetzen | Noch offen | Inhaber |
| Datenschutzbeauftragter | Benennungspflicht prüfen | Noch offen | Inhaber + Rechtsprüfung |
| Hosting | Cloudflare Workers Static Assets als Auslieferung technisch verifiziert (`wrangler.jsonc`, statischer Astro-Build) | Technisch geprüft | Entwicklung |
| Hosting-Vertrag | Genaue Cloudflare-Gesellschaft, Kontoinhaber, Vertragspartner dokumentieren | Noch offen | Inhaber / Kontoinhaber |
| Auftragsverarbeitung | DPA mit Hosting-Anbieter abschließen/dokumentieren | Noch offen | Inhaber |
| Drittlandübermittlung | Verarbeitungsorte und Übermittlungsgrundlagen anhand tatsächlicher Konfiguration prüfen | Noch offen | Inhaber + Rechtsprüfung |
| Server-Logfiles | Tatsächliche Speicherdauer bestätigen und in `/datenschutz/` einsetzen | Noch offen | Inhaber / Hosting |
| Cookies / Storage | Geprüfte Demo setzt keine Cookies, kein Local/Session Storage, kein Tracking, keine Analyse | Technisch geprüft | Entwicklung |
| Cookie-Banner | Für aktuellen Stand nicht erforderlich; vor Launch erneut gegen finale Technik und § 25 TDDDG prüfen | Noch offen | Entwicklung + Rechtsprüfung |
| Schriften | Keine externen Font-Requests; nur System-Fallbacks, keine Font-Dateien im Repo | Technisch geprüft | Entwicklung |
| Formulare | Kein Kontaktformular vorhanden; Backend, Empfänger, Spam-Schutz und Datenschutz erst bei Einführung klären | Technisch geprüft (Abwesenheit) | Inhaber + Entwicklung |
| Externe Links | Google-Maps-Routenlink auf `/kontakt/` nur per Klick, kein Embed/Preload | Technisch geprüft | Entwicklung |
| Externe Links Entscheidung | Routenlink behalten, ersetzen oder entfernen | Noch offen | Inhaber |
| Bildrechte | 16 KI-Bilder, keine Lizenzurkunde im Repo; Nutzungsbedingungen des Generierungsdienstes und kommerzielle Nutzung prüfen (`docs/IMAGE-CREDITS.md`) | Noch offen | Projektinhaber + Inhaber |
| KI-Kennzeichnung | Entscheiden, ob KI-Bilder öffentlich gekennzeichnet werden | Noch offen | Inhaber + Rechtsprüfung |
| Echte Fotos | Falls gewünscht: Inhaber-Fotos mit geklärten Rechten bereitstellen | Noch offen | Inhaber |
| Marken / Produkte | Keine Markennamen oder Verfügbarkeiten behauptet; Sortiment vor Launch bestätigen | Noch offen | Inhaber |
| Preise | Keine Preise veröffentlicht; bei Einführung PAngV prüfen | Noch offen | Inhaber + Rechtsprüfung |
| Domain | Finale Domain und Inhaberschaft (bestehende Website wunderkammer6.com), Canonical/OG-URLs | Noch offen | Inhaber |
| Google Business Profile | Inhaberschaft und Datenabgleich (Adresse/Öffnungszeiten) | Noch offen | Inhaber |
| Social Media | Offizielle Konten bestätigen, bevor Links erscheinen | Noch offen | Inhaber |
| Barrierefreiheit / BFSG | Anwendbarkeit nach Unternehmensgröße und Angebot klären | Noch offen | Inhaber + Rechtsprüfung |
| Rechtstexte final | Impressum und Datenschutz nach Ersetzen aller Platzhalter rechtlich prüfen lassen | Noch offen | Rechtsprüfung |
| Indexierung | `noindex, nofollow` erst nach Schließen aller Blocker und ausdrücklicher Freigabe entfernen | Noch offen | Inhaber + Entwicklung |

## Launch-Blocker (Kurzfassung)

1. Rechtliche Identität, Anschrift und Kontaktangaben des Inhabers.
2. Ersetzte und rechtlich geprüfte Impressum-/Datenschutz-Texte.
3. Hosting-Vertrag, DPA, Log-Speicherdauer und Drittland-Prüfung.
4. Geklärte Bildrechte oder Ersatz der KI-Bilder.
5. Finale Domain und ausdrückliche Veröffentlichungsfreigabe.

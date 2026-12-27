# Die Wunderkammer — Website-Übergabe an den Inhaber

Stand: 27.12.2026. Diese Unterlage beschreibt den aktuellen
**Demo-Stand** der neuen Website. Sie ist keine rechtliche oder
kommerzielle Freigabe: Alle Punkte in Abschnitt D müssen vor einem
öffentlichen Livegang vom Inhaber bestätigt bzw. rechtlich geprüft
werden. Die Demo ist für Suchmaschinen gesperrt (`noindex`) und
enthält sichtbare Demo-Hinweise.

Live-Demo: https://die-wunderkammer.ebram-a.workers.dev/

## A. Website-Überblick

Die Website stellt Die Wunderkammer als Floristik- und
Lifestyle-Geschäft zum Entdecken vor — Leitgedanke:
**„Jedes Stück ein Fundstück.“**

Seiten (10 + Fehlerseite):

| Seite | Inhalt |
|---|---|
| Startseite `/` | Markenwelt, alle Bereiche, Kontakt-Einstieg |
| Blumen & Sträuße `/blumen-und-straeusse/` | Floristik, Arrangements, individuelle Sträuße |
| Hochzeitsfloristik `/hochzeitsfloristik/` | Brautstrauß und florale Hochzeitsgestaltung |
| Trauerfloristik `/trauerfloristik/` | Ruhige, einfühlsame Gestaltung |
| Eventfloristik `/eventfloristik/` | Florale Konzepte für Veranstaltungen |
| Pflanzen & Accessoires `/pflanzen-und-accessoires/` | Pflanzen, Wohnaccessoires, Geschenkideen |
| Über uns `/ueber-uns/` | Philosophie und Haltung des Geschäfts |
| Kontakt `/kontakt/` | Adresse, Anfahrt (Routenlink), Anliegen-Auswahl |
| Impressum `/impressum/` | **Muster mit Platzhaltern** |
| Datenschutz `/datenschutz/` | **Muster mit Platzhaltern** |

Bewusst **nicht** enthalten: Online-Shop, Preise, Öffnungszeiten,
Telefon/E-Mail/WhatsApp, Kontaktformular, Kundenbewertungen. Diese
Angaben werden erst nach Ihrer Bestätigung ergänzt — nichts davon
wurde erfunden.

## B. Design & Erlebnis

- **Markenrichtung „Contemporary Wunderkammer“:** warmes Elfenbein,
  tiefes Botanik-Grün, Ton- und Beeren-Akzente, editoriale
  Typografie, Bogenformen als wiederkehrendes Motiv.
- **Bilder:** 16 eigens erzeugte KI-Konzeptbilder (keine Fotos des
  realen Geschäfts, keine Personen). Sie zeigen die gewünschte
  Bildwelt; ob sie bleiben oder durch echte Ladenfotos ersetzt
  werden, entscheiden Sie (Rechteklärung siehe Abschnitt D).
- **Bewegung:** ruhige Scroll-Reveals, dezente Parallax-Effekte,
  Bild-Hover mit „Entdecken“-Cursor (nur Desktop), weiche
  Seitenübergänge. Die Trauerfloristik-Seite bewegt sich bewusst
  fast gar nicht. Bei aktivierter Systemeinstellung
  „Bewegung reduzieren“ ist alles sofort sichtbar und statisch.
- **Responsive:** von 320 px (kleines Smartphone) bis 1440 px
  (Desktop) geprüft, ohne horizontales Scrollen; mobiles Menü mit
  großen Berührungszielen.

## C. Technische Qualität

- **Technik:** statische Website (Astro), ausgeliefert über
  Cloudflare. Keine Datenbank, keine Cookies, kein Tracking,
  keine externen Schriftarten oder Einbettungen. Der einzige
  externe Link ist „Route planen“ (Google Maps, erst nach Klick).
- **Geschwindigkeit (Labormessung, Phase 9):** Lighthouse mobil
  Performance 99–100, LCP ca. 0,9–1,1 s, CLS 0 auf Startseite,
  Blumen-, Hochzeits- und Kontaktseite.
- **Barrierefreiheit:** WCAG-2.2-AA-Prüfung (axe) auf allen Seiten
  ohne Verstöße; Tastaturbedienung mit sichtbarem Fokus,
  Skip-Link, beschreibende Alternativtexte, Berührungsziele
  mindestens 44 px. Echte Screenreader (VoiceOver/NVDA) und
  physische Geräte sind noch nicht getestet.
- **SEO-Vorbereitung:** eindeutige Titel/Beschreibungen je Seite,
  eine H1 je Seite, deutsche Alt-Texte, sprechende URLs.
  Indexierung ist absichtlich deaktiviert, bis Sie den Livegang
  freigeben; Sitemap, Canonical-URLs und strukturierte Daten
  (Florist-Schema) werden dann mit bestätigten Daten ergänzt.
- **Sicherheit:** Security-Header inkl. Content-Security-Policy,
  keine Geheimnisse im Code, keine Formulare ohne Empfänger.

Details: `docs/PHASE-9-QA-REPORT.md`,
`docs/PHASE-8-AUDIT-REPORT.md`, `docs/LAUNCH-READINESS-CHECKLIST.md`.

## D. Bestätigung durch den Inhaber erforderlich

Bitte prüfen und bestätigen/korrigieren:

1. **Rechtliche Identität:** Rechtsform, Inhabername,
   verantwortliche Person, ladungsfähige Geschäftsanschrift
   (aktuell aus Recherche: Roßbachstraße 1, 88212 Ravensburg —
   bitte bestätigen).
2. **Kontakt:** Telefon, E-Mail, ggf. WhatsApp — und ob diese
   Daten öffentlich erscheinen dürfen.
3. **Öffnungszeiten** inkl. Sonntag und Feiertage.
4. **Leistungen und Texte:** stimmen die beschriebenen Bereiche?
   Lieferung, Vorlaufzeiten, Preise (falls gewünscht)?
5. **Standort:** Es gab widersprüchliche Standort-Signale
   (Argenbühl/Wangen/Isny) — bitte den maßgeblichen Standort und
   das Google Business Profile klären.
6. **Bilder:** KI-Konzeptbilder behalten (Rechte/Lizenz des
   Generierungsdienstes klären, Kennzeichnung entscheiden) oder
   echte Fotos liefern. Marken-/Logo-Rechte, falls Marken genannt
   werden sollen.
7. **Social Media:** offizielle Profile (z. B. Instagram), die
   verlinkt werden dürfen.
8. **Rechtstexte:** Impressum und Datenschutzerklärung sind Muster
   mit Platzhaltern. Finale Angaben (§ 5 DDG, Verantwortlicher,
   Hosting-Vertrag/DPA, Speicherdauer) liefern und die Texte
   rechtlich prüfen lassen. BFSG-Anwendbarkeit bewerten.
9. **Domain und Hosting:** finale Domain, Inhaberschaft von
   Domain/Hosting/Cloudflare-Konto.
10. **Kontaktformular** (falls gewünscht): Empfänger, Backend und
    Datenschutz-Konzept festlegen — aktuell gibt es keines.

## E. Ablauf bis zum Livegang

1. Punkte aus Abschnitt D bestätigen und liefern.
2. Texte, Kontakt- und Öffnungszeiten-Angaben einpflegen;
   Platzhalter in Impressum/Datenschutz ersetzen, Rechtsprüfung.
3. Bildentscheidung umsetzen; WebP-Dateien aus den
   SVG-Containern extrahieren (`scripts/extract-webp.mjs`,
   spart ca. 25 % Bildgröße) und responsive Varianten ergänzen.
4. Finale Domain verbinden; Canonical-URLs, Sitemap und
   Florist-Schema mit bestätigten Daten aktivieren.
5. Demo-Hinweise entfernen und — erst mit Ihrer ausdrücklichen
   Freigabe — Indexierung einschalten (`noindex` an drei Stellen
   entfernen, siehe `docs/LAUNCH-READINESS-CHECKLIST.md`).
6. Nach Livegang: Search Console einrichten, Indexierung und
   Google Business Profile kontrollieren, echte Geräte und
   Screenreader testen.

Bis dahin bleibt die Website eine nicht indexierte Demo.

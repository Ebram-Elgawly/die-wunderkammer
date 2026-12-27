# Die Wunderkammer — SEO-Strategie (Phase 3)

Stand: 27.12.2026. Planungsdokument für Phase 8. Keine erfundenen
Suchvolumina, keine Keyword-Wiederholung, keine strukturierten Daten mit
unbestätigten Geschäftsdaten. Die Demo bleibt `noindex, nofollow`, bis
Inhaber-Fakten, Bildrechte und Rechtstexte bestätigt sind.

## Prinzipien

- Eine Seite = eine Suchabsicht. Lokaler Bezug Ravensburg nur, wo er
  inhaltlich trägt (Titel, H1-Umfeld, Intro, Kontakt), nicht in jedem Satz.
- Natürliche deutsche Texte vor Keyword-Dichte; Primärkeyword erscheint in
  Title, H1 oder Intro und in einem H2 — mehr nicht.
- Keine dünnen SEO-Seiten, keine Orts-Landingpages ohne echten Inhalt.
- Bilder: sprechende Dateinamen (vorhanden), deutsche Alt-Texte
  (WEBSITE-CONTENT.md), WebP-Extraktion und responsive Varianten in Phase 8.

## Seiten-SEO

| Seite | Search Intent | Primary Keyword | Secondary Keywords | H1 |
|---|---|---|---|---|
| Home `/` | Geschäft entdecken, lokal | Floristik Ravensburg | Blumenladen Ravensburg, Geschenke Ravensburg, Pflanzen Ravensburg | Blumen, Pflanzen & schöne Dinge — zum Entdecken. |
| Blumen `/blumen-und-straeusse/` | Strauß/Arrangement kaufen oder anfragen | Blumenstrauß Ravensburg | Blumen Ravensburg, Florist Ravensburg, Blumenarrangement | Blumen mit Handschrift |
| Hochzeit `/hochzeitsfloristik/` | Hochzeitsfloristik anfragen | Hochzeitsfloristik Ravensburg | Brautstrauß Ravensburg, Hochzeitsblumen | Ihr Tag. Ihre Blumen. Ihre Geschichte. |
| Trauer `/trauerfloristik/` | Trauerfloristik finden, schnell Kontakt | Trauerfloristik Ravensburg | Trauerblumen Ravensburg, Abschied Blumen | Wenn Worte fehlen, sprechen Blumen. |
| Events `/eventfloristik/` | Eventfloristik anfragen | Eventfloristik Ravensburg | Tischdekoration Blumen, Veranstaltungsfloristik | Blumen, die einen Raum verändern. |
| Accessoires `/pflanzen-und-accessoires/` | Pflanzen/Geschenke/Deko stöbern | Geschenke Ravensburg | Pflanzen Ravensburg, Wohnaccessoires, Dekoration Ravensburg | Zum Entdecken, Behalten, Verschenken. |
| Über uns `/ueber-uns/` | Vertrauen, Marke verstehen | Die Wunderkammer Ravensburg | Blumenladen Ravensburg | Eine Kammer für das Schöne und Seltene. |
| Kontakt `/kontakt/` | Adresse, Anfahrt, Kontakt | Die Wunderkammer Kontakt | Roßbachstraße Ravensburg, Blumenladen Öffnungszeiten [erst nach Bestätigung] | Wir freuen uns auf Sie. |
| Impressum/Datenschutz | Rechtlich | — | — | Muster, `noindex` |

SEO-Titel und Meta-Descriptions: vollständig in `WEBSITE-CONTENT.md`
je Seite (Titel ≤ ca. 60 Zeichen Kern + Marke, Meta ca. 140–160 Zeichen,
jede Meta einzigartig).

## Überschriften-Hierarchie

- Genau ein H1 pro Seite (siehe Tabelle), H2 für Abschnitte, H3 nur für
  echte Unterpunkte (z. B. Anlass-Hinweise auf Kontakt).
- Keine Überschriften für Styling missbrauchen; Eyebrows sind `<p>`.
- Bereichs-Karten auf Home: Kartentitel als H3 unter dem Bereichs-H2.

## Interne Verlinkung

Siehe `INFORMATION-ARCHITECTURE.md` Abschnitt 5. Zusätzlich:
- Footer verlinkt alle Hauptseiten (crawlbar, ohne JavaScript).
- Ankertexte beschreibend und variiert, keine exakten Keyword-Wiederholungen
  auf jeder Seite.
- Trauer-Seite erhält Links aus Navigation/Footer und einem ruhigen
  Home-Textlink — keine SEO-Aggressivität bei diesem Thema.

## Local SEO (nach Inhaber-Bestätigung)

1. Google Business Profile: Name, Adresse, Kategorie (Florist),
   Öffnungszeiten, Telefon, Website — erst mit bestätigten Daten pflegen;
   Widerspruch Argenbühl/Wangen/Isny aus der Recherche vorher klären.
2. NAP-Konsistenz (Name/Adresse/Telefon) auf Website, Profil und
   Verzeichnissen identisch.
3. Echte Fotos des Ladens ins Profil (Rechte klären); KI-Bilder nicht als
   Ladenfotos ausgeben.
4. Bewertungen: keine erfundenen Sterne/Testimonials auf der Website;
   Schema.org `LocalBusiness`/`Florist` erst mit verifizierten Angaben
   (Adresse, Telefon, Öffnungszeiten, Geo) in Phase 8.
5. Canonicals, Sitemap und robots.txt erst beim echten Launch umstellen;
   bis dahin Demo-Noindex und `public/robots.txt` unverändert lassen.

## Technik (Phase 8, hier nur vorgemerkt)

- Astro Static: echtes HTML pro Route, Trailing-Slash-URLs wie in
  `src/data/site.ts` geplant.
- Open-Graph-Bild aus Hero-Motiv ableiten (KI-Konzept, keine
  Verfügbarkeitsbehauptung), `lang="de"`, keine Hreflang (nur Deutsch).
- Core-Web-Vitals-Ziele laut Roadmap (LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms)
  als Qualitätsziele, keine Garantie.

# Brand Direction — Die Wunderkammer (Phase 1)

Stand: 27.12.2026. Verbindliche Tokens: `src/styles/tokens.css`,
technische Referenz: `docs/DESIGN-SYSTEM.md`.

## 1. Markenpersönlichkeit

Die Wunderkammer ist kein traditioneller Blumenladen, sondern ein
Entdeckungsort: Floristik, Pflanzen, Wohnaccessoires, Lifestyle-Produkte,
Geschenkideen und individuelle florale Gestaltung. Der Name verspricht eine
„Kammer der Wunder" — Überraschung, Kuriosität und sorgfältig ausgewählte
Objekte.

Persönlichkeit: **überraschend, kreativ, ausdrucksstark, hochwertig,
künstlerisch, modern, persönlich.** Die Website muss sich wie ein
kuratiertes Schaufenster anfühlen, nicht wie eine Blumenladen-Vorlage:
kein Boho-Klischee, kein übertrieben romantisches Rosa, keine generischen
Stock-Bouquets.

## 2. Drei geprüfte Richtungen

### Direction A — Modern Botanical Editorial
- **Idee:** Magazin-Ästhetik, große Bilder, ruhige Flächen, feine Serif.
- **Farben:** Warm Ivory, Botanical Green, Muted Copper, Dusty Pink.
- **Typografie:** Cormorant Garamond + Manrope.
- **Bilder:** großformatig, viel Weißraum, editoriale Zuschnitte.
- **Layout:** striktes Raster, lange ruhige Abschnitte.
- **Stärken:** hochwertig, zeitlos, sehr gut lesbar, SEO-/Content-stark.
- **Schwächen:** kann austauschbar wirken; die „Wunder"-Seite des Namens
  bleibt unterbelichtet; Risiko: schöner, aber generischer Floristik-Look.
- **Passung:** gut, aber nicht unverwechselbar.

### Direction B — Contemporary Wunderkammer
- **Idee:** Die Wunderkammer als zeitgenössische Kuriositätenkammer:
  kuratierte Objekte, unerwartete Kombinationen (Blume neben Keramik,
  Tee neben Vase), editoriale Ordnung mit gezielten Brüchen.
- **Farben:** Warm Ivory/Paper als Bühne, Deep Botanical Green als
  Anker, Clay und Berry als ausdrucksstarke Akzente, Marigold und
  Muted Copper als grafische Highlights, Dusty Rose sparsam.
- **Typografie:** Fraunces (charakterstarke Serif mit optischen Größen)
  + Manrope.
- **Bilder:** eine künstlerische Fotosession: Stillleben, Details,
  Arrangements in ungewöhnlichen Gefäßen, Produktobjekte wie Exponate.
- **Layout:** editoriales Raster, asymmetrische Bild/Text-Paarungen,
  nummerierte „Exponate", Bogenformen (Arch) als wiederkehrendes Motiv,
  dunkle Sektionen als „Kammer"-Momente.
- **Stärken:** direkt aus dem Namen abgeleitet, unverwechselbar,
  trägt Floristik **und** Lifestyle/Geschenke gleichberechtigt,
  skaliert von Trauer (ruhig) bis Event (ausdrucksstark).
- **Schwächen:** braucht disziplinierte Umsetzung, sonst kippt es ins
  Verspielte; Bildwelt muss konsequent produziert werden (Phase 2).
- **Passung:** am höchsten — sie erklärt, warum der Laden so heißt.

### Direction C — Artistic Floral Boutique
- **Idee:** Galerie-artige Boutique, Weißraum, Produktobjekte wie Kunst.
- **Farben:** fast Weiß, Schwarz/Ink, ein Akzent (z. B. Clay).
- **Typografie:** groteske Sans (z. B. Inter) + sparsame Serif.
- **Bilder:** freigestellte Objekte, harte Schatten, minimal.
- **Layout:** Galerie-Raster, viel Luft, kleine Labels.
- **Stärken:** modern, premium, produktfokussiert.
- **Schwächen:** kühl; verliert Wärme, Persönlichkeit und die
  florale Sinnlichkeit; Trauer-/Hochzeitskunden finden wenig Emotion.
- **Passung:** für Lifestyle stark, für Floristik zu distanziert.

## 3. Gewählte Richtung: B — Contemporary Wunderkammer

Begründung: Nur B macht den Namen zum Konzept und differenziert das
Geschäft von jeder generischen Floristik-Website in Ravensburg. Sie
verbindet die editoriale Ruhe, die hochwertige Inhalte brauchen, mit
kuratierten Brüchen (Farbakzente, Arch-Formen, Exponat-Logik), die
Entdeckung inszenieren. A bleibt als Qualitätsmaßstab für Lesbarkeit,
C als Warnung vor Kälte — die Richtungen werden **nicht** vermischt;
alle Tokens und Regeln folgen B.

Leitmotiv: **„Jedes Stück ein Fundstück."** Sektionen kuratieren statt
aufzählen; Bilder zeigen Objekte mit Charakter; Texte bleiben warm,
klar und ohne übertriebene Werbeversprechen.

## 4. Farbpalette (verbindlich, HEX in tokens.css)

| Rolle | Farbe | HEX | Einsatz |
|---|---|---|---|
| Hintergrund | Warm Ivory | `#F7F3EC` | Seitenbühne |
| Erhöhte Fläche | Paper | `#FFFDF8` | Karten, Panels |
| Text | Ink | `#1E2420` | Fließtext |
| Primär | Botanical Green | `#2F4034` | Buttons, Links, Markenanker |
| Invers/Dunkel | Deep Green | `#1C2A21` | Dunkle Sektionen, Footer |
| Soft | Sage | `#DCE5D8` | ruhige Flächen, Auswahl |
| Akzent | Clay | `#9C4221` | CTA-Akzent, Fokus, Hover |
| Akzent 2 | Berry | `#7A2E3F` | sparsame emotionale Akzente |
| Grafik | Marigold | `#C77414` | große/grafische Highlights |
| Grafik | Muted Copper | `#B08D57` | Linien, große Elemente |
| Text-Kupfer | Copper Text | `#7A5A33` | Kupfer als Text (AA) |
| Soft-Akzent | Dusty Rose | `#D8B7AC` | Flächen auf Dunkel, nie Text auf Hell |

Verhältnis: ca. 70 % Ivory/Paper, 20 % Grüntöne, 10 % Akzente.
Akzente sind Ereignisse, keine Dekoration.

## 5. Typografie

- **Display/Headings:** Fraunces — charakterstarke Serif, optische
  Größen, trägt Editorial und Kuriosität zugleich.
- **Body/UI:** Manrope — klar, freundlich, exzellent lesbar auf Mobil.
- Beide **SIL Open Font License 1.1**; Selbst-Hosting als WOFF2
  (latin + latin-ext für Umlaute/ß) ist erlaubt und vorgesehen
  (Umsetzung mit Komponenten/Performance-Phase; keine Google-Fonts-
  Einbindung, kein Drittland-Request). Bis dahin greifen die
  Fallback-Stacks in den Tokens.
- Skala, Gewichte, Zeilenhöhen, Laufweiten: `docs/DESIGN-SYSTEM.md`.

## 6. Layout-Prinzipien

- Mobile-first, editoriales 4/8/12-Spalten-Raster, großzügige
  Sektionsabstände, Container 46/72/90 rem.
- Asymmetrie gezielt: Bild/Text-Versatz, überlappende Labels,
  Arch-Bildformen als Signatur — nie auf Kosten der Lesbarkeit.
- Dunkle „Kammer"-Sektionen sparsam für Höhepunkte (z. B. Hochzeit,
  Galerie), Trauerfloristik bleibt hell und ruhig.
- Details, Ratios, Breakpoints: `docs/DESIGN-SYSTEM.md`.

## 7. Komponenten-Leitlinien (Spezifikation, Bau ab Phase 4)

Buttons, Links, Cards, Bildcontainer, Navigation, Section Headings,
Badges, Formulare und Footer folgen den Regeln in
`docs/DESIGN-SYSTEM.md` §5. Grundsatz: ruhige Flächen, klare Hierarchie,
48 px Touch-Ziele, sichtbarer Fokus, Zustände nie nur über Farbe.

## 8. Image Art Direction (verbindlich für Phase 2)

Ziel: **eine** künstlerische Fotosession einer Marke — nicht zehn
Stock-Bilder.

- **Stil:** zeitgenössisches Stillleben / editoriale Produktfotografie;
  Blumen als Skulptur, Objekte wie Exponate einer Wunderkammer.
- **Licht:** weiches, gerichtetes Tageslicht, sanfte Schatten, kein
  Blitz-Look, keine HDR-Sättigung.
- **Komposition:** negative Fläche, asymmetrische Platzierung, ein
  klarer Blickfang pro Bild; Details (Hände, Texturen) erlaubt, aber
  keine erfundenen Kunden/Mitarbeiter/Ladenräume als „echt".
- **Perspektive:** Augenhöhe oder leicht erhöht; Produktobjekte frontal
  oder 3/4; keine extremen Weitwinkel-Verzerrungen.
- **Farbwelt:** Ivory/Paper-Hintergründe, tiefes Grün, Clay/Berry/
  Marigold als Farbereignisse; konsistentes, warmes Grading.
- **Hintergründe/Texturen:** Putz, Leinen, Holz, Stein, Keramik —
  taktil, nie glatt-generisch; keine Boho-Trockenblumen-Klischees.
- **Floristik:** ausdrucksstarke, saisonale Arrangements in
  ungewöhnlichen Gefäßen; nicht nur klassische Rosensträuße.
- **Produkte:** Vasen, Keramik, Kerzen, Tee, Papier, Geschenkobjekte
  als kuratierte Exponate mit Schatten und Raum.
- **Motive je Bereich:** Hero (Signatur-Stillleben), Blumen, Hochzeit
  (hell, festlich), Trauer (ruhig, würdevoll, gedeckt), Event
  (Tischszene), Pflanzen & Accessoires (Objektgruppen), Über uns
  (Werkstatt-/Materialdetails ohne erfundene Personen).
- **Technik:** Ratios aus den Tokens (4/5, 3/2, 16/10, 1/1),
  responsive Varianten, WebP/AVIF, Alt-Texte, KI-Herkunft intern
  dokumentiert (Roadmap-Prinzip 3).

## 9. Responsive & Accessibility

- Mobile-first; Breakpoints 40/48/64/80 rem; Touch-Ziele ≥ 48 px.
- WCAG 2.2 AA: alle Text-/Hintergrund-Paare geprüft
  (Werte in `docs/DESIGN-SYSTEM.md` §6).
- Sichtbarer Fokus (Clay, 3 px), Tastaturreihenfolge = Lesereihenfolge,
  `prefers-reduced-motion` respektiert, Zustände nie nur farblich.

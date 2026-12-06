# Webseite Optik Rubner – Anleitung

## Texte und Bilder ändern
1. Öffne **https://app.pagescms.org** (am iPhone im Browser) und melde dich mit GitHub an.
2. Wähle das Projekt **optikrubner-website**.
3. Links findest du:
   - **Seiten Deutsch** / **Pagine Italiano** – jede Seite der Webseite
   - **Kontakt, Öffnungszeiten & Fußzeile** – Telefon, Adresse, Öffnungszeiten, Zitat
   - **Media** – alle Bilder (hier neue Bilder hochladen)
4. Seite öffnen, Text oder Bild ändern, auf **Save** tippen.
5. Nach etwa 1–2 Minuten ist die Änderung online.

## Aufbau einer Seite
Jede Seite besteht aus **Abschnitten** von oben nach unten:
- **Text** – Überschriften, Absätze, Listen
- **Text mit Bild daneben** – Bild links oder rechts; mehrere Bilder = zum Wischen
- **Bilder** – Galerie über die ganze Breite
- **Kacheln** – große Bilder mit Titel, die auf eine andere Seite verlinken
- **Highlight** – Bild mit schwarzem Textblock
- **Video** – YouTube-Link oder eigenes Video
- **Knöpfe Anrufen / E-Mail / WhatsApp**

Abschnitte kannst du verschieben, kopieren, löschen und neu hinzufügen.

## Wichtig
- Änderungen auf Deutsch **und** Italienisch machen (zwei getrennte Seiten).
- Bilder vor dem Hochladen nicht größer als ca. 2000 Pixel – Handyfotos sind okay.
- Falls etwas schiefgeht: Jede Änderung wird gespeichert und kann in GitHub rückgängig gemacht werden.

## Technik (für Fachleute)
- Generator: Eleventy (`npm install`, `npm start` für Vorschau, `npx eleventy` zum Bauen)
- Inhalte: `src/de/*.md`, `src/it/*.md` (YAML-Frontmatter), Einstellungen: `src/_data/site.json`
- Veröffentlichung: GitHub Actions → GitHub Pages (`.github/workflows/veroeffentlichen.yml`)
- Eigene Domain: Datei `src/CNAME` mit `www.optikrubner.it` anlegen und DNS umstellen

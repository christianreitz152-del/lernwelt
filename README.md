# Meine Lernwelt

Installierbare Lern-App (PWA), läuft offline auf iPad und Android.

- **Inhalte anpassen:** `content/themen.js` – neue Themen einfach eintragen.
- **Neue Rechenarten:** `js/generators.js`
- **Übungstypen:** `js/exercises/`
- **Nach Änderungen:** in `sw.js` die Versionsnummer (`lernwelt-v1`) erhöhen, damit das Tablet die neue Version lädt.

Lokal testen: `python3 -m http.server` im Ordner und `http://localhost:8000` öffnen.
Installation aufs Tablet: App über HTTPS bereitstellen (z. B. GitHub Pages), im Browser öffnen, „Zum Home-Bildschirm“.

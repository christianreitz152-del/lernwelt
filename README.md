# Meine Lernwelt

Installierbare Lern-App (PWA), läuft offline auf iPad und Android.

- **Inhalte anpassen:** `content/themen.js` – Themen je Klasse. Die Inhalte liegen in `content/k3/` und `content/k4/`.
- **Tipps:** Eine Aufgabe oder ein Thema kann `tipp` haben. Er erscheint nach einer falschen Antwort.
- **Neue Rechenarten:** `js/generators.js`
- **Übungstypen:** `js/exercises/`
- **Nach Änderungen:** in `sw.js` die Versionsnummer (`lernwelt-v1`) erhöhen, damit das Tablet die neue Version lädt.

Lokal testen: `python3 -m http.server` im Ordner und `http://localhost:8000` öffnen.
Installation aufs Tablet: App über HTTPS bereitstellen (z. B. GitHub Pages), im Browser öffnen, „Zum Home-Bildschirm“.

Silbentrennung: [Hypher](https://github.com/bramstein/hypher) (BSD-3-Clause) mit den deutschen Trennmustern aus `hyphenation.de`, in `js/vendor/`.

# Server-Icon Vorschau

Discord-Server-Leiste mit leeren Slots. Slot anklicken → Bild aus `images/` wählen. Die Auswahl bleibt im Browser (localStorage) erhalten.

## Benutzen
1. Bilder in `images/` legen (png, jpg, gif, webp, svg).
2. `npm start` → http://localhost:3000 (Bilderliste wird live eingelesen).

## Kurz öffentlich zeigen
- **Mit Passwort:** `PASSWORD=geheim npm start`, dann den Port tunneln, z. B. `cloudflared tunnel --url http://localhost:3000` oder `ngrok http 3000`. Link nach der Demo beenden.
- **Statisch (GitHub Pages / Netlify):** `npm run build` erzeugt `images.json`; dann `index.html`, `images/` und `images.json` hochladen. Bei GitHub Pages ist das Repo dafür öffentlich (oder bezahlter Plan); Netlify bietet Passwortschutz nur in Bezahlplänen.

Hinweis: Die Auswahl wird pro Browser gespeichert, Freunde sehen also ihre eigene Auswahl, nicht deine.

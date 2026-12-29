# Tic-Tac-Tod
Prozedurales Logik-Krimirätsel als PWA. Kein Build-Schritt, keine Abhängigkeiten.

- Deploy: Repo auf GitHub, Settings > Pages > Branch `main`, Ordner `/`.
- Lokal: `python3 -m http.server`
- Test: `node test.js`
- Fall teilen: `#f2-6-SEED`. Wer am Generator etwas ändert, muss `VERSION` in `gen.js` erhöhen.
- Nach Änderungen `CACHE` in `sw.js` erhöhen.

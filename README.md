# KODERSI – Akademia Małych Programistek

Edukacyjna aplikacja webowa do nauki podstaw programowania przez zabawę (adventure / fantasy / gamification).

## MVP 1.0

- Ekran powitalny z dwoma niezależnymi profilami
- Wybór bohaterki i robota w prawdziwym **3D** (React Three Fiber + modele Quaternius CC0)
- Polski i angielski
- Mapa przygody (Robotopia + zablokowane światy)
- 15 misji w świecie **Robotopia**
- Edytor blokowy **Blockly** + trójwymiarowa plansza misji
- Gwiazdki, XP, odznaki, zapis w `localStorage`
- Panel rodzica chroniony kodem PIN (domyślnie `1234`)

## Stack

- React + TypeScript + Vite
- Google Blockly
- React Three Fiber / drei / Three.js
- Modele 3D CC0: Quaternius (postacie, mechy, kafelki) — zobacz `public/models/CREDITS.md`
- Sprites 2D (zapas): GameArt2D, Kenney.nl — zobacz `public/assets/CREDITS.md`

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Aplikacja startuje na porcie **4521**: [http://127.0.0.1:4521](http://127.0.0.1:4521)

```bash
npm run build
npm run preview
```

## Prywatność

Brak kont, backendu i zewnętrznych profili. Postępy są przechowywane lokalnie w przeglądarce. Nie zbieramy imion, nazwisk ani e-maili dzieci.

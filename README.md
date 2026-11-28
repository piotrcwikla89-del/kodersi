# KODERSI – Akademia Małych Programistek

Edukacyjna aplikacja webowa do nauki podstaw programowania przez zabawę (adventure / fantasy / gamification).

## MVP 1.0

- Ekran powitalny z dwoma niezależnymi profilami
- Polski i angielski
- Mapa przygody (Robotopia + zablokowane światy)
- 15 misji w świecie **Robotopia**
- Edytor blokowy **Blockly** + animowana plansza z robotem
- Gwiazdki, XP, odznaki, zapis w `localStorage`
- Panel rodzica chroniony kodem PIN (domyślnie `1234`)

## Stack

- React + TypeScript + Vite
- Google Blockly
- CSS animations + isometric board
- Free CC0 sprites: GameArt2D (characters/robot), Kenney.nl (isometric tiles) — see `public/assets/CREDITS.md`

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

## Struktura

- `src/components` – ekrany UI
- `src/data` – światy, misje, odznaki
- `src/game` – silnik ruchu robota
- `src/blockly` – bloki Blockly
- `src/i18n` – tłumaczenia PL/EN
- `src/storage` – localStorage i logika profili

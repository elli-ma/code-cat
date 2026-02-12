# CODE CAT

> Work in progress — currently 2 levels available

A pixel platformer where a coding cat collects web development skills and dodges bugs.

## About

Play as CODE CAT — jump across platforms, collect coins with HTML tags and CSS properties, stomp ghost enemies, and reach the finish flag.

### Levels

| # | Name | Theme | Coins | Enemies |
|---|------|-------|-------|---------|
| 1 | HTML LAND | HTML tags (`<html>`, `<div>`, `<form>`...) | 10 | TAG_BUG, MISSING_>, NO_CLOSE |
| 2 | CSS KINGDOM | CSS properties (flex, grid, position...) | 10 | !IMPORTANT, OVERFLOW, Z-INDEX:-1, FLOAT_BUG |

### Controls

- **Arrow keys / WASD** — move
- **Space / W / Arrow Up** — jump
- **Mobile** — on-screen buttons

### Mechanics

- Gravity and jump physics
- Parallax scrolling (stars, buildings, world)
- Ghost enemies — stomp them from above to defeat
- Level complete screen with coin count

## Tech stack

- **React** + **Vite**
- **Tailwind CSS**
- Pixel art — SVG sprites
- Font — Press Start 2P

## Getting started

```bash
npm install
npm run dev
```

## Project structure

```
src/
├── App.jsx              # Main game loop, physics, collisions
├── main.jsx             # React entry point
├── index.css            # Styles and animations
├── components/game/
│   ├── Character.jsx    # Cat sprite (pixel animation)
│   ├── GameWorld.jsx    # World: background, platforms, coins, lamps
│   ├── GameHUD.jsx      # UI: level info, coin counter, mobile controls
│   └── LevelComplete.jsx # Level complete screen
└── data/
    └── levels.js        # Level data (maps, enemies, coins)
```

## TODO

- [ ] More levels (JavaScript, React...)
- [ ] Health / lives system
- [ ] Sound effects
- [ ] Leaderboard
- [ ] Death / respawn animation

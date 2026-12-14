import type { Block, Coin, Enemy, Level, Pipe } from './types';

export const LEVELS: Level[] = [
  {
    name: '1-1 PLAINE',
    theme: 'overworld',
    width: 1500,
    player: { x: 40, y: 300 },
    flag: { x: 1420, y: 120, w: 18, h: 260 },
    platforms: [
      { x: 0, y: 380, w: 560, h: 40 },
      { x: 640, y: 380, w: 260, h: 40 },
      { x: 980, y: 380, w: 200, h: 40 },
      { x: 1260, y: 380, w: 240, h: 40 },
      { x: 220, y: 300, w: 32, h: 32 },
      { x: 420, y: 240, w: 96, h: 20 },
      { x: 760, y: 280, w: 96, h: 20 },
      { x: 1040, y: 240, w: 64, h: 20 },
      { x: 1180, y: 300, w: 64, h: 20 },
    ],
    blocks: [
      { id: 1, kind: 'question', bonus: 'coin', x: 188, y: 300, w: 32, h: 32 },
      { id: 2, kind: 'brick', bonus: 'coin', x: 252, y: 300, w: 32, h: 32 },
      { id: 3, kind: 'question', bonus: 'mushroom', x: 284, y: 300, w: 32, h: 32 },
      { id: 4, kind: 'brick', bonus: 'coin', x: 452, y: 240, w: 32, h: 32 },
      { id: 5, kind: 'question', bonus: 'coin', x: 792, y: 280, w: 32, h: 32 },
      { id: 6, kind: 'question', bonus: 'coin', x: 1056, y: 240, w: 32, h: 32 },
    ],
    pipes: [
      { x: 520, y: 316, w: 64, h: 64 },
      { x: 860, y: 284, w: 64, h: 96 },
      { x: 1320, y: 316, w: 64, h: 64 },
    ],
    coins: [
      { id: 1, x: 360, y: 200, w: 16, h: 16 },
      { id: 2, x: 392, y: 200, w: 16, h: 16 },
      { id: 3, x: 780, y: 240, w: 16, h: 16 },
      { id: 4, x: 1200, y: 260, w: 16, h: 16 },
    ],
    enemies: [
      { x: 360, y: 348, w: 32, h: 32, dir: -1, minX: 260, maxX: 500, speed: 1.5 },
      { x: 700, y: 348, w: 32, h: 32, dir: 1, minX: 650, maxX: 860, speed: 1.6 },
      { x: 1100, y: 348, w: 32, h: 32, dir: -1, minX: 1000, maxX: 1220, speed: 1.5 },
    ],
  },
  {
    name: '1-2 SOUTERRAIN',
    theme: 'underground',
    width: 1700,
    player: { x: 40, y: 300 },
    flag: { x: 1620, y: 120, w: 18, h: 260 },
    platforms: [
      { x: 0, y: 380, w: 320, h: 40 },
      { x: 400, y: 380, w: 240, h: 40 },
      { x: 720, y: 380, w: 200, h: 40 },
      { x: 1000, y: 380, w: 240, h: 40 },
      { x: 1320, y: 380, w: 160, h: 40 },
      { x: 1540, y: 380, w: 160, h: 40 },
      { x: 140, y: 300, w: 96, h: 20 },
      { x: 340, y: 240, w: 64, h: 20 },
      { x: 560, y: 280, w: 128, h: 20 },
      { x: 860, y: 220, w: 96, h: 20 },
      { x: 1120, y: 280, w: 96, h: 20 },
      { x: 1340, y: 220, w: 96, h: 20 },
    ],
    blocks: [
      { id: 1, kind: 'question', bonus: 'coin', x: 172, y: 300, w: 32, h: 32 },
      { id: 2, kind: 'brick', bonus: 'coin', x: 204, y: 300, w: 32, h: 32 },
      { id: 3, kind: 'question', bonus: 'mushroom', x: 356, y: 240, w: 32, h: 32 },
      { id: 4, kind: 'question', bonus: 'coin', x: 592, y: 280, w: 32, h: 32 },
      { id: 5, kind: 'brick', bonus: 'coin', x: 624, y: 280, w: 32, h: 32 },
      { id: 6, kind: 'question', bonus: 'coin', x: 892, y: 220, w: 32, h: 32 },
      { id: 7, kind: 'question', bonus: 'mushroom', x: 1152, y: 280, w: 32, h: 32 },
      { id: 8, kind: 'question', bonus: 'coin', x: 1372, y: 220, w: 32, h: 32 },
    ],
    pipes: [
      { x: 260, y: 316, w: 64, h: 64 },
      { x: 660, y: 316, w: 64, h: 64 },
      { x: 940, y: 284, w: 64, h: 96 },
      { x: 1460, y: 316, w: 64, h: 64 },
    ],
    coins: [
      { id: 1, x: 150, y: 260, w: 16, h: 16 },
      { id: 2, x: 580, y: 240, w: 16, h: 16 },
      { id: 3, x: 612, y: 240, w: 16, h: 16 },
      { id: 4, x: 880, y: 180, w: 16, h: 16 },
      { id: 5, x: 1360, y: 180, w: 16, h: 16 },
    ],
    enemies: [
      { x: 440, y: 348, w: 32, h: 32, dir: -1, minX: 410, maxX: 620, speed: 1.7 },
      { x: 760, y: 348, w: 32, h: 32, dir: 1, minX: 730, maxX: 900, speed: 1.4 },
      { x: 1060, y: 348, w: 32, h: 32, dir: -1, minX: 1010, maxX: 1220, speed: 1.8 },
      { x: 1560, y: 348, w: 32, h: 32, dir: -1, minX: 1545, maxX: 1660, speed: 1.4 },
    ],
  },
  {
    name: '1-3 CHATEAU',
    theme: 'castle',
    width: 1900,
    player: { x: 40, y: 300 },
    flag: { x: 1820, y: 120, w: 18, h: 260 },
    platforms: [
      { x: 0, y: 380, w: 240, h: 40 },
      { x: 320, y: 380, w: 180, h: 40 },
      { x: 580, y: 380, w: 200, h: 40 },
      { x: 860, y: 380, w: 180, h: 40 },
      { x: 1120, y: 380, w: 220, h: 40 },
      { x: 1420, y: 380, w: 160, h: 40 },
      { x: 1660, y: 380, w: 240, h: 40 },
      { x: 120, y: 300, w: 96, h: 20 },
      { x: 300, y: 240, w: 96, h: 20 },
      { x: 520, y: 300, w: 64, h: 20 },
      { x: 700, y: 240, w: 96, h: 20 },
      { x: 900, y: 180, w: 64, h: 20 },
      { x: 1060, y: 260, w: 96, h: 20 },
      { x: 1260, y: 200, w: 96, h: 20 },
      { x: 1480, y: 280, w: 96, h: 20 },
      { x: 1640, y: 220, w: 96, h: 20 },
    ],
    blocks: [
      { id: 1, kind: 'question', bonus: 'coin', x: 152, y: 300, w: 32, h: 32 },
      { id: 2, kind: 'brick', bonus: 'coin', x: 332, y: 240, w: 32, h: 32 },
      { id: 3, kind: 'question', bonus: 'mushroom', x: 364, y: 240, w: 32, h: 32 },
      { id: 4, kind: 'question', bonus: 'coin', x: 732, y: 240, w: 32, h: 32 },
      { id: 5, kind: 'question', bonus: 'coin', x: 916, y: 180, w: 32, h: 32 },
      { id: 6, kind: 'brick', bonus: 'coin', x: 1092, y: 260, w: 32, h: 32 },
      { id: 7, kind: 'question', bonus: 'mushroom', x: 1292, y: 200, w: 32, h: 32 },
      { id: 8, kind: 'question', bonus: 'coin', x: 1672, y: 220, w: 32, h: 32 },
    ],
    pipes: [
      { x: 240, y: 316, w: 64, h: 64 },
      { x: 640, y: 284, w: 64, h: 96 },
      { x: 1000, y: 316, w: 64, h: 64 },
      { x: 1360, y: 284, w: 64, h: 96 },
      { x: 1580, y: 316, w: 64, h: 64 },
    ],
    coins: [
      { id: 1, x: 140, y: 260, w: 16, h: 16 },
      { id: 2, x: 540, y: 260, w: 16, h: 16 },
      { id: 3, x: 720, y: 200, w: 16, h: 16 },
      { id: 4, x: 908, y: 140, w: 16, h: 16 },
      { id: 5, x: 1280, y: 160, w: 16, h: 16 },
      { id: 6, x: 1500, y: 240, w: 16, h: 16 },
    ],
    enemies: [
      { x: 360, y: 348, w: 32, h: 32, dir: 1, minX: 325, maxX: 480, speed: 1.5 },
      { x: 620, y: 348, w: 32, h: 32, dir: -1, minX: 585, maxX: 760, speed: 1.7 },
      { x: 900, y: 348, w: 32, h: 32, dir: 1, minX: 865, maxX: 1020, speed: 1.4 },
      { x: 1180, y: 348, w: 32, h: 32, dir: -1, minX: 1130, maxX: 1320, speed: 1.8 },
      { x: 1700, y: 348, w: 32, h: 32, dir: -1, minX: 1670, maxX: 1860, speed: 1.6 },
    ],
  },
];

export function cloneCoins(level: Level): Coin[] {
  return level.coins.map((c) => ({ ...c, taken: false }));
}

export function cloneEnemies(level: Level): Enemy[] {
  return level.enemies.map((e) => ({ ...e, alive: true }));
}

export function cloneBlocks(level: Level): Block[] {
  return level.blocks.map((b) => ({ ...b, used: false }));
}

export function clonePipes(level: Level): Pipe[] {
  return level.pipes.map((p) => ({ ...p }));
}

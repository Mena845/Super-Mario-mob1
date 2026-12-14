import { GRAVITY, JUMP_VELOCITY, MOVE_SPEED, PLAYER_SIZE, VIEW } from './constants';
import type { Block, Box, Enemy, InputState, Level, Pickup, Player } from './types';

export function intersects(a: Box, b: Box) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function createPlayer(level: Level): Player {
  return { x: level.player.x, y: level.player.y, vx: 0, vy: 0, w: PLAYER_SIZE.w, h: PLAYER_SIZE.h, onGround: false, big: false };
}

export function applyInput(player: Player, input: InputState) {
  player.vx = input.left ? -MOVE_SPEED : input.right ? MOVE_SPEED : 0;
}

export function applyGravity(player: Player) {
  player.vy += GRAVITY;
  player.x += player.vx;
  player.y += player.vy;
  player.onGround = false;
}

export function clampPlayerToWorld(player: Player, worldWidth: number) {
  if (player.x < 0) player.x = 0;
  if (player.x + player.w > worldWidth) player.x = worldWidth - player.w;
}

export function cameraX(player: Player, worldWidth: number) {
  const target = player.x + player.w / 2 - VIEW.width / 2;
  const max = Math.max(0, worldWidth - VIEW.width);
  return Math.max(0, Math.min(max, target));
}

function landOn(player: Player, plat: Box, prevBottom: number) {
  if (prevBottom <= plat.y + 6 && player.vy >= 0) {
    player.y = plat.y - player.h;
    player.vy = 0;
    player.onGround = true;
    return true;
  }
  return false;
}

function hitBottom(player: Player, plat: Box, prevTop: number) {
  if (prevTop >= plat.y + plat.h - 6 && player.vy < 0) {
    player.y = plat.y + plat.h;
    player.vy = 0;
    return true;
  }
  return false;
}

function sideBlock(player: Player, plat: Box, prevLeft: number, prevRight: number) {
  if (prevRight <= plat.x + 6) {
    player.x = plat.x - player.w;
  } else if (prevLeft >= plat.x + plat.w - 6) {
    player.x = plat.x + plat.w;
  }
}

export function resolveSolidCollisions(player: Player, solids: Box[]) {
  for (const plat of solids) {
    if (!intersects(player, plat)) continue;
    const prevBottom = player.y - player.vy + player.h;
    const prevTop = player.y - player.vy;
    const prevRight = player.x - player.vx + player.w;
    const prevLeft = player.x - player.vx;
    if (landOn(player, plat, prevBottom)) continue;
    if (hitBottom(player, plat, prevTop)) continue;
    sideBlock(player, plat, prevLeft, prevRight);
  }
}

export function resolveBlockCollisions(player: Player, blocks: Block[]) {
  let hit: Block | null = null;
  for (const b of blocks) {
    if (!intersects(player, b)) continue;
    const prevBottom = player.y - player.vy + player.h;
    const prevTop = player.y - player.vy;
    const prevRight = player.x - player.vx + player.w;
    const prevLeft = player.x - player.vx;
    if (landOn(player, b, prevBottom)) continue;
    if (hitBottom(player, b, prevTop)) {
      if (!b.used) hit = b;
      continue;
    }
    sideBlock(player, b, prevLeft, prevRight);
  }
  return hit;
}

export function moveEnemies(enemies: Enemy[]) {
  for (const e of enemies) {
    if (!e.alive) continue;
    e.x += e.dir * e.speed;
    if (e.x <= e.minX || e.x + e.w >= e.maxX) e.dir *= -1;
  }
}

export function isPlayerDead(player: Player) {
  return player.y > VIEW.height + 60;
}

export function stompBounce(player: Player) {
  player.vy = JUMP_VELOCITY * 0.6;
}

export function movePickups(pickups: Pickup[], worldWidth: number, solids: Box[]) {
  for (const p of pickups) {
    if (!p.alive) continue;
    p.vy += GRAVITY * 0.6;
    p.x += p.vx;
    p.y += p.vy;
    if (p.x <= 0 || p.x + p.w >= worldWidth) p.vx *= -1;
    for (const s of solids) {
      if (!intersects(p, s)) continue;
      const prevBottom = p.y - p.vy + p.h;
      if (prevBottom <= s.y + 8 && p.vy >= 0) {
        p.y = s.y - p.h;
        p.vy = 0;
      }
    }
    if (p.y > VIEW.height + 80) p.alive = false;
  }
}

import { GRAVITY, JUMP_VELOCITY, MOVE_SPEED, PLAYER_SIZE, VIEW } from './constants';
import type { Box, Enemy, InputState, Level, Player } from './types';

export function intersects(a: Box, b: Box) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function createPlayer(level: Level): Player {
  return { x: level.player.x, y: level.player.y, vx: 0, vy: 0, w: PLAYER_SIZE.w, h: PLAYER_SIZE.h, onGround: false };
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

export function resolvePlatformCollisions(player: Player, platforms: Box[]) {
  for (const plat of platforms) {
    if (!intersects(player, plat)) continue;
    const prevBottom = player.y - player.vy + player.h;
    const prevTop = player.y - player.vy;
    const prevRight = player.x - player.vx + player.w;
    const prevLeft = player.x - player.vx;

    if (prevBottom <= plat.y + 6 && player.vy >= 0) {
      player.y = plat.y - player.h;
      player.vy = 0;
      player.onGround = true;
    } else if (prevTop >= plat.y + plat.h - 6 && player.vy < 0) {
      player.y = plat.y + plat.h;
      player.vy = 0;
    } else if (prevRight <= plat.x + 6) {
      player.x = plat.x - player.w;
    } else if (prevLeft >= plat.x + plat.w - 6) {
      player.x = plat.x + plat.w;
    }
  }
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

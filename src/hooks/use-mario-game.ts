import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import { JUMP_VELOCITY, TICK_MS, VIEW } from '@/game/constants';
import { LEVELS, cloneCoins, cloneEnemies } from '@/game/levels';
import {
  applyGravity,
  applyInput,
  cameraX,
  clampPlayerToWorld,
  createPlayer,
  intersects,
  isPlayerDead,
  moveEnemies,
  resolvePlatformCollisions,
  stompBounce,
} from '@/game/physics';
import type { Coin, Enemy, GameStatus, InputState, Player } from '@/game/types';

type Snapshot = {
  player: Player;
  coins: Coin[];
  enemies: Enemy[];
  cameraX: number;
};

function makeSnapshot(levelIndex: number): Snapshot {
  const lvl = LEVELS[levelIndex];
  const player = createPlayer(lvl);
  return {
    player,
    coins: cloneCoins(lvl),
    enemies: cloneEnemies(lvl),
    cameraX: cameraX(player, lvl.width),
  };
}

export function useMarioGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [status, setStatus] = useState<GameStatus>('play');
  const [score, setScore] = useState(0);
  const [snapshot, setSnapshot] = useState<Snapshot>(() => makeSnapshot(0));

  const keys = useRef<InputState>({ left: false, right: false });
  const world = useRef<Snapshot>(makeSnapshot(0));

  const loadLevel = useCallback((index: number, keepScore = false) => {
    world.current = makeSnapshot(index);
    keys.current = { left: false, right: false };
    setLevelIndex(index);
    setSnapshot(world.current);
    if (!keepScore) setScore(0);
    setStatus('play');
  }, []);

  const reset = useCallback(() => {
    loadLevel(levelIndex, false);
  }, [levelIndex, loadLevel]);

  const jump = useCallback(() => {
    const p = world.current.player;
    if (status === 'win') {
      const next = levelIndex + 1;
      if (next < LEVELS.length) loadLevel(next, true);
      else setStatus('all');
      return;
    }
    if (status === 'lose' || status === 'all') {
      loadLevel(0, false);
      return;
    }
    if (p.onGround) {
      p.vy = JUMP_VELOCITY;
      p.onGround = false;
    }
  }, [status, levelIndex, loadLevel]);

  const setLeft = useCallback((down: boolean) => {
    keys.current.left = down;
  }, []);
  const setRight = useCallback((down: boolean) => {
    keys.current.right = down;
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const down = (ev: KeyboardEvent) => {
      if (ev.key === 'ArrowLeft' || ev.key === 'a') keys.current.left = true;
      if (ev.key === 'ArrowRight' || ev.key === 'd') keys.current.right = true;
      if (ev.key === ' ' || ev.key === 'ArrowUp' || ev.key === 'w') jump();
      if (ev.key === 'r') loadLevel(0, false);
    };
    const up = (ev: KeyboardEvent) => {
      if (ev.key === 'ArrowLeft' || ev.key === 'a') keys.current.left = false;
      if (ev.key === 'ArrowRight' || ev.key === 'd') keys.current.right = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [jump, loadLevel]);

  useEffect(() => {
    const id = setInterval(() => {
      if (status !== 'play') return;
      const p = world.current.player;
      const lvl = LEVELS[levelIndex];

      applyInput(p, keys.current);
      applyGravity(p);
      clampPlayerToWorld(p, lvl.width);
      resolvePlatformCollisions(p, lvl.platforms);

      if (isPlayerDead(p)) {
        setStatus('lose');
        setSnapshot({ ...world.current });
        return;
      }

      moveEnemies(world.current.enemies);
      for (const e of world.current.enemies) {
        if (!e.alive || !intersects(p, e)) continue;
        const stomp = p.vy > 0 && p.y + p.h - e.y < 14;
        if (stomp) {
          e.alive = false;
          stompBounce(p);
          setScore((sc) => sc + 2);
        } else {
          setStatus('lose');
        }
      }

      for (const c of world.current.coins) {
        if (!c.taken && intersects(p, c)) {
          c.taken = true;
          setScore((sc) => sc + 1);
        }
      }

      if (intersects(p, lvl.flag)) {
        setStatus(levelIndex >= LEVELS.length - 1 ? 'all' : 'win');
      }

      world.current.cameraX = cameraX(p, lvl.width);
      setSnapshot({ player: { ...p }, coins: [...world.current.coins], enemies: [...world.current.enemies], cameraX: world.current.cameraX });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [status, levelIndex]);

  return {
    level: LEVELS[levelIndex],
    levelIndex,
    levelCount: LEVELS.length,
    status,
    score,
    player: snapshot.player,
    coins: snapshot.coins,
    enemies: snapshot.enemies,
    cameraX: snapshot.cameraX,
    view: VIEW,
    actions: { jump, reset, setLeft, setRight },
  };
}

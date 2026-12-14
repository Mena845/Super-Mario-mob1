export type Box = { x: number; y: number; w: number; h: number };

export type Coin = Box & { id: number; taken: boolean };

export type Enemy = Box & {
  dir: number;
  minX: number;
  maxX: number;
  speed: number;
  alive: boolean;
};

export type Player = Box & {
  vx: number;
  vy: number;
  onGround: boolean;
};

export type Level = {
  name: string;
  width: number;
  platforms: Box[];
  coins: Omit<Coin, 'taken'>[];
  enemies: Omit<Enemy, 'alive'>[];
  flag: Box;
  player: { x: number; y: number };
};

export type GameStatus = 'play' | 'win' | 'lose' | 'all';

export type InputState = { left: boolean; right: boolean };

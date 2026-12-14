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
  big: boolean;
};

export type BlockKind = 'question' | 'brick';
export type BonusKind = 'coin' | 'mushroom';

export type Block = Box & {
  id: number;
  kind: BlockKind;
  bonus: BonusKind;
  used: boolean;
};

export type Pipe = Box;

export type Pickup = Box & {
  id: number;
  kind: BonusKind;
  vx: number;
  vy: number;
  alive: boolean;
};

export type LevelTheme = 'overworld' | 'underground' | 'castle';

export type Level = {
  name: string;
  theme: LevelTheme;
  width: number;
  platforms: Box[];
  coins: Omit<Coin, 'taken'>[];
  enemies: Omit<Enemy, 'alive'>[];
  blocks: Omit<Block, 'used'>[];
  pipes: Pipe[];
  flag: Box;
  player: { x: number; y: number };
};

export type GameStatus = 'play' | 'win' | 'lose' | 'all';

export type InputState = { left: boolean; right: boolean };

export type TileType =
  | 'FLOOR'
  | 'WALL'
  | 'START'
  | 'GOAL'
  | 'SWITCH'
  | 'GATE_A'
  | 'GATE_B'
  | 'PORTAL_1'
  | 'PORTAL_2';

export type PhaseState = 'A' | 'B';

export type ThemeId = 'stone' | 'walnut' | 'ceramic';

export type GameMode = 'campaign' | 'endless';

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY';

export type EndlessDifficulty = 'easy' | 'medium' | 'hard';

export interface Coord {
  x: number;
  y: number;
}

export interface MazeLevel {
  id: string;
  title: string;
  subtitle: string;
  rows: number;
  cols: number;
  grid: TileType[][];
  start: Coord;
  goal: Coord;
  shards: Coord[];
  initialPhase: PhaseState;
  parMoves: number;
  fogEnabled: boolean;
  fogRadius: number;
  isCampaign: boolean;
  stageNumber?: number;
}

export interface MoveSnapshot {
  player: Coord;
  phase: PhaseState;
  collectedShards: string[];
  moves: number;
}

export interface StageRecord {
  bestMoves: number;
  bestTimeMs: number;
  stars: number;
}

export interface PersistentProgress {
  clearedStages: Record<string, StageRecord>;
  endlessClearedCount: number;
  endlessBestTimeByDiff: Partial<Record<EndlessDifficulty, number>>;
  theme: ThemeId;
  soundEnabled: boolean;
}

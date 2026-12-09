import {
  Coord,
  EndlessDifficulty,
  MazeLevel,
  PhaseState,
  TileType,
} from '../types/game';

interface RawStageDef {
  id: string;
  stageNumber: number;
  title: string;
  subtitle: string;
  initialPhase: PhaseState;
  fogEnabled: boolean;
  fogRadius: number;
  ascii: string[];
}

const RAW_CAMPAIGN_STAGES: RawStageDef[] = [
  {
    id: 'stage-01',
    stageNumber: 1,
    title: '첫 번째 중정',
    subtitle: '블록의 깊이와 동선을 익히는 입문 회랑',
    initialPhase: 'A',
    fogEnabled: false,
    fogRadius: 4,
    ascii: [
      '#########',
      '#S..#..*#',
      '###.#.#.#',
      '#...#...#',
      '#.###.#.#',
      '#.*...#.#',
      '#.###.#.#',
      '#.....#G#',
      '#########',
    ],
  },
  {
    id: 'stage-02',
    stageNumber: 2,
    title: '이중 회랑',
    subtitle: '갈림길 사이로 세 개의 코어를 모으세요',
    initialPhase: 'A',
    fogEnabled: false,
    fogRadius: 4,
    ascii: [
      '###########',
      '#S..#....*#',
      '###.#.###.#',
      '#...#.#...#',
      '#.###.#.###',
      '#.*.#.....#',
      '#.###.#.#.#',
      '#.......#.#',
      '###.###.#.#',
      '#......*#G#',
      '###########',
    ],
  },
  {
    id: 'stage-03',
    stageNumber: 3,
    title: '교차 게이트',
    subtitle: '스위치 패드로 A/B 가동 블록을 전환하세요',
    initialPhase: 'A',
    fogEnabled: false,
    fogRadius: 4,
    ascii: [
      '###########',
      '#S..B.T.A.#',
      '###.#.#.#.#',
      '#*..#.#...#',
      '###.#A###.#',
      '#...#.....#',
      '#.#####.#.#',
      '#...T...#.#',
      '#.###B###.#',
      '#..*..#..G#',
      '###########',
    ],
  },
  {
    id: 'stage-04',
    stageNumber: 4,
    title: '쌍둥이 연결로',
    subtitle: '단절된 블록 구역을 잇는 포탈 패드',
    initialPhase: 'A',
    fogEnabled: false,
    fogRadius: 4,
    ascii: [
      '#############',
      '#S....#...1*#',
      '#.###.#.###.#',
      '#.#*..#.#...#',
      '#.#.###.#.###',
      '#1#.....#2..#',
      '###.#####.#.#',
      '#...#...#.#.#',
      '#.###.#.#.#.#',
      '#..2..#...#G#',
      '#####.#####.#',
      '#..*........#',
      '#############',
    ],
  },
  {
    id: 'stage-05',
    stageNumber: 5,
    title: '전환의 아케이드',
    subtitle: '열린 문과 닫힌 문의 타이밍을 계산하세요',
    initialPhase: 'A',
    fogEnabled: false,
    fogRadius: 4,
    ascii: [
      '#############',
      '#S..A...#..*#',
      '#.###.#.#.###',
      '#..T..#.#...#',
      '#####B###.#.#',
      '#.*.#...#.#.#',
      '#.#.#.#.#B#.#',
      '#.#...#...#.#',
      '#.#####.###.#',
      '#...T...A..G#',
      '###.###.###.#',
      '#..*....#...#',
      '#############',
    ],
  },
  {
    id: 'stage-06',
    stageNumber: 6,
    title: '안개 속의 석조',
    subtitle: '제한된 시야 속에서 출구의 빛을 추적하세요',
    initialPhase: 'A',
    fogEnabled: true,
    fogRadius: 2.6,
    ascii: [
      '###############',
      '#S..#.....#..*#',
      '###.#.###.#.#.#',
      '#...#...#...#.#',
      '#.#####.#####.#',
      '#.#...#.....#.#',
      '#.#.#.#####.#.#',
      '#...#.*.#...#.#',
      '#.#####.#.###.#',
      '#.#.....#...#.#',
      '#.#.#######.#.#',
      '#.#...#...#...#',
      '#.###.#.#.###.#',
      '#..*....#....G#',
      '###############',
    ],
  },
  {
    id: 'stage-07',
    stageNumber: 7,
    title: '정밀 청사진',
    subtitle: '포탈과 교차 게이트가 맞물리는 복합 구조',
    initialPhase: 'A',
    fogEnabled: false,
    fogRadius: 4,
    ascii: [
      '###############',
      '#S..B.T.#*....#',
      '###.#.#.#.###.#',
      '#...#.#...#1#.#',
      '#.###A#####.#.#',
      '#.*...#...#.#.#',
      '#####.#.#.#.#.#',
      '#1..#...#...#.#',
      '###.#####B###.#',
      '#...#..T..#...#',
      '#.###.###.#.###',
      '#.#*..#...#2..#',
      '#.#.###.#####.#',
      '#2......A....G#',
      '###############',
    ],
  },
  {
    id: 'stage-08',
    stageNumber: 8,
    title: '모노리스의 정점',
    subtitle: '모든 기믹이 집약된 최종 건축 미로',
    initialPhase: 'A',
    fogEnabled: false,
    fogRadius: 4,
    ascii: [
      '#################',
      '#S..#...B.T.#..*#',
      '###.#.###.#.#.#.#',
      '#...#.#*..#...#.#',
      '#.###.#.###A###.#',
      '#.#...#...#.....#',
      '#.#.#####.###.#.#',
      '#1#.....#...#.#.#',
      '###.###.###.#B#.#',
      '#...#1..#...#...#',
      '#.###.###.#####.#',
      '#.*.#..T..#2....#',
      '###.#####.#.###.#',
      '#...#.....#.#*..#',
      '#.###.#####.#.###',
      '#2......A......G#',
      '#################',
    ],
  },
];

export function parseAsciiStage(def: RawStageDef): MazeLevel {
  const rows = def.ascii.length;
  const cols = def.ascii[0].length;
  const grid: TileType[][] = [];
  let start: Coord = { x: 1, y: 1 };
  let goal: Coord = { x: cols - 2, y: rows - 2 };
  const shards: Coord[] = [];

  for (let y = 0; y < rows; y++) {
    const row: TileType[] = [];
    for (let x = 0; x < cols; x++) {
      const ch = def.ascii[y][x];
      switch (ch) {
        case '#':
          row.push('WALL');
          break;
        case 'S':
          row.push('START');
          start = { x, y };
          break;
        case 'G':
          row.push('GOAL');
          goal = { x, y };
          break;
        case 'T':
          row.push('SWITCH');
          break;
        case 'A':
          row.push('GATE_A');
          break;
        case 'B':
          row.push('GATE_B');
          break;
        case '1':
          row.push('PORTAL_1');
          break;
        case '2':
          row.push('PORTAL_2');
          break;
        case '*':
          row.push('FLOOR');
          shards.push({ x, y });
          break;
        default:
          row.push('FLOOR');
          break;
      }
    }
    grid.push(row);
  }

  const level: MazeLevel = {
    id: def.id,
    stageNumber: def.stageNumber,
    title: def.title,
    subtitle: def.subtitle,
    rows,
    cols,
    grid,
    start,
    goal,
    shards,
    initialPhase: def.initialPhase,
    parMoves: 20,
    fogEnabled: def.fogEnabled,
    fogRadius: def.fogRadius,
    isCampaign: true,
  };

  const optimal = findOptimalPath(level);
  if (optimal && optimal.length > 1) {
    level.parMoves = optimal.length - 1;
  }

  return level;
}

export function isTileWalkable(tile: TileType, phase: PhaseState): boolean {
  if (tile === 'WALL') return false;
  if (tile === 'GATE_A' && phase === 'A') return false;
  if (tile === 'GATE_B' && phase === 'B') return false;
  return true;
}

export function findPortalTwin(
  grid: TileType[][],
  portalType: 'PORTAL_1' | 'PORTAL_2',
  from: Coord
): Coord | null {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === portalType && (x !== from.x || y !== from.y)) {
        return { x, y };
      }
    }
  }
  return null;
}

/**
 * State-space BFS shortest path solver.
 * Accounts for A/B switch phases, portal warps, and shard collection bitmask.
 * Returns sequence of stepped coordinates [start, ..., goal] or null if unsolvable.
 */
export function findOptimalPath(
  level: MazeLevel,
  fromPos: Coord = level.start,
  fromPhase: PhaseState = level.initialPhase,
  collectedSet: Set<string> = new Set()
): Coord[] | null {
  const shardIndexMap = new Map<string, number>();
  let initialMask = 0;
  level.shards.forEach((s, idx) => {
    const key = `${s.x},${s.y}`;
    shardIndexMap.set(key, idx);
    if (collectedSet.has(key)) {
      initialMask |= 1 << idx;
    }
  });

  const targetMask = (1 << level.shards.length) - 1;

  interface Node {
    x: number;
    y: number;
    phase: PhaseState;
    mask: number;
    parent: number;
    stepCoord: Coord;
  }

  const queue: Node[] = [
    {
      x: fromPos.x,
      y: fromPos.y,
      phase: fromPhase,
      mask: initialMask,
      parent: -1,
      stepCoord: fromPos,
    },
  ];
  const visited = new Set<string>([
    `${fromPos.x},${fromPos.y},${fromPhase},${initialMask}`,
  ]);

  const dirs = [
    { dx: 0, dy: -1 },
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
  ];

  let head = 0;
  const maxNodes = 45000;

  while (head < queue.length && queue.length < maxNodes) {
    const curr = queue[head];

    if (
      curr.x === level.goal.x &&
      curr.y === level.goal.y &&
      curr.mask === targetMask
    ) {
      const path: Coord[] = [];
      let ptr = head;
      while (ptr !== -1) {
        path.push(queue[ptr].stepCoord);
        ptr = queue[ptr].parent;
      }
      return path.reverse();
    }

    for (const { dx, dy } of dirs) {
      const nx = curr.x + dx;
      const ny = curr.y + dy;
      if (ny < 0 || ny >= level.rows || nx < 0 || nx >= level.cols) continue;

      const tile = level.grid[ny][nx];
      if (!isTileWalkable(tile, curr.phase)) continue;

      let nextPhase = curr.phase;
      let destX = nx;
      let destY = ny;

      if (tile === 'SWITCH') {
        nextPhase = curr.phase === 'A' ? 'B' : 'A';
      } else if (tile === 'PORTAL_1' || tile === 'PORTAL_2') {
        const twin = findPortalTwin(level.grid, tile, { x: nx, y: ny });
        if (twin) {
          destX = twin.x;
          destY = twin.y;
        }
      }

      let nextMask = curr.mask;
      const shardIdx = shardIndexMap.get(`${destX},${destY}`);
      if (shardIdx !== undefined) {
        nextMask |= 1 << shardIdx;
      }

      // Cannot step onto GOAL to finish unless all shards are collected (still walkable to pass through if needed, though usually dead end)
      const stateKey = `${destX},${destY},${nextPhase},${nextMask}`;
      if (!visited.has(stateKey)) {
        visited.add(stateKey);
        queue.push({
          x: destX,
          y: destY,
          phase: nextPhase,
          mask: nextMask,
          parent: head,
          stepCoord: { x: nx, y: ny },
        });
      }
    }

    head++;
  }

  return null;
}

export const CAMPAIGN_STAGES: MazeLevel[] =
  RAW_CAMPAIGN_STAGES.map(parseAsciiStage);

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateProceduralMaze(
  difficulty: EndlessDifficulty,
  fogEnabled: boolean
): MazeLevel {
  const sizeMap: Record<EndlessDifficulty, { size: number; label: string; braid: number }> = {
    easy: { size: 11, label: '입문 11×11', braid: 0.14 },
    medium: { size: 17, label: '표준 17×17', braid: 0.12 },
    hard: { size: 23, label: '마스터 23×23', braid: 0.1 },
  };

  const cfg = sizeMap[difficulty];
  const rows = cfg.size;
  const cols = cfg.size;

  const grid: TileType[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => 'WALL' as TileType)
  );

  // Recursive backtracker on odd coordinates
  const stack: Coord[] = [{ x: 1, y: 1 }];
  grid[1][1] = 'FLOOR';

  while (stack.length > 0) {
    const curr = stack[stack.length - 1];
    const neighbors = shuffle([
      { x: curr.x, y: curr.y - 2, mx: curr.x, my: curr.y - 1 },
      { x: curr.x + 2, y: curr.y, mx: curr.x + 1, my: curr.y },
      { x: curr.x, y: curr.y + 2, mx: curr.x, my: curr.y + 1 },
      { x: curr.x - 2, y: curr.y, mx: curr.x - 1, my: curr.y },
    ]).filter(
      (n) =>
        n.x > 0 &&
        n.x < cols - 1 &&
        n.y > 0 &&
        n.y < rows - 1 &&
        grid[n.y][n.x] === 'WALL'
    );

    if (neighbors.length === 0) {
      stack.pop();
    } else {
      const next = neighbors[0];
      grid[next.my][next.mx] = 'FLOOR';
      grid[next.y][next.x] = 'FLOOR';
      stack.push({ x: next.x, y: next.y });
    }
  }

  // Braid some dead ends to create interesting architectural loops
  for (let y = 1; y < rows - 1; y += 2) {
    for (let x = 1; x < cols - 1; x += 2) {
      const openNeighbors: Coord[] = [];
      const wallCandidates: { wx: number; wy: number; nx: number; ny: number }[] = [];
      const dirs = [
        { dx: 0, dy: -1 },
        { dx: 1, dy: 0 },
        { dx: 0, dy: 1 },
        { dx: -1, dy: 0 },
      ];
      for (const { dx, dy } of dirs) {
        const wx = x + dx;
        const wy = y + dy;
        const nx = x + dx * 2;
        const ny = y + dy * 2;
        if (nx > 0 && nx < cols - 1 && ny > 0 && ny < rows - 1) {
          if (grid[wy][wx] !== 'WALL') {
            openNeighbors.push({ x: wx, y: wy });
          } else {
            wallCandidates.push({ wx, wy, nx, ny });
          }
        }
      }
      if (openNeighbors.length === 1 && wallCandidates.length > 0 && Math.random() < cfg.braid) {
        const pick = wallCandidates[Math.floor(Math.random() * wallCandidates.length)];
        grid[pick.wy][pick.wx] = 'FLOOR';
      }
    }
  }

  const start: Coord = { x: 1, y: 1 };
  const goal: Coord = { x: cols - 2, y: rows - 2 };
  grid[start.y][start.x] = 'START';
  grid[goal.y][goal.x] = 'GOAL';

  // Pick 2 or 3 shard coordinates well-spaced from start and goal
  const floorCells: Coord[] = [];
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      if (grid[y][x] === 'FLOOR') {
        const distStart = Math.abs(x - start.x) + Math.abs(y - start.y);
        const distGoal = Math.abs(x - goal.x) + Math.abs(y - goal.y);
        if (distStart > 3 && distGoal > 3) {
          floorCells.push({ x, y });
        }
      }
    }
  }

  const shardCount = difficulty === 'easy' ? 2 : 3;
  const shards: Coord[] = [];
  const shuffledFloors = shuffle(floorCells);
  for (const c of shuffledFloors) {
    if (shards.length >= shardCount) break;
    const tooClose = shards.some(
      (s) => Math.abs(s.x - c.x) + Math.abs(s.y - c.y) < 4
    );
    if (!tooClose) {
      shards.push(c);
    }
  }

  // On medium/hard, optionally inject a Portal Pair that stays 100% solvable
  if (difficulty !== 'easy' && shuffledFloors.length > 10) {
    const p1 = shuffledFloors.find(
      (c) => !shards.some((s) => s.x === c.x && s.y === c.y)
    );
    const p2 = shuffledFloors.find(
      (c) =>
        p1 &&
        (Math.abs(c.x - p1.x) + Math.abs(c.y - p1.y) > 6) &&
        !shards.some((s) => s.x === c.x && s.y === c.y)
    );
    if (p1 && p2) {
      grid[p1.y][p1.x] = 'PORTAL_1';
      grid[p2.y][p2.x] = 'PORTAL_1';
    }
  }

  const level: MazeLevel = {
    id: `endless-${Date.now()}`,
    title: `랜덤 건축 미로`,
    subtitle: `${cfg.label} · 프리즘 코어 ${shards.length}개`,
    rows,
    cols,
    grid,
    start,
    goal,
    shards,
    initialPhase: 'A',
    parMoves: rows * 2,
    fogEnabled,
    fogRadius: difficulty === 'easy' ? 2.6 : 3.2,
    isCampaign: false,
  };

  const optimal = findOptimalPath(level);
  if (optimal && optimal.length > 1) {
    level.parMoves = optimal.length - 1;
  }

  return level;
}

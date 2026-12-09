import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlockGuideModal } from './components/BlockGuideModal';
import { BlockMazeBoard } from './components/BlockMazeBoard';
import { ControlPanel } from './components/ControlPanel';
import { TitleOverlay } from './components/TitleOverlay';
import { VictoryModal } from './components/VictoryModal';
import { BLOCK_THEMES } from './constants/themes';
import {
  Coord,
  EndlessDifficulty,
  GameMode,
  GameState,
  MazeLevel,
  MoveSnapshot,
  PersistentProgress,
  PhaseState,
  ThemeId,
} from './types/game';
import {
  CAMPAIGN_STAGES,
  findOptimalPath,
  findPortalTwin,
  generateProceduralMaze,
  isTileWalkable,
} from './utils/mazeEngine';
import { soundEngine } from './utils/sound';

const STORAGE_KEY = 'monoblock_maze_progress_v1';

const DEFAULT_PROGRESS: PersistentProgress = {
  clearedStages: {},
  endlessClearedCount: 0,
  endlessBestTimeByDiff: {},
  theme: 'stone',
  soundEnabled: true,
};

function loadProgress(): PersistentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistentProgress>;
    return {
      clearedStages: parsed.clearedStages ?? {},
      endlessClearedCount: parsed.endlessClearedCount ?? 0,
      endlessBestTimeByDiff: parsed.endlessBestTimeByDiff ?? {},
      theme: parsed.theme && BLOCK_THEMES[parsed.theme] ? parsed.theme : 'stone',
      soundEnabled: parsed.soundEnabled ?? true,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<PersistentProgress>(() => loadProgress());
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [mode, setMode] = useState<GameMode>('campaign');
  const [stageIndex, setStageIndex] = useState<number>(0);
  const [difficulty, setDifficulty] = useState<EndlessDifficulty>('medium');
  const [fogPreference, setFogPreference] = useState<boolean>(false);

  const [level, setLevel] = useState<MazeLevel>(() => CAMPAIGN_STAGES[0]);
  const [player, setPlayer] = useState<Coord>(() => CAMPAIGN_STAGES[0].start);
  const [phase, setPhase] = useState<PhaseState>(() => CAMPAIGN_STAGES[0].initialPhase);
  const [collectedShards, setCollectedShards] = useState<Set<string>>(() => new Set());
  const [moves, setMoves] = useState<number>(0);
  const [history, setHistory] = useState<MoveSnapshot[]>([]);
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [hintPath, setHintPath] = useState<Coord[] | null>(null);
  const [bumpDir, setBumpDir] = useState<{ dx: number; dy: number } | null>(null);
  const [showGuide, setShowGuide] = useState<boolean>(false);
  const [victoryStars, setVictoryStars] = useState<number>(3);

  const timerRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);
  const bumpTimeoutRef = useRef<number | null>(null);
  const hintTimeoutRef = useRef<number | null>(null);

  const theme = BLOCK_THEMES[progress.theme];

  // Sync sound engine & localStorage
  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Game clock
  useEffect(() => {
    if (gameState === 'PLAYING' && timerRunning) {
      lastTickRef.current = performance.now();
      timerRef.current = window.setInterval(() => {
        const now = performance.now();
        const delta = now - lastTickRef.current;
        lastTickRef.current = now;
        setElapsedMs((prev) => prev + delta);
      }, 200);
    }
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [gameState, timerRunning]);

  const initLevelState = useCallback((nextLevel: MazeLevel, nextMode: GameMode) => {
    setMode(nextMode);
    setLevel(nextLevel);
    setPlayer(nextLevel.start);
    setPhase(nextLevel.initialPhase);
    setCollectedShards(new Set());
    setMoves(0);
    setHistory([]);
    setElapsedMs(0);
    setTimerRunning(false);
    setHintPath(null);
    setGameState('PLAYING');
  }, []);

  const handleStartCampaignStage = useCallback(
    (idx: number) => {
      const target = CAMPAIGN_STAGES[idx] ?? CAMPAIGN_STAGES[0];
      setStageIndex(idx);
      initLevelState(target, 'campaign');
    },
    [initLevelState]
  );

  const handleStartEndless = useCallback(
    (diff: EndlessDifficulty = difficulty, fog: boolean = fogPreference) => {
      const next = generateProceduralMaze(diff, fog);
      initLevelState(next, 'endless');
    },
    [difficulty, fogPreference, initLevelState]
  );

  const handleRestart = useCallback(() => {
    initLevelState(level, mode);
  }, [initLevelState, level, mode]);

  const completeLevel = useCallback(
    (finalMoves: number, finalElapsedMs: number) => {
      setTimerRunning(false);
      soundEngine.playVictory();

      const ratio = level.parMoves > 0 ? finalMoves / level.parMoves : 1;
      const earnedStars = ratio <= 1.05 ? 3 : ratio <= 1.45 ? 2 : 1;
      setVictoryStars(earnedStars);

      setProgress((prev) => {
        if (level.isCampaign) {
          const existing = prev.clearedStages[level.id];
          const bestMoves = existing ? Math.min(existing.bestMoves, finalMoves) : finalMoves;
          const bestTimeMs = existing
            ? Math.min(existing.bestTimeMs, finalElapsedMs)
            : finalElapsedMs;
          const stars = existing ? Math.max(existing.stars, earnedStars) : earnedStars;
          return {
            ...prev,
            clearedStages: {
              ...prev.clearedStages,
              [level.id]: { bestMoves, bestTimeMs, stars },
            },
          };
        } else {
          const prevBest = prev.endlessBestTimeByDiff[difficulty];
          return {
            ...prev,
            endlessClearedCount: prev.endlessClearedCount + 1,
            endlessBestTimeByDiff: {
              ...prev.endlessBestTimeByDiff,
              [difficulty]:
                prevBest !== undefined ? Math.min(prevBest, finalElapsedMs) : finalElapsedMs,
            },
          };
        }
      });

      setGameState('ROUND_SUMMARY');
    },
    [difficulty, level]
  );

  const triggerBump = useCallback((dx: number, dy: number) => {
    soundEngine.playBump();
    setBumpDir({ dx, dy });
    if (bumpTimeoutRef.current !== null) clearTimeout(bumpTimeoutRef.current);
    bumpTimeoutRef.current = window.setTimeout(() => setBumpDir(null), 110);
  }, []);

  const attemptStep = useCallback(
    (dx: number, dy: number) => {
      if (gameState !== 'PLAYING' || showGuide) return;

      const nx = player.x + dx;
      const ny = player.y + dy;
      if (ny < 0 || ny >= level.rows || nx < 0 || nx >= level.cols) {
        triggerBump(dx, dy);
        return;
      }

      const targetTile = level.grid[ny][nx];
      if (!isTileWalkable(targetTile, phase)) {
        triggerBump(dx, dy);
        return;
      }

      if (!timerRunning) {
        setTimerRunning(true);
      }

      // Save undo snapshot
      setHistory((prev) => [
        ...prev,
        {
          player,
          phase,
          collectedShards: Array.from(collectedShards),
          moves,
        },
      ]);

      let nextPos: Coord = { x: nx, y: ny };
      let nextPhase: PhaseState = phase;
      let playedSpecialSound = false;

      if (targetTile === 'SWITCH') {
        nextPhase = phase === 'A' ? 'B' : 'A';
        soundEngine.playSwitch();
        playedSpecialSound = true;
      } else if (targetTile === 'PORTAL_1' || targetTile === 'PORTAL_2') {
        const twin = findPortalTwin(level.grid, targetTile, nextPos);
        if (twin) {
          nextPos = twin;
          soundEngine.playPortal();
          playedSpecialSound = true;
        }
      }

      const nextShards = new Set(collectedShards);
      const shardKey = `${nextPos.x},${nextPos.y}`;
      const isShardHere = level.shards.some((s) => `${s.x},${s.y}` === shardKey);
      if (isShardHere && !nextShards.has(shardKey)) {
        nextShards.add(shardKey);
        soundEngine.playShard();
        playedSpecialSound = true;
      }

      if (!playedSpecialSound) {
        soundEngine.playStep();
      }

      const nextMoves = moves + 1;
      setPlayer(nextPos);
      setPhase(nextPhase);
      setCollectedShards(nextShards);
      setMoves(nextMoves);
      setHintPath(null);

      // Check win condition
      if (
        nextPos.x === level.goal.x &&
        nextPos.y === level.goal.y &&
        nextShards.size >= level.shards.length
      ) {
        completeLevel(nextMoves, elapsedMs);
      }
    },
    [
      collectedShards,
      completeLevel,
      elapsedMs,
      gameState,
      level,
      moves,
      phase,
      player,
      showGuide,
      timerRunning,
      triggerBump,
    ]
  );

  const handleTileClick = useCallback(
    (target: Coord) => {
      if (gameState !== 'PLAYING' || showGuide) return;
      const dx = target.x - player.x;
      const dy = target.y - player.y;
      if (dx === 0 && dy === 0) return;
      if (dx !== 0 && dy !== 0) return;

      const stepX = dx === 0 ? 0 : dx > 0 ? 1 : -1;
      const stepY = dy === 0 ? 0 : dy > 0 ? 1 : -1;
      const dist = Math.abs(dx) + Math.abs(dy);

      // Walk step-by-step along straight line only if every intermediate cell is unobstructed
      let cx = player.x;
      let cy = player.y;
      for (let i = 0; i < dist; i++) {
        cx += stepX;
        cy += stepY;
        const t = level.grid[cy]?.[cx];
        if (!t || !isTileWalkable(t, phase)) {
          // If at least adjacent cell is invalid, bump
          if (i === 0) triggerBump(stepX, stepY);
          return;
        }
      }

      // If distance is 1, execute single step; if > 1 and straight corridor, execute 1 step toward it
      // (or multi-step? Stepping 1 cell on click/tap when >1 or sliding to corner feels great, let's do 1 step if distance > 1 OR full clear straight glide? Wait: stepping 1 cell if adjacent, or sliding if straight line clear without switches/portals!)
      if (dist === 1) {
        attemptStep(stepX, stepY);
        return;
      }

      // Check if path has any switch/portal in between; if clean floor, slide cleanly in one turn per tile or single move?
      // To keep move count accurate and predictable, let's advance 1 step in the clicked direction!
      attemptStep(stepX, stepY);
    },
    [attemptStep, gameState, level.grid, phase, player.x, player.y, showGuide, triggerBump]
  );

  const handleUndo = useCallback(() => {
    if (gameState !== 'PLAYING' || history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setPlayer(prev.player);
    setPhase(prev.phase);
    setCollectedShards(new Set(prev.collectedShards));
    setMoves(prev.moves);
    setHintPath(null);
    soundEngine.playStep();
  }, [gameState, history]);

  const handleHint = useCallback(() => {
    if (gameState !== 'PLAYING') return;
    const path = findOptimalPath(level, player, phase, collectedShards);
    if (path) {
      setHintPath(path);
      if (hintTimeoutRef.current !== null) clearTimeout(hintTimeoutRef.current);
      hintTimeoutRef.current = window.setTimeout(() => setHintPath(null), 3500);
    }
  }, [collectedShards, gameState, level, phase, player]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showGuide) {
        if (e.key === 'Escape') setShowGuide(false);
        return;
      }
      if (gameState !== 'PLAYING') return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          attemptStep(0, -1);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          attemptStep(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          attemptStep(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          attemptStep(1, 0);
          break;
        case 'z':
        case 'Z':
          e.preventDefault();
          handleUndo();
          break;
        case 'h':
        case 'H':
          e.preventDefault();
          handleHint();
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          handleRestart();
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [attemptStep, gameState, handleHint, handleRestart, handleUndo, showGuide]);

  const nextUnclearedStageIdx = useMemo(() => {
    const idx = CAMPAIGN_STAGES.findIndex((s) => !progress.clearedStages[s.id]);
    return idx === -1 ? 0 : idx;
  }, [progress.clearedStages]);

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{
        backgroundColor: theme.pageBg,
        color: theme.textPrimary,
      }}
    >
      {/* Top Bar Contract: 3 Zones (Brand Wordmark — 4 Nav Links — 1 Primary Action) */}
      <header
        className="w-full border-b px-4 sm:px-8 py-3.5"
        style={{
          backgroundColor: theme.panelBg,
          borderColor: theme.panelBorder,
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setGameState('TITLE_MENU')}
            className="text-lg font-extrabold tracking-tight font-display whitespace-nowrap shrink-0 cursor-pointer"
          >
            MONOBLOCK
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setGameState('TITLE_MENU')}
              className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
              style={{
                color: gameState === 'TITLE_MENU' ? theme.textPrimary : theme.textSecondary,
              }}
            >
              스테이지 목록
            </button>
            <button
              type="button"
              onClick={() => handleStartCampaignStage(stageIndex)}
              className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
              style={{
                color:
                  gameState !== 'TITLE_MENU' && mode === 'campaign'
                    ? theme.textPrimary
                    : theme.textSecondary,
              }}
            >
              캠페인
            </button>
            <button
              type="button"
              onClick={() => handleStartEndless(difficulty, fogPreference)}
              className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
              style={{
                color:
                  gameState !== 'TITLE_MENU' && mode === 'endless'
                    ? theme.textPrimary
                    : theme.textSecondary,
              }}
            >
              무한 미로
            </button>
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
              style={{ color: theme.textSecondary }}
            >
              블록 안내
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            {gameState === 'TITLE_MENU' ? (
              <button
                type="button"
                onClick={() => handleStartCampaignStage(nextUnclearedStageIdx)}
                className="px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: theme.accentBg,
                  color: theme.accentText,
                }}
              >
                게임 시작
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleStartEndless(difficulty, fogPreference)}
                className="px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: theme.accentBg,
                  color: theme.accentText,
                }}
              >
                새 미로
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center">
        {gameState === 'TITLE_MENU' ? (
          <TitleOverlay
            stages={CAMPAIGN_STAGES}
            clearedStages={progress.clearedStages}
            endlessClearedCount={progress.endlessClearedCount}
            theme={theme}
            onStartCampaignStage={handleStartCampaignStage}
            onStartEndless={() => handleStartEndless(difficulty, fogPreference)}
          />
        ) : (
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-6">
            {/* Compact Mobile Sub-nav */}
            <div className="flex md:hidden items-center justify-between gap-3 mb-4 text-xs">
              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="font-medium underline underline-offset-4 cursor-pointer"
                style={{ color: theme.textSecondary }}
              >
                스테이지 목록
              </button>
              <button
                type="button"
                onClick={() => setShowGuide(true)}
                className="font-medium underline underline-offset-4 cursor-pointer"
                style={{ color: theme.textSecondary }}
              >
                블록 안내
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Dominant Visual Anchor: 2.5D Tactile Block Maze Board */}
              <div className="lg:col-span-8 flex items-center justify-center">
                <BlockMazeBoard
                  level={level}
                  player={player}
                  phase={phase}
                  collectedShards={collectedShards}
                  hintPath={hintPath}
                  theme={theme}
                  bumpDir={bumpDir}
                  onMoveDir={attemptStep}
                  onTileClick={handleTileClick}
                />
              </div>

              {/* Architectural Control & Telemetry Panel */}
              <div className="lg:col-span-4">
                <ControlPanel
                  level={level}
                  mode={mode}
                  difficulty={difficulty}
                  fogPreference={fogPreference}
                  moves={moves}
                  elapsedMs={elapsedMs}
                  phase={phase}
                  collectedCount={collectedShards.size}
                  canUndo={history.length > 0}
                  soundEnabled={progress.soundEnabled}
                  theme={theme}
                  themeId={progress.theme}
                  onUndo={handleUndo}
                  onHint={handleHint}
                  onRestart={handleRestart}
                  onMoveDir={attemptStep}
                  onSelectTheme={(id: ThemeId) =>
                    setProgress((prev) => ({ ...prev, theme: id }))
                  }
                  onToggleSound={() =>
                    setProgress((prev) => ({
                      ...prev,
                      soundEnabled: !prev.soundEnabled,
                    }))
                  }
                  onChangeDifficulty={(d: EndlessDifficulty) => {
                    setDifficulty(d);
                    handleStartEndless(d, fogPreference);
                  }}
                  onToggleFogPreference={() => {
                    const nextFog = !fogPreference;
                    setFogPreference(nextFog);
                    handleStartEndless(difficulty, nextFog);
                  }}
                  onGenerateNewEndless={() =>
                    handleStartEndless(difficulty, fogPreference)
                  }
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      {showGuide && (
        <BlockGuideModal theme={theme} onClose={() => setShowGuide(false)} />
      )}

      {gameState === 'ROUND_SUMMARY' && (
        <VictoryModal
          level={level}
          mode={mode}
          moves={moves}
          elapsedMs={elapsedMs}
          stars={victoryStars}
          hasNextStage={mode === 'campaign' && stageIndex < CAMPAIGN_STAGES.length - 1}
          theme={theme}
          onNextStage={() => handleStartCampaignStage(stageIndex + 1)}
          onGenerateNewEndless={() => handleStartEndless(difficulty, fogPreference)}
          onPlayAgain={handleRestart}
          onBackToMenu={() => setGameState('TITLE_MENU')}
        />
      )}
    </div>
  );
}

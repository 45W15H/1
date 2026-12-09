import React, { useMemo, useRef } from 'react';
import { BlockTheme } from '../constants/themes';
import { Coord, MazeLevel, PhaseState, TileType } from '../types/game';
import { isTileWalkable } from '../utils/mazeEngine';

interface BlockMazeBoardProps {
  level: MazeLevel;
  player: Coord;
  phase: PhaseState;
  collectedShards: Set<string>;
  hintPath: Coord[] | null;
  theme: BlockTheme;
  bumpDir: { dx: number; dy: number } | null;
  onMoveDir: (dx: number, dy: number) => void;
  onTileClick: (target: Coord) => void;
}

const CELL = 44;
const DEPTH = 13;
const PAD = 16;

export const BlockMazeBoard: React.FC<BlockMazeBoardProps> = ({
  level,
  player,
  phase,
  collectedShards,
  hintPath,
  theme,
  bumpDir,
  onMoveDir,
  onTileClick,
}) => {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const svgWidth = level.cols * CELL + PAD * 2;
  const svgHeight = level.rows * CELL + DEPTH + PAD * 2;
  const originX = PAD;
  const originY = PAD + DEPTH;

  const allShardsCollected = collectedShards.size >= level.shards.length;

  const hintSet = useMemo(() => {
    const map = new Map<string, number>();
    if (!hintPath) return map;
    hintPath.forEach((c, idx) => {
      if (idx > 0 && idx <= 6) {
        map.set(`${c.x},${c.y}`, idx);
      }
    });
    return map;
  }, [hintPath]);

  const isRaisedBlock = (tile: TileType): boolean => {
    if (tile === 'WALL') return true;
    if (tile === 'GATE_A' && phase === 'A') return true;
    if (tile === 'GATE_B' && phase === 'B') return true;
    return false;
  };

  const renderWallOrGateBlock = (x: number, y: number, tile: TileType) => {
    const px = originX + x * CELL;
    const py = originY + y * CELL;

    if (tile === 'WALL') {
      const hasNorth = y > 0 && level.grid[y - 1][x] === 'WALL';
      const hasSouth = y < level.rows - 1 && level.grid[y + 1][x] === 'WALL';
      const hasWest = x > 0 && level.grid[y][x - 1] === 'WALL';
      const hasEast = x < level.cols - 1 && level.grid[y][x + 1] === 'WALL';

      const topY = py - DEPTH;

      return (
        <g key={`blk-${x}-${y}`}>
          {/* South Front Extrusion Face (only visible when south neighbor is not a solid wall) */}
          {!hasSouth && (
            <g>
              <rect
                x={px}
                y={py + CELL - DEPTH}
                width={CELL}
                height={DEPTH}
                fill={theme.wallFront}
              />
              {/* Subtle vertical stone groove */}
              <rect
                x={px}
                y={py + CELL - 3}
                width={CELL}
                height={3}
                fill={theme.wallFrontShade}
              />
              {!hasWest && (
                <line
                  x1={px + 0.5}
                  y1={py + CELL - DEPTH}
                  x2={px + 0.5}
                  y2={py + CELL}
                  stroke={theme.wallFrontShade}
                  strokeWidth={1}
                />
              )}
              {!hasEast && (
                <line
                  x1={px + CELL - 0.5}
                  y1={py + CELL - DEPTH}
                  x2={px + CELL - 0.5}
                  y2={py + CELL}
                  stroke={theme.wallFrontShade}
                  strokeWidth={1}
                />
              )}
            </g>
          )}

          {/* Top Architectural Face */}
          <rect
            x={px}
            y={topY}
            width={CELL}
            height={CELL}
            fill={theme.wallTop}
          />

          {/* Tactile Block Seam Lines */}
          <rect
            x={px + 0.5}
            y={topY + 0.5}
            width={CELL - 1}
            height={CELL - 1}
            fill="none"
            stroke={theme.wallStroke}
            strokeWidth={1}
            opacity={0.55}
          />

          {/* Top & Left Chamfered Highlight Bevels */}
          {!hasNorth && (
            <rect
              x={px + (hasWest ? 0 : 1)}
              y={topY + 1}
              width={CELL - (hasWest ? 0 : 1) - (hasEast ? 0 : 1)}
              height={2.5}
              fill={theme.wallTopBevel}
            />
          )}
          {!hasWest && (
            <rect
              x={px + 1}
              y={topY + 1}
              width={2.5}
              height={CELL - 2}
              fill={theme.wallTopBevel}
              opacity={0.7}
            />
          )}

          {/* Subtle Inner Architectural Block Recess on Standalone Pillars or Alternating Blocks */}
          {!hasNorth && !hasSouth && !hasWest && !hasEast && (
            <rect
              x={px + 9}
              y={topY + 9}
              width={CELL - 18}
              height={CELL - 18}
              rx={2}
              fill="none"
              stroke={theme.wallTopBevel}
              strokeWidth={1.5}
              opacity={0.75}
            />
          )}
        </g>
      );
    }

    if (tile === 'GATE_A' && phase === 'A') {
      const topY = py - DEPTH + 2;
      return (
        <g key={`gateA-${x}-${y}`}>
          <rect
            x={px + 2}
            y={py + CELL - DEPTH + 2}
            width={CELL - 4}
            height={DEPTH - 2}
            rx={2}
            fill={theme.gateAFront}
          />
          <rect
            x={px + 2}
            y={topY}
            width={CELL - 4}
            height={CELL - 4}
            rx={3}
            fill={theme.gateATop}
          />
          <rect
            x={px + 6}
            y={topY + 6}
            width={CELL - 12}
            height={CELL - 12}
            rx={2}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth={1.5}
          />
          <text
            x={px + CELL / 2}
            y={topY + CELL / 2 + 3}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#FFFFFF"
            className="font-display select-none pointer-events-none"
          >
            A
          </text>
        </g>
      );
    }

    if (tile === 'GATE_B' && phase === 'B') {
      const topY = py - DEPTH + 2;
      return (
        <g key={`gateB-${x}-${y}`}>
          <rect
            x={px + 2}
            y={py + CELL - DEPTH + 2}
            width={CELL - 4}
            height={DEPTH - 2}
            rx={2}
            fill={theme.gateBFront}
          />
          <rect
            x={px + 2}
            y={topY}
            width={CELL - 4}
            height={CELL - 4}
            rx={3}
            fill={theme.gateBTop}
          />
          <rect
            x={px + 6}
            y={topY + 6}
            width={CELL - 12}
            height={CELL - 12}
            rx={2}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth={1.5}
          />
          <text
            x={px + CELL / 2}
            y={topY + CELL / 2 + 3}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#FFFFFF"
            className="font-display select-none pointer-events-none"
          >
            B
          </text>
        </g>
      );
    }

    return null;
  };

  const renderFloorTile = (x: number, y: number, tile: TileType) => {
    const px = originX + x * CELL;
    const py = originY + y * CELL;
    const isAlt = (x + y) % 2 === 1;
    const walkable = isTileWalkable(tile, phase);
    const isAdjacent =
      Math.abs(x - player.x) + Math.abs(y - player.y) === 1 && walkable;
    const isStraightLine =
      (x === player.x || y === player.y) &&
      (x !== player.x || y !== player.y) &&
      walkable;

    return (
      <g
        key={`flr-${x}-${y}`}
        onClick={() => {
          if (walkable) onTileClick({ x, y });
        }}
        className={isAdjacent || isStraightLine ? 'cursor-pointer' : 'cursor-default'}
      >
        <rect
          x={px}
          y={py}
          width={CELL}
          height={CELL}
          fill={isAlt ? theme.floorAlt : theme.floorLight}
          stroke={theme.floorGridLine}
          strokeWidth={0.75}
        />

        {/* Ambient occlusion shadow cast from north wall block */}
        {y > 0 && isRaisedBlock(level.grid[y - 1][x]) && (
          <rect
            x={px}
            y={py}
            width={CELL}
            height={7}
            fill={theme.shadowColor}
          />
        )}

        {/* Ambient occlusion shadow cast from west wall block */}
        {x > 0 && isRaisedBlock(level.grid[y][x - 1]) && (
          <rect
            x={px}
            y={py}
            width={5}
            height={CELL}
            fill={theme.shadowColor}
            opacity={0.5}
          />
        )}

        {/* START Plinth */}
        {tile === 'START' && (
          <g>
            <rect
              x={px + 7}
              y={py + 7}
              width={CELL - 14}
              height={CELL - 14}
              rx={3}
              fill="none"
              stroke={theme.textMuted}
              strokeWidth={1.25}
              strokeDasharray="3 3"
              opacity={0.65}
            />
            <text
              x={px + CELL / 2}
              y={py + CELL / 2 + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={theme.textMuted}
              className="font-mono-num select-none pointer-events-none"
            >
              IN
            </text>
          </g>
        )}

        {/* SWITCH Pad */}
        {tile === 'SWITCH' && (
          <g>
            <rect
              x={px + 6}
              y={py + 6}
              width={CELL - 12}
              height={CELL - 12}
              rx={5}
              fill={theme.switchBg}
              stroke={phase === 'A' ? theme.gateATop : theme.gateBTop}
              strokeWidth={1.5}
            />
            <circle
              cx={px + CELL / 2}
              cy={py + CELL / 2}
              r={10}
              fill={phase === 'A' ? theme.gateATop : theme.gateBTop}
            />
            <text
              x={px + CELL / 2}
              y={py + CELL / 2 + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#FFFFFF"
              className="font-display select-none pointer-events-none"
            >
              {phase}
            </text>
          </g>
        )}

        {/* Retracted (Open) Gate A/B Grate */}
        {tile === 'GATE_A' && phase === 'B' && (
          <g opacity={0.65}>
            <rect
              x={px + 5}
              y={py + 5}
              width={CELL - 10}
              height={CELL - 10}
              rx={3}
              fill="none"
              stroke={theme.gateATop}
              strokeWidth={1.5}
              strokeDasharray="4 3"
            />
            <text
              x={px + CELL / 2}
              y={py + CELL / 2 + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={theme.gateATop}
              className="font-display select-none pointer-events-none"
            >
              A
            </text>
          </g>
        )}
        {tile === 'GATE_B' && phase === 'A' && (
          <g opacity={0.65}>
            <rect
              x={px + 5}
              y={py + 5}
              width={CELL - 10}
              height={CELL - 10}
              rx={3}
              fill="none"
              stroke={theme.gateBTop}
              strokeWidth={1.5}
              strokeDasharray="4 3"
            />
            <text
              x={px + CELL / 2}
              y={py + CELL / 2 + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={theme.gateBTop}
              className="font-display select-none pointer-events-none"
            >
              B
            </text>
          </g>
        )}

        {/* PORTAL 1 & 2 */}
        {(tile === 'PORTAL_1' || tile === 'PORTAL_2') && (
          <g>
            <circle
              cx={px + CELL / 2}
              cy={py + CELL / 2}
              r={14}
              fill="none"
              stroke={tile === 'PORTAL_1' ? theme.portal1 : theme.portal2}
              strokeWidth={2}
              opacity={0.45}
              className="animate-pulse-ring"
            />
            {tile === 'PORTAL_1' ? (
              <polygon
                points={`${px + CELL / 2},${py + 11} ${px + CELL - 11},${py + CELL / 2} ${px + CELL / 2},${py + CELL - 11} ${px + 11},${py + CELL / 2}`}
                fill={theme.portal1}
                opacity={0.85}
              />
            ) : (
              <circle
                cx={px + CELL / 2}
                cy={py + CELL / 2}
                r={9}
                fill={theme.portal2}
                opacity={0.85}
              />
            )}
            <text
              x={px + CELL / 2}
              y={py + CELL / 2 + 3.5}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#FFFFFF"
              className="font-mono-num select-none pointer-events-none"
            >
              {tile === 'PORTAL_1' ? '1' : '2'}
            </text>
          </g>
        )}

        {/* GOAL Pad */}
        {tile === 'GOAL' && (
          <g>
            {allShardsCollected ? (
              <g>
                <rect
                  x={px + 5}
                  y={py + 5}
                  width={CELL - 10}
                  height={CELL - 10}
                  rx={5}
                  fill={theme.goalActive}
                  opacity={0.22}
                  className="animate-pulse-ring"
                />
                <rect
                  x={px + 9}
                  y={py + 9}
                  width={CELL - 18}
                  height={CELL - 18}
                  rx={4}
                  fill={theme.goalActive}
                />
                <path
                  d={`M ${px + 16} ${py + 22} L ${px + 20} ${py + 26} L ${px + 29} ${py + 17}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ) : (
              <g>
                <rect
                  x={px + 8}
                  y={py + 8}
                  width={CELL - 16}
                  height={CELL - 16}
                  rx={4}
                  fill={theme.goalLocked}
                  opacity={0.25}
                  stroke={theme.goalLocked}
                  strokeWidth={1.5}
                />
                <text
                  x={px + CELL / 2}
                  y={py + CELL / 2 + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill={theme.textSecondary}
                  className="font-mono-num select-none pointer-events-none"
                >
                  {collectedShards.size}/{level.shards.length}
                </text>
              </g>
            )}
          </g>
        )}

        {/* Hint Trail Step */}
        {hintSet.has(`${x},${y}`) && (
          <circle
            cx={px + CELL / 2}
            cy={py + CELL / 2}
            r={5}
            fill={theme.hintColor}
            opacity={0.75}
          />
        )}
      </g>
    );
  };

  // Partition walls into behind-player (y <= player.y) and in-front-of-player (y > player.y)
  // so the persistent Player Cube node animates smoothly while keeping 2.5D south-wall occlusion!
  const behindBlocks: React.ReactNode[] = [];
  const frontBlocks: React.ReactNode[] = [];

  for (let y = 0; y < level.rows; y++) {
    for (let x = 0; x < level.cols; x++) {
      const tile = level.grid[y][x];
      const blockEl = renderWallOrGateBlock(x, y, tile);
      if (blockEl) {
        if (y <= player.y) {
          behindBlocks.push(blockEl);
        } else {
          frontBlocks.push(blockEl);
        }
      }
    }
  }

  // Player cube position
  const bumpOffsetX = bumpDir ? bumpDir.dx * 4 : 0;
  const bumpOffsetY = bumpDir ? bumpDir.dy * 4 : 0;
  const playerTx = originX + player.x * CELL + bumpOffsetX;
  const playerTy = originY + player.y * CELL + bumpOffsetY;
  const cubeSize = 26;
  const cubeDepth = 10;
  const cubeOffset = (CELL - cubeSize) / 2;

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.hypot(dx, dy) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      onMoveDir(dx > 0 ? 1 : -1, 0);
    } else {
      onMoveDir(0, dy > 0 ? 1 : -1);
    }
  };

  // Fog-of-war gradient mask centered on player
  const fogCenterX = originX + player.x * CELL + CELL / 2;
  const fogCenterY = originY + player.y * CELL + CELL / 2;
  const fogInnerR = level.fogRadius * CELL * 0.65;
  const fogOuterR = level.fogRadius * CELL * 1.25;

  return (
    <div
      className="relative flex items-center justify-center w-full h-full select-none touch-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="w-full h-auto max-h-[74vh] drop-shadow-sm"
        role="img"
        aria-label={`${level.title} 미로 보드 (${level.cols}x${level.rows})`}
      >
        <defs>
          <radialGradient
            id="torch-mask-grad"
            cx={fogCenterX}
            cy={fogCenterY}
            r={fogOuterR}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="black" />
            <stop
              offset={`${Math.min(85, Math.round((fogInnerR / fogOuterR) * 100))}%`}
              stopColor="black"
            />
            <stop offset="100%" stopColor="white" />
          </radialGradient>
          <mask id="torch-fog-mask">
            <rect x="0" y="0" width={svgWidth} height={svgHeight} fill="white" />
            <circle
              cx={fogCenterX}
              cy={fogCenterY}
              r={fogOuterR}
              fill="url(#torch-mask-grad)"
            />
          </mask>
        </defs>

        {/* Outer Architectural Plinth Frame */}
        <rect
          x={2}
          y={2}
          width={svgWidth - 4}
          height={svgHeight - 4}
          rx={10}
          fill={theme.boardFrameBg}
          stroke={theme.boardFrameBorder}
          strokeWidth={1.5}
        />

        {/* Floor Layer */}
        <g>
          {level.grid.map((row, y) =>
            row.map((tile, x) => renderFloorTile(x, y, tile))
          )}
        </g>

        {/* Collectible Prism Shards (Uncollected) */}
        <g>
          {level.shards.map((shard) => {
            const key = `${shard.x},${shard.y}`;
            if (collectedShards.has(key)) return null;
            const sx = originX + shard.x * CELL + CELL / 2;
            const sy = originY + shard.y * CELL + CELL / 2;
            return (
              <g key={`shard-${key}`}>
                <ellipse
                  cx={sx}
                  cy={sy + 9}
                  rx={7}
                  ry={3}
                  fill={theme.shadowColor}
                />
                <g className="animate-float-gentle">
                  <polygon
                    points={`${sx},${sy - 11} ${sx + 9},${sy - 1} ${sx},${sy + 7} ${sx - 9},${sy - 1}`}
                    fill={theme.shardColor}
                    stroke="#FFFFFF"
                    strokeWidth={1.2}
                  />
                  <polygon
                    points={`${sx},${sy - 11} ${sx + 9},${sy - 1} ${sx},${sy - 1}`}
                    fill="rgba(255,255,255,0.35)"
                  />
                </g>
              </g>
            );
          })}
        </g>

        {/* Elevated Wall & Gate Blocks Behind Player */}
        <g>{behindBlocks}</g>

        {/* Persistent 2.5D Player Cube */}
        <g
          style={{
            transform: `translate(${playerTx}px, ${playerTy}px)`,
            transition: 'transform 115ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Drop Shadow */}
          <rect
            x={cubeOffset + 1}
            y={cubeOffset + 4}
            width={cubeSize}
            height={cubeSize - 2}
            rx={5}
            fill={theme.shadowColor}
          />
          {/* Front South Face of Cube */}
          <rect
            x={cubeOffset}
            y={cubeOffset + cubeSize - cubeDepth}
            width={cubeSize}
            height={cubeDepth}
            rx={4}
            fill={theme.playerFront}
          />
          {/* Top Face of Cube */}
          <rect
            x={cubeOffset}
            y={cubeOffset - cubeDepth + 2}
            width={cubeSize}
            height={cubeSize}
            rx={5}
            fill={theme.playerTop}
          />
          {/* Inner Architectural Cap */}
          <rect
            x={cubeOffset + 6}
            y={cubeOffset - cubeDepth + 8}
            width={cubeSize - 12}
            height={cubeSize - 12}
            rx={2.5}
            fill={theme.playerCore}
            opacity={0.92}
          />
        </g>

        {/* Elevated Wall & Gate Blocks In Front of Player (2.5D Occlusion) */}
        <g>{frontBlocks}</g>

        {/* Fog-of-War Overlay */}
        {level.fogEnabled && (
          <g mask="url(#torch-fog-mask)" className="pointer-events-none">
            <rect
              x={2}
              y={2}
              width={svgWidth - 4}
              height={svgHeight - 4}
              rx={10}
              fill={theme.fogColor}
              opacity={0.94}
            />
          </g>
        )}
      </svg>
    </div>
  );
};

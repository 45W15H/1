import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BLOCK_THEMES, BlockTheme } from '../constants/themes';
import {
  EndlessDifficulty,
  GameMode,
  MazeLevel,
  PhaseState,
  ThemeId,
} from '../types/game';

interface ControlPanelProps {
  level: MazeLevel;
  mode: GameMode;
  difficulty: EndlessDifficulty;
  fogPreference: boolean;
  moves: number;
  elapsedMs: number;
  phase: PhaseState;
  collectedCount: number;
  canUndo: boolean;
  soundEnabled: boolean;
  theme: BlockTheme;
  themeId: ThemeId;
  onUndo: () => void;
  onHint: () => void;
  onRestart: () => void;
  onMoveDir: (dx: number, dy: number) => void;
  onSelectTheme: (id: ThemeId) => void;
  onToggleSound: () => void;
  onChangeDifficulty: (diff: EndlessDifficulty) => void;
  onToggleFogPreference: () => void;
  onGenerateNewEndless: () => void;
}

export function formatTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  level,
  mode,
  difficulty,
  fogPreference,
  moves,
  elapsedMs,
  phase,
  collectedCount,
  canUndo,
  soundEnabled,
  theme,
  themeId,
  onUndo,
  onHint,
  onRestart,
  onMoveDir,
  onSelectTheme,
  onToggleSound,
  onChangeDifficulty,
  onToggleFogPreference,
  onGenerateNewEndless,
}) => {
  const hasSwitches = level.grid.some((row) =>
    row.some((t) => t === 'SWITCH' || t === 'GATE_A' || t === 'GATE_B')
  );

  return (
    <aside
      className="flex flex-col gap-5 p-5 rounded-xl border transition-colors"
      style={{
        backgroundColor: theme.panelBg,
        borderColor: theme.panelBorder,
        color: theme.textPrimary,
      }}
    >
      {/* Level Header & Unboxed Metadata */}
      <div className="flex flex-col gap-1.5 pb-4 border-b" style={{ borderColor: theme.panelBorder }}>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold tracking-tight font-display truncate">
            {level.stageNumber ? `${String(level.stageNumber).padStart(2, '0')}. ${level.title}` : level.title}
          </h2>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            title={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            className="p-2 rounded-lg border transition-colors shrink-0 cursor-pointer"
            style={{
              borderColor: theme.panelBorder,
              color: theme.textSecondary,
            }}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: theme.textSecondary }}>
          {level.subtitle}
        </p>
        <div className="flex items-center gap-2 text-xs font-mono-num pt-1" style={{ color: theme.textMuted }}>
          <span>{level.cols}×{level.rows} 그리드</span>
          <span aria-hidden="true">·</span>
          <span>권장 {level.parMoves}수</span>
          {level.fogEnabled && (
            <>
              <span aria-hidden="true">·</span>
              <span>시야 제한</span>
            </>
          )}
        </div>
      </div>

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs" style={{ color: theme.textMuted }}>이동</span>
          <span className="text-xl font-bold font-mono-num">{moves}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs" style={{ color: theme.textMuted }}>시간</span>
          <span className="text-xl font-bold font-mono-num">{formatTime(elapsedMs)}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs" style={{ color: theme.textMuted }}>코어</span>
          <span className="text-xl font-bold font-mono-num">
            {collectedCount}/{level.shards.length}
          </span>
        </div>
      </div>

      {/* Phase Status Indicator (Non-Hue-Only Explicit Label) */}
      {hasSwitches && (
        <div
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs font-medium"
          style={{
            borderColor: theme.panelBorder,
            backgroundColor: theme.pageBg,
          }}
        >
          <span style={{ color: theme.textSecondary }}>현재 게이트 위상</span>
          <span className="font-bold font-display flex items-center gap-2">
            <span
              className="inline-block w-2.5 h-2.5 rounded-sm"
              style={{
                backgroundColor: phase === 'A' ? theme.gateATop : theme.gateBTop,
              }}
            />
            {phase === 'A' ? 'A 닫힘 · B 열림' : 'B 닫힘 · A 열림'}
          </span>
        </div>
      )}

      {/* Utility Action Buttons */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border text-xs font-medium transition-opacity whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            borderColor: theme.panelBorder,
            color: theme.textPrimary,
          }}
        >
          <Undo2 size={14} />
          <span>되돌리기</span>
        </button>

        <button
          type="button"
          onClick={onHint}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          style={{
            borderColor: theme.panelBorder,
            color: theme.textPrimary,
          }}
        >
          <Lightbulb size={14} />
          <span>경로 힌트</span>
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          style={{
            borderColor: theme.panelBorder,
            color: theme.textPrimary,
          }}
        >
          <RotateCcw size={14} />
          <span>처음부터</span>
        </button>
      </div>

      {/* Endless Mode Controls */}
      {mode === 'endless' && (
        <div
          className="flex flex-col gap-3 pt-4 border-t"
          style={{ borderColor: theme.panelBorder }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium" style={{ color: theme.textSecondary }}>
              미로 크기
            </span>
            <button
              type="button"
              onClick={onToggleFogPreference}
              className="flex items-center gap-1.5 text-xs font-medium cursor-pointer"
              style={{ color: fogPreference ? theme.accentBg : theme.textMuted }}
            >
              {fogPreference ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{fogPreference ? '시야 제한 켜짐' : '시야 제한 꺼짐'}</span>
            </button>
          </div>

          <div
            className="grid grid-cols-3 gap-1 p-1 rounded-lg"
            style={{ backgroundColor: theme.pageBg }}
          >
            {(['easy', 'medium', 'hard'] as EndlessDifficulty[]).map((d) => {
              const active = difficulty === d;
              const label = d === 'easy' ? '11×11' : d === 'medium' ? '17×17' : '23×23';
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => onChangeDifficulty(d)}
                  className="py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: active ? theme.panelBg : 'transparent',
                    color: active ? theme.textPrimary : theme.textMuted,
                    boxShadow: active ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onGenerateNewEndless}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: theme.accentBg,
              color: theme.accentText,
            }}
          >
            <Shuffle size={14} />
            <span>새 미로 생성</span>
          </button>
        </div>
      )}

      {/* Block Material Palette Switcher */}
      <div
        className="flex flex-col gap-2.5 pt-4 border-t"
        style={{ borderColor: theme.panelBorder }}
      >
        <span className="text-xs font-medium" style={{ color: theme.textSecondary }}>
          블록 재질 테마
        </span>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(BLOCK_THEMES) as ThemeId[]).map((id) => {
            const t = BLOCK_THEMES[id];
            const selected = themeId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTheme(id)}
                className="flex flex-col items-start gap-1.5 p-2 rounded-lg border text-left transition-all cursor-pointer"
                style={{
                  borderColor: selected ? theme.accentBg : theme.panelBorder,
                  backgroundColor: selected ? theme.pageBg : 'transparent',
                }}
              >
                <div className="flex items-center gap-1">
                  <span
                    className="w-3.5 h-3.5 rounded-sm border"
                    style={{
                      backgroundColor: t.wallTop,
                      borderColor: t.wallFront,
                    }}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-sm"
                    style={{ backgroundColor: t.playerTop }}
                  />
                </div>
                <span className="text-[11px] font-medium truncate w-full">
                  {t.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tactile Directional Pad */}
      <div
        className="flex items-center justify-between gap-4 pt-4 border-t"
        style={{ borderColor: theme.panelBorder }}
      >
        <div className="flex flex-col gap-1 text-[11px] leading-relaxed" style={{ color: theme.textMuted }}>
          <span>방향키 / WASD 이동</span>
          <span>Z 되돌리기 · H 힌트 · R 초기화</span>
          <span>터치 스와이프 및 클릭 이동 지원</span>
        </div>

        <div className="grid grid-cols-3 gap-1 shrink-0" aria-label="방향 이동 패드">
          <div />
          <button
            type="button"
            onClick={() => onMoveDir(0, -1)}
            aria-label="위로 이동"
            className="w-10 h-10 flex items-center justify-center rounded-lg border cursor-pointer active:scale-95 transition-transform"
            style={{ borderColor: theme.panelBorder, backgroundColor: theme.pageBg }}
          >
            <ArrowUp size={16} />
          </button>
          <div />
          <button
            type="button"
            onClick={() => onMoveDir(-1, 0)}
            aria-label="왼쪽으로 이동"
            className="w-10 h-10 flex items-center justify-center rounded-lg border cursor-pointer active:scale-95 transition-transform"
            style={{ borderColor: theme.panelBorder, backgroundColor: theme.pageBg }}
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => onMoveDir(0, 1)}
            aria-label="아래로 이동"
            className="w-10 h-10 flex items-center justify-center rounded-lg border cursor-pointer active:scale-95 transition-transform"
            style={{ borderColor: theme.panelBorder, backgroundColor: theme.pageBg }}
          >
            <ArrowDown size={16} />
          </button>
          <button
            type="button"
            onClick={() => onMoveDir(1, 0)}
            aria-label="오른쪽으로 이동"
            className="w-10 h-10 flex items-center justify-center rounded-lg border cursor-pointer active:scale-95 transition-transform"
            style={{ borderColor: theme.panelBorder, backgroundColor: theme.pageBg }}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

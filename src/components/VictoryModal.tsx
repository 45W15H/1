import React from 'react';
import { ArrowRight, RotateCcw, Shuffle, Star } from 'lucide-react';
import { BlockTheme } from '../constants/themes';
import { GameMode, MazeLevel } from '../types/game';
import { formatTime } from './ControlPanel';

interface VictoryModalProps {
  level: MazeLevel;
  mode: GameMode;
  moves: number;
  elapsedMs: number;
  stars: number;
  hasNextStage: boolean;
  theme: BlockTheme;
  onNextStage: () => void;
  onGenerateNewEndless: () => void;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  level,
  mode,
  moves,
  elapsedMs,
  stars,
  hasNextStage,
  theme,
  onNextStage,
  onGenerateNewEndless,
  onPlayAgain,
  onBackToMenu,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
    >
      <div
        className="w-full max-w-md rounded-2xl border p-6 sm:p-7 shadow-2xl"
        style={{
          backgroundColor: theme.panelBg,
          borderColor: theme.panelBorder,
          color: theme.textPrimary,
        }}
      >
        <div className="flex flex-col items-center text-center gap-3">
          <div className="flex items-center gap-1.5 py-1" aria-label={`별 ${stars}개 획득`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                size={26}
                fill={stars >= n ? theme.shardColor : 'transparent'}
                stroke={stars >= n ? theme.shardColor : theme.textMuted}
              />
            ))}
          </div>

          <h2 id="victory-title" className="text-2xl font-extrabold font-display tracking-tight">
            {mode === 'campaign' ? '스테이지 클리어' : '미로 탈출 성공'}
          </h2>
          <p className="text-xs" style={{ color: theme.textSecondary }}>
            {level.stageNumber
              ? `${String(level.stageNumber).padStart(2, '0')}. ${level.title}`
              : `${level.cols}×${level.rows} 랜덤 건축 미로`}
          </p>
        </div>

        <div
          className="grid grid-cols-3 gap-3 my-6 py-4 px-3 rounded-xl border text-center"
          style={{
            borderColor: theme.panelBorder,
            backgroundColor: theme.pageBg,
          }}
        >
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px]" style={{ color: theme.textMuted }}>이동 횟수</span>
            <span className="text-lg font-bold font-mono-num">{moves}수</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px]" style={{ color: theme.textMuted }}>권장 기록</span>
            <span className="text-lg font-bold font-mono-num">{level.parMoves}수</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px]" style={{ color: theme.textMuted }}>소요 시간</span>
            <span className="text-lg font-bold font-mono-num">{formatTime(elapsedMs)}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {mode === 'campaign' && hasNextStage && (
            <button
              type="button"
              onClick={onNextStage}
              className="flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: theme.accentBg,
                color: theme.accentText,
              }}
            >
              <span>다음 스테이지</span>
              <ArrowRight size={16} />
            </button>
          )}

          {mode === 'endless' && (
            <button
              type="button"
              onClick={onGenerateNewEndless}
              className="flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: theme.accentBg,
                color: theme.accentText,
              }}
            >
              <Shuffle size={16} />
              <span>새 미로 도전</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onPlayAgain}
              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border text-xs font-medium whitespace-nowrap cursor-pointer"
              style={{
                borderColor: theme.panelBorder,
                color: theme.textPrimary,
              }}
            >
              <RotateCcw size={14} />
              <span>다시 하기</span>
            </button>
            <button
              type="button"
              onClick={onBackToMenu}
              className="flex items-center justify-center py-2.5 px-4 rounded-xl border text-xs font-medium whitespace-nowrap cursor-pointer"
              style={{
                borderColor: theme.panelBorder,
                color: theme.textSecondary,
              }}
            >
              스테이지 목록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

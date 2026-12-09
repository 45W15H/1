import React from 'react';
import { ArrowRight, Shuffle, Star } from 'lucide-react';
import { BlockTheme } from '../constants/themes';
import { MazeLevel, StageRecord } from '../types/game';

interface TitleOverlayProps {
  stages: MazeLevel[];
  clearedStages: Record<string, StageRecord>;
  endlessClearedCount: number;
  theme: BlockTheme;
  onStartCampaignStage: (index: number) => void;
  onStartEndless: () => void;
}

export const TitleOverlay: React.FC<TitleOverlayProps> = ({
  stages,
  clearedStages,
  endlessClearedCount,
  theme,
  onStartCampaignStage,
  onStartEndless,
}) => {
  const totalStars = Object.values(clearedStages).reduce((acc, r) => acc + r.stars, 0);
  const maxStars = stages.length * 3;
  const nextUnclearedIdx = Math.max(
    0,
    stages.findIndex((s) => !clearedStages[s.id])
  );
  const continueIdx = nextUnclearedIdx === -1 ? 0 : nextUnclearedIdx;

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Hero Column */}
        <div
          className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-8 rounded-2xl border"
          style={{
            backgroundColor: theme.panelBg,
            borderColor: theme.panelBorder,
            color: theme.textPrimary,
          }}
        >
          <div className="flex flex-col gap-5">
            {/* Architectural 2.5D Block Emblem */}
            <svg
              viewBox="0 0 280 140"
              className="w-full h-36 rounded-xl border"
              style={{
                backgroundColor: theme.boardFrameBg,
                borderColor: theme.boardFrameBorder,
              }}
              aria-hidden="true"
            >
              {/* Subtle floor grid */}
              <defs>
                <pattern id="hero-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke={theme.floorGridLine}
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="280" height="140" fill={theme.floorLight} />
              <rect width="280" height="140" fill="url(#hero-grid)" />

              {/* Left Wall Cluster */}
              <rect x="28" y="42" width="56" height="56" fill={theme.wallFront} />
              <rect x="28" y="28" width="56" height="56" fill={theme.wallTop} />
              <rect x="28" y="28" width="56" height="3" fill={theme.wallTopBevel} />

              {/* Center Gate A */}
              <rect x="112" y="70" width="28" height="28" rx="3" fill={theme.gateAFront} />
              <rect x="112" y="56" width="28" height="28" rx="3" fill={theme.gateATop} />
              <text x="126" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFF">
                A
              </text>

              {/* Player Cube */}
              <rect x="88" y="88" width="20" height="10" rx="3" fill={theme.playerFront} />
              <rect x="88" y="78" width="20" height="20" rx="4" fill={theme.playerTop} />
              <rect x="93" y="83" width="10" height="10" rx="2" fill={theme.playerCore} />

              {/* Right Wall & Goal */}
              <rect x="168" y="42" width="28" height="56" fill={theme.wallFront} />
              <rect x="168" y="28" width="28" height="56" fill={theme.wallTop} />
              <rect x="168" y="28" width="28" height="3" fill={theme.wallTopBevel} />

              {/* Shard */}
              <polygon
                points="154,38 162,47 154,56 146,47"
                fill={theme.shardColor}
                stroke="#FFF"
                strokeWidth="1.2"
              />

              {/* Goal */}
              <rect x="218" y="76" width="24" height="24" rx="4" fill={theme.goalActive} />
              <path
                d="M 225 88 L 229 92 L 236 84"
                fill="none"
                stroke="#FFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display text-balance">
                건축 블록 미로의 미학
              </h1>
              <p className="text-sm mt-3 leading-relaxed" style={{ color: theme.textSecondary }}>
                입체적인 블록 구조와 A/B 교차 게이트, 연결 포탈이 어우러진 공간 퍼즐입니다.
                최소 이동 수로 프리즘 코어를 모아 출구까지 도달하세요.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono-num" style={{ color: theme.textMuted }}>
              <span>획득 별 {totalStars}/{maxStars}</span>
              <span aria-hidden="true">·</span>
              <span>무한 미로 클리어 {endlessClearedCount}회</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-6">
            <button
              type="button"
              onClick={() => onStartCampaignStage(continueIdx)}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: theme.accentBg,
                color: theme.accentText,
              }}
            >
              <span>
                {clearedStages[stages[continueIdx].id]
                  ? '게임 시작'
                  : `${String(stages[continueIdx].stageNumber).padStart(2, '0')} 스테이지 시작`}
              </span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={onStartEndless}
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl border text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              style={{
                borderColor: theme.panelBorder,
                color: theme.textPrimary,
              }}
            >
              <Shuffle size={15} />
              <span>자유 무한 미로</span>
            </button>
          </div>
        </div>

        {/* Right Campaign Stage Matrix */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-baseline justify-between px-1">
            <h2 className="text-lg font-bold font-display" style={{ color: theme.textPrimary }}>
              스튜디오 스테이지
            </h2>
            <span className="text-xs font-mono-num" style={{ color: theme.textMuted }}>
              총 {stages.length}개 건축 맵
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stages.map((stage, idx) => {
              const rec = clearedStages[stage.id];
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onStartCampaignStage(idx)}
                  className="group flex flex-col justify-between p-4 rounded-xl border text-left transition-all cursor-pointer hover:translate-y-[-1px]"
                  style={{
                    backgroundColor: theme.panelBg,
                    borderColor: theme.panelBorder,
                    color: theme.textPrimary,
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-mono-num" style={{ color: theme.textMuted }}>
                        Stage {String(stage.stageNumber).padStart(2, '0')}
                      </div>
                      <div className="text-base font-bold font-display mt-0.5">
                        {stage.title}
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5 shrink-0 pt-0.5" aria-label={`별 ${rec?.stars ?? 0}개`}>
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          size={14}
                          fill={(rec?.stars ?? 0) >= n ? theme.shardColor : 'transparent'}
                          stroke={(rec?.stars ?? 0) >= n ? theme.shardColor : theme.textMuted}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs mt-2 line-clamp-1" style={{ color: theme.textSecondary }}>
                    {stage.subtitle}
                  </p>

                  <div
                    className="flex items-center gap-2 text-[11px] font-mono-num mt-3 pt-2.5 border-t"
                    style={{ borderColor: theme.panelBorder, color: theme.textMuted }}
                  >
                    <span>{stage.cols}×{stage.rows}</span>
                    <span aria-hidden="true">·</span>
                    <span>코어 {stage.shards.length}개</span>
                    <span aria-hidden="true">·</span>
                    <span>{rec ? `최고 ${rec.bestMoves}수` : `권장 ${stage.parMoves}수`}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

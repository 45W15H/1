import React from 'react';
import { X } from 'lucide-react';
import { BlockTheme } from '../constants/themes';

interface BlockGuideModalProps {
  theme: BlockTheme;
  onClose: () => void;
}

export const BlockGuideModal: React.FC<BlockGuideModalProps> = ({ theme, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="block-guide-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl border p-6 shadow-xl"
        style={{
          backgroundColor: theme.panelBg,
          borderColor: theme.panelBorder,
          color: theme.textPrimary,
        }}
      >
        <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: theme.panelBorder }}>
          <h2 id="block-guide-title" className="text-lg font-bold font-display">
            블록 기믹 안내
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 rounded-lg border cursor-pointer"
            style={{ borderColor: theme.panelBorder, color: theme.textSecondary }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5">
          {/* Wall Block */}
          <div className="flex items-start gap-3 p-3 rounded-xl border" style={{ borderColor: theme.panelBorder }}>
            <svg width="44" height="44" viewBox="0 0 44 44" className="shrink-0">
              <rect x="6" y="16" width="32" height="22" rx="2" fill={theme.wallFront} />
              <rect x="6" y="6" width="32" height="26" rx="3" fill={theme.wallTop} />
              <rect x="6" y="6" width="32" height="3" rx="1" fill={theme.wallTopBevel} />
            </svg>
            <div>
              <h3 className="text-sm font-semibold">건축 벽 블록</h3>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: theme.textSecondary }}>
                기본 통로를 구분하는 입체 석조 블록입니다.
              </p>
            </div>
          </div>

          {/* A/B Switch & Gate */}
          <div className="flex items-start gap-3 p-3 rounded-xl border" style={{ borderColor: theme.panelBorder }}>
            <svg width="44" height="44" viewBox="0 0 44 44" className="shrink-0">
              <rect x="6" y="16" width="32" height="22" rx="3" fill={theme.gateAFront} />
              <rect x="6" y="6" width="32" height="26" rx="3" fill={theme.gateATop} />
              <text x="22" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFF">
                A
              </text>
            </svg>
            <div>
              <h3 className="text-sm font-semibold">A/B 교차 게이트</h3>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: theme.textSecondary }}>
                바닥 스위치 패드를 밟을 때마다 A와 B 블록이 교대로 바닥 아래로 내려갑니다.
              </p>
            </div>
          </div>

          {/* Portal */}
          <div className="flex items-start gap-3 p-3 rounded-xl border" style={{ borderColor: theme.panelBorder }}>
            <svg width="44" height="44" viewBox="0 0 44 44" className="shrink-0">
              <circle cx="22" cy="22" r="15" fill="none" stroke={theme.portal1} strokeWidth="2" opacity="0.45" />
              <polygon points="22,11 33,22 22,33 11,22" fill={theme.portal1} />
              <text x="22" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFF">
                1
              </text>
            </svg>
            <div>
              <h3 className="text-sm font-semibold">연결 포탈 패드</h3>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: theme.textSecondary }}>
                같은 번호와 도형을 가진 쌍둥이 패드로 즉시 이동합니다.
              </p>
            </div>
          </div>

          {/* Shard & Goal */}
          <div className="flex items-start gap-3 p-3 rounded-xl border" style={{ borderColor: theme.panelBorder }}>
            <svg width="44" height="44" viewBox="0 0 44 44" className="shrink-0">
              <polygon points="22,8 33,20 22,32 11,20" fill={theme.shardColor} stroke="#FFF" strokeWidth="1.5" />
            </svg>
            <div>
              <h3 className="text-sm font-semibold">프리즘 코어 & 출구</h3>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: theme.textSecondary }}>
                스테이지 내 모든 프리즘 코어를 수집하면 녹색 출구 패드가 열립니다.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg text-xs font-semibold cursor-pointer"
            style={{ backgroundColor: theme.accentBg, color: theme.accentText }}
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};

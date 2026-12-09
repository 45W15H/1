import { ThemeId } from '../types/game';

export interface BlockTheme {
  id: ThemeId;
  name: string;
  subtitle: string;
  isDark: boolean;
  // Page & structural chrome
  pageBg: string;
  panelBg: string;
  panelBorder: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentBg: string;
  accentHoverBg: string;
  accentText: string;
  // Board & floor
  boardFrameBg: string;
  boardFrameBorder: string;
  floorLight: string;
  floorAlt: string;
  floorGridLine: string;
  shadowColor: string;
  // Wall blocks (2.5D architectural extrusion)
  wallTop: string;
  wallTopBevel: string;
  wallFront: string;
  wallFrontShade: string;
  wallStroke: string;
  // Interactive blocks
  playerTop: string;
  playerFront: string;
  playerCore: string;
  goalActive: string;
  goalActiveFront: string;
  goalLocked: string;
  gateATop: string;
  gateAFront: string;
  gateBTop: string;
  gateBFront: string;
  switchBg: string;
  portal1: string;
  portal2: string;
  shardColor: string;
  hintColor: string;
  fogColor: string;
}

export const BLOCK_THEMES: Record<ThemeId, BlockTheme> = {
  stone: {
    id: 'stone',
    name: '스톤 아틀리에',
    subtitle: '라이트 콘크리트 · 버밀리온',
    isDark: false,
    pageBg: '#F4F4F0',
    panelBg: '#FFFFFF',
    panelBorder: '#E2E2DA',
    textPrimary: '#181A1F',
    textSecondary: '#4B505B',
    textMuted: '#7A808C',
    accentBg: '#E04F33',
    accentHoverBg: '#C84026',
    accentText: '#FFFFFF',
    boardFrameBg: '#EAEAE3',
    boardFrameBorder: '#D4D4C9',
    floorLight: '#F9F9F6',
    floorAlt: '#F1F1EB',
    floorGridLine: '#E0E0D6',
    shadowColor: 'rgba(20, 23, 30, 0.16)',
    wallTop: '#323640',
    wallTopBevel: '#474C59',
    wallFront: '#1D2026',
    wallFrontShade: '#15171C',
    wallStroke: '#252830',
    playerTop: '#E85D3F',
    playerFront: '#B33B22',
    playerCore: '#FFF2EE',
    goalActive: '#10B981',
    goalActiveFront: '#047857',
    goalLocked: '#9CA3AF',
    gateATop: '#2563EB',
    gateAFront: '#1D4ED8',
    gateBTop: '#D97706',
    gateBFront: '#B45309',
    switchBg: '#E2E4DC',
    portal1: '#7C3AED',
    portal2: '#0891B2',
    shardColor: '#F59E0B',
    hintColor: '#2563EB',
    fogColor: '#1E2026',
  },
  walnut: {
    id: 'walnut',
    name: '월넛 & 브라스',
    subtitle: '다크 월넛 · 브러시드 골드',
    isDark: true,
    pageBg: '#141210',
    panelBg: '#1D1A17',
    panelBorder: '#302A24',
    textPrimary: '#F5F2EB',
    textSecondary: '#C4BCB0',
    textMuted: '#8B8378',
    accentBg: '#D99B26',
    accentHoverBg: '#C28618',
    accentText: '#141210',
    boardFrameBg: '#1A1714',
    boardFrameBorder: '#2D2722',
    floorLight: '#24201C',
    floorAlt: '#201C18',
    floorGridLine: '#2E2823',
    shadowColor: 'rgba(0, 0, 0, 0.45)',
    wallTop: '#4A3F37',
    wallTopBevel: '#5E5046',
    wallFront: '#2A231E',
    wallFrontShade: '#1F1915',
    wallStroke: '#382F29',
    playerTop: '#EAB308',
    playerFront: '#A16207',
    playerCore: '#FEF9C3',
    goalActive: '#34D399',
    goalActiveFront: '#059669',
    goalLocked: '#6B635B',
    gateATop: '#38BDF8',
    gateAFront: '#0284C7',
    gateBTop: '#FB7185',
    gateBFront: '#E11D48',
    switchBg: '#322C26',
    portal1: '#A78BFA',
    portal2: '#2DD4BF',
    shardColor: '#FBBF24',
    hintColor: '#FBBF24',
    fogColor: '#0C0A09',
  },
  ceramic: {
    id: 'ceramic',
    name: '세라믹 민트',
    subtitle: '노르딕 셀라돈 · 코발트',
    isDark: false,
    pageBg: '#F4F7F6',
    panelBg: '#FFFFFF',
    panelBorder: '#DCE5E2',
    textPrimary: '#132426',
    textSecondary: '#3E5558',
    textMuted: '#6E8587',
    accentBg: '#2563EB',
    accentHoverBg: '#1D4ED8',
    accentText: '#FFFFFF',
    boardFrameBg: '#E6EEEC',
    boardFrameBorder: '#CEDBD8',
    floorLight: '#FAFDFC',
    floorAlt: '#EFF5F3',
    floorGridLine: '#DAE5E2',
    shadowColor: 'rgba(18, 42, 46, 0.14)',
    wallTop: '#2E494E',
    wallTopBevel: '#3F6168',
    wallFront: '#1A2D31',
    wallFrontShade: '#122023',
    wallStroke: '#233A3E',
    playerTop: '#3B82F6',
    playerFront: '#1D4ED8',
    playerCore: '#EFF6FF',
    goalActive: '#10B981',
    goalActiveFront: '#047857',
    goalLocked: '#94A3B8',
    gateATop: '#F43F5E',
    gateAFront: '#BE123C',
    gateBTop: '#0D9488',
    gateBFront: '#0F766E',
    switchBg: '#DCE6E4',
    portal1: '#8B5CF6',
    portal2: '#F59E0B',
    shardColor: '#F59E0B',
    hintColor: '#2563EB',
    fogColor: '#132426',
  },
};

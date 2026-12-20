import type { ComponentType } from 'react';
import {
  Camera,
  Gamepad2,
  HeartHandshake,
  MessageSquareWarning,
  ShieldAlert,
  Siren,
  Sparkles,
  UserRoundSearch,
} from 'lucide-react';
import type { Scenario } from '../types/scenario';

export type CategoryId =
  | 'all'
  | 'lua-dao'
  | 'game'
  | 'bat-coc'
  | 'du-do'
  | 'anh-rieng-tu'
  | 'bat-nat'
  | 'giup-ban';

export interface CategoryMeta {
  id: Exclude<CategoryId, 'all'>;
  label: string;
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  iconColor: string;
}

export const ALL_FILTER_META = {
  id: 'all' as const,
  label: 'Tất cả',
  Icon: Sparkles,
};

export const SCENARIO_CATEGORIES: CategoryMeta[] = [
  {
    id: 'lua-dao',
    label: 'Lừa đảo',
    Icon: ShieldAlert,
    iconColor: 'text-emerald-300',
  },
  {
    id: 'game',
    label: 'Chơi game an toàn',
    Icon: Gamepad2,
    iconColor: 'text-sky-300',
  },
  {
    id: 'bat-coc',
    label: 'Bắt cóc online',
    Icon: Siren,
    iconColor: 'text-rose-300',
  },
  {
    id: 'du-do',
    label: 'Dụ dỗ',
    Icon: UserRoundSearch,
    iconColor: 'text-amber-300',
  },
  {
    id: 'anh-rieng-tu',
    label: 'Ảnh & riêng tư',
    Icon: Camera,
    iconColor: 'text-indigo-200',
  },
  {
    id: 'bat-nat',
    label: 'Bắt nạt & đe dọa',
    Icon: MessageSquareWarning,
    iconColor: 'text-orange-300',
  },
  {
    id: 'giup-ban',
    label: 'Giúp bạn',
    Icon: HeartHandshake,
    iconColor: 'text-pink-300',
  },
];

const SCENARIO_CATEGORY_MAP: Record<string, Exclude<CategoryId, 'all'>> = {
  'gia-danh-cong-an': 'lua-dao',
  'viec-nhe-luong-cao': 'lua-dao',
  'gia-danh-nguoi-than': 'lua-dao',
  'lua-dao-tinh-cam': 'lua-dao',
  'admin-bao-trung-thuong': 'lua-dao',
  'ban-do-cu-bill-gia': 'lua-dao',
  'gia-danh-nhan-vien-ngan-hang': 'lua-dao',
  'ma-qr-nhan-qua-mien-phi': 'lua-dao',
  'anh-game-thu-tang-skin': 'game',
  'ban-tai-khoan-game-gia-re': 'game',
  'ma-qr-nhan-skin-mien-phi': 'game',
  'bi-chui-boi-trong-tran-dau': 'game',
  'phan-mem-hack-game-mien-phi': 'game',
  'bat-coc-online': 'bat-coc',
  'bi-doa-tung-anh': 'anh-rieng-tu',
  'nguoi-la-ru-goi-video': 'anh-rieng-tu',
  'anh-ghep-bi-lan-truyen': 'anh-rieng-tu',
  'link-anh-cua-ban-bi-lo': 'anh-rieng-tu',
  'app-ai-chinh-anh-mien-phi': 'anh-rieng-tu',
  'nhom-chat-che-anh-ban': 'bat-nat',
  'thu-thach-nguy-hiem-tren-mang': 'bat-nat',
  'bi-che-bai-trong-nhom-lop': 'bat-nat',
  'ban-than-dang-gap-chuyen': 'giup-ban',
  'nguoi-la-lam-quen-tao-long-tin': 'du-do',
  'moi-tham-gia-nhom-kin': 'du-do',
  'tang-qua-doi-thong-tin-ca-nhan': 'du-do',
  'du-do-gap-mat-ngoai-doi': 'du-do',
};

export function getScenarioCategoryId(
  scenario: Scenario
): Exclude<CategoryId, 'all'> {
  return SCENARIO_CATEGORY_MAP[scenario.id] ?? 'lua-dao';
}

export function getScenariosByCategory(
  scenarios: Scenario[],
  categoryId: Exclude<CategoryId, 'all'>
): Scenario[] {
  return scenarios.filter((s) => getScenarioCategoryId(s) === categoryId);
}

export function countTotalChoices(scenario: Scenario): number {
  return scenario.nodes.reduce(
    (sum, node) => sum + (node.choices?.length ?? 0),
    0
  );
}

export function isBranchingScenario(scenario: Scenario): boolean {
  const decisionNodes = scenario.nodes.filter((n) => !n.ending).length;
  return decisionNodes >= 8;
}

const VIDEO_SCENARIO_IDS = new Set([
  'bat-coc-online',
  'nguoi-la-ru-goi-video',
  'lua-dao-tinh-cam',
]);

const CALL_SCENARIO_IDS = new Set([
  'gia-danh-cong-an',
  'gia-danh-nguoi-than',
  'gia-danh-nhan-vien-ngan-hang',
  'ban-do-cu-bill-gia',
  'du-do-gap-mat-ngoai-doi',
]);

export function getScenarioMediaFlag(scenario: Scenario): 'video' | 'call' | null {
  if (VIDEO_SCENARIO_IDS.has(scenario.id)) return 'video';
  if (CALL_SCENARIO_IDS.has(scenario.id)) return 'call';
  return null;
}

export function pickRandomScenario(
  scenarios: Scenario[],
  completedIds: Set<string>,
  excludeId?: string
): Scenario {
  const unplayed = scenarios.filter(
    (s) => !completedIds.has(s.id) && s.id !== excludeId
  );
  const pool =
    unplayed.length > 0
      ? unplayed
      : scenarios.filter((s) => s.id !== excludeId);
  const finalPool = pool.length > 0 ? pool : scenarios;
  const idx = Math.floor(Math.random() * finalPool.length);
  return finalPool[idx];
}

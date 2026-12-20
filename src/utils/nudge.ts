import { EXTENDED_NUDGES, EXTENDED_PAUSE_TIPS } from './extendedNudges';

export interface NudgeSequence {
  messages: [string, string];
  pauseTitle: string;
  pauseText: string;
}

export const NUDGE_TIMING_MS = {
  first: 5500,
  second: 9200,
  pauseTip: 10800,
} as const;

const SCENARIO_NUDGES: Record<string, [string, string][]> = {
  'gia-danh-cong-an': [
    ['Đang chờ bạn xác nhận...', 'Không trả lời ngay là tôi chuyển lệnh luôn đấy!'],
    ['Bạn còn cầm máy không?', 'Chỉ còn ít phút thôi, đừng để lỡ cơ hội tự minh oan!'],
    ['Sao im lặng lâu thế?', 'Kể cho ai nghe là tự rước rắc rối vào gia đình đấy.'],
  ],
  'viec-nhe-luong-cao': [
    ['Bạn còn ở đó không?', 'Nhanh tay kẻo hết suất tối nay nha!'],
    ['Đang chờ bạn chốt suất đó...', 'Mọi người trong nhóm nhận thưởng hết rồi kìa.'],
    ['Phản hồi sớm giúp mình nhé.', 'Quá giờ là hệ thống tự khóa đơn đó bạn.'],
  ],
  'gia-danh-nguoi-than': [
    ['Đang chờ bạn đó nha...', 'Gấp lắm rồi, trả lời mình đi chứ!'],
    ['Sao đọc rồi chưa nhắn lại vậy?', 'Bác sĩ đang giục đóng tiền tạm ứng ngay bây giờ luôn đó.'],
    ['Còn cầm máy không?', 'Mình đang cần gấp lắm, đừng để mình chờ nữa mà.'],
  ],
  'lua-dao-tinh-cam': [
    ['Sao im lặng thế?', 'Đang chờ câu trả lời của bạn nha...'],
    ['Còn online không?', 'Đừng im lặng làm mình buồn thế chứ.'],
    ['Suy nghĩ xong chưa?', 'Tối nay là hết hạn rồi, nhắn lại ngay đi.'],
  ],
  ...EXTENDED_NUDGES,
};

const SCENARIO_PAUSE_TIPS: Record<string, { title: string; text: string }> = {
  'gia-danh-cong-an': {
    title: 'Chậm lại để suy nghĩ',
    text: 'Kẻ xấu luôn tạo áp lực thời gian để bạn hoảng loạn. Bạn có toàn quyền không trả lời và hỏi ý kiến người thân ngay lúc này.',
  },
  'viec-nhe-luong-cao': {
    title: 'Chậm lại để suy nghĩ',
    text: 'Mọi công việc thật đều không yêu cầu bạn phải tự bỏ tiền nạp trước để được nhận hoa hồng.',
  },
  'gia-danh-nguoi-than': {
    title: 'Chậm lại để suy nghĩ',
    text: 'Trước khi chuyển tiền cho người thân hay bạn bè qua tin nhắn, hãy luôn gọi điện thoại bằng số di động thật để nghe giọng nói trực tiếp.',
  },
  'lua-dao-tinh-cam': {
    title: 'Chậm lại để suy nghĩ',
    text: 'Tình cảm và sự quan tâm chân thành không bao giờ đi kèm lời thúc giục chuyển tiền hay yêu cầu giấu kín gia đình.',
  },
  ...EXTENDED_PAUSE_TIPS,
};

const DEFAULT_NUDGES: [string, string] = [
  'Đang chờ bạn phản hồi...',
  'Gấp lắm rồi, trả lời ngay đi!',
];

export const PAUSE_TIP_TITLE = 'Chậm lại để suy nghĩ';
export const PAUSE_TIP_TEXT =
  'Kẻ xấu luôn tạo áp lực thời gian để bạn không kịp nghĩ. Bạn có toàn quyền không trả lời ngay và hỏi ý kiến người thân.';

export function getNudgeSequence(
  scenarioId: string,
  stepNumber: number
): NudgeSequence {
  const list = SCENARIO_NUDGES[scenarioId];
  const pair =
    list && list.length > 0
      ? list[(Math.max(1, stepNumber) - 1) % list.length]
      : DEFAULT_NUDGES;
  const pause = SCENARIO_PAUSE_TIPS[scenarioId];

  return {
    messages: pair,
    pauseTitle: pause?.title ?? PAUSE_TIP_TITLE,
    pauseText: pause?.text ?? PAUSE_TIP_TEXT,
  };
}

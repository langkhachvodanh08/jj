import type { Scenario, SkillKey } from '../../types/scenario';
import { authorityScenario } from './authority';
import { jobScenario } from './job';
import { relativeScenario } from './relative';
import { romanceScenario } from './romance';
import { onlineScamScenarios } from './onlineScams';
import { gamingSafetyScenarios } from './gamingSafety';
import { onlineKidnapScenarios } from './onlineKidnap';
import { photoPrivacyScenarios } from './photoPrivacy';
import { bullyingThreatScenarios } from './bullyingThreats';
import { helpingFriendScenarios } from './helpingFriends';
import { groomingScenarios } from './grooming';

export const SCENARIOS: Scenario[] = [
  authorityScenario,
  jobScenario,
  relativeScenario,
  romanceScenario,
  ...onlineScamScenarios,
  ...gamingSafetyScenarios,
  ...onlineKidnapScenarios,
  ...photoPrivacyScenarios,
  ...bullyingThreatScenarios,
  ...helpingFriendScenarios,
  ...groomingScenarios,
];

export const SCENARIO_BY_ID: Record<string, Scenario> = Object.fromEntries(
  SCENARIOS.map((s) => [s.id, s])
);

export const SKILL_META: Record<
  SkillKey,
  { label: string; description: string }
> = {
  recognition: {
    label: 'Nhận diện dấu hiệu',
    description: 'Phát hiện sớm các chiêu trò bất thường trong lời nhắn.',
  },
  composure: {
    label: 'Giữ bình tĩnh',
    description: 'Không bị cuốn theo áp lực thời gian, nỗi sợ hay cảm xúc đột ngột.',
  },
  verification: {
    label: 'Kiểm chứng độc lập',
    description: 'Chủ động xác minh lại qua kênh chính thức hoặc người thân đáng tin.',
  },
  protection: {
    label: 'Bảo vệ thông tin & tài sản',
    description: 'Giữ kín giấy tờ, mã OTP và từ chối chuyển tiền thiếu xác thực.',
  },
};

export const GOLDEN_PRINCIPLES = {
  slow: [
    {
      index: '01',
      title: 'Chậm lại trước cảm xúc mạnh',
      detail: 'Dừng 10 giây khi thấy tin nhắn gây hoảng sợ, vui mừng đột ngột hoặc thúc giục khẩn cấp.',
    },
    {
      index: '02',
      title: 'Chậm lại trước yêu cầu giữ bí mật',
      detail: 'Mọi lời nhắc "đừng nói cho gia đình hay ai biết" đều cần được đặt dấu hỏi ngay lập tức.',
    },
    {
      index: '03',
      title: 'Chậm lại trước thao tác tiền và mã xác thực',
      detail: 'Không bao giờ chuyển tiền, gửi ảnh giấy tờ hay đọc mã OTP khi đang trong trạng thái vội vàng.',
    },
  ],
  verify: [
    {
      index: '01',
      title: 'Kiểm chứng ngoài ứng dụng đang chat',
      detail: 'Gọi trực tiếp số điện thoại đã lưu hoặc liên hệ người thân chung để xác nhận đúng người.',
    },
    {
      index: '02',
      title: 'Kiểm chứng qua kênh chính thống',
      detail: 'Với cơ quan chức năng hoặc doanh nghiệp, chủ động đến trụ sở hoặc tra cứu trên website chính thức.',
    },
    {
      index: '03',
      title: 'Kiểm chứng thông tin người nhận',
      detail: 'Đối chiếu kỹ tên chủ tài khoản ngân hàng và từ chối mọi giao dịch không khớp danh tính.',
    },
  ],
};

export const PUBLIC_CHANNELS = [
  {
    title: 'Đường dây nóng Công an',
    value: '113',
    note: 'Liên hệ hoặc đến trực tiếp trụ sở Công an phường/xã nơi cư trú khi cần trình báo khẩn cấp.',
  },
  {
    title: 'Phản ánh tin nhắn & cuộc gọi rác, lừa đảo',
    value: '156',
    note: 'Tổng đài tiếp nhận phản ánh cuộc gọi và tin nhắn có dấu hiệu lừa đảo tại Việt Nam.',
  },
  {
    title: 'Tra cứu mức độ tin cậy website',
    value: 'tinnhiemmang.vn',
    note: 'Cổng thông tin tra cứu tín nhiệm mạng và cảnh báo tên miền độc hại công khai.',
  },
];

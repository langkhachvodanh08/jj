import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface TopicArtworkProps {
  scenarioId: string;
  title: string;
  className?: string;
}

const IMAGE_MAP: Record<string, string> = {
  'gia-danh-cong-an': '/src/assets/images/topic_authority_scam_1797762268945.jpg',
  'lua-dao-tinh-cam': '/src/assets/images/topic_romance_scam_1797762270852.jpg',
};

function JobScamVector() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Minh họa lời mời cộng tác viên việc nhẹ lương cao giả mạo"
    >
      <rect width="400" height="300" fill="#EDF3FA" />
      <circle cx="340" cy="48" r="78" fill="#DBEAFE" fillOpacity="0.65" />
      <circle cx="54" cy="260" r="64" fill="#D5E6FA" fillOpacity="0.55" />

      {/* Phone frame */}
      <g transform="translate(106 34)">
        <rect x="0" y="0" width="144" height="232" rx="22" fill="#0F2942" />
        <rect x="7" y="10" width="130" height="212" rx="16" fill="#FFFFFF" />
        <rect x="52" y="16" width="40" height="5" rx="2.5" fill="#DCE5F0" />

        {/* Chat header lines */}
        <circle cx="28" cy="40" r="9" fill="#0B5CAD" fillOpacity="0.18" />
        <rect x="44" y="34" width="56" height="5" rx="2.5" fill="#0F2942" fillOpacity="0.7" />
        <rect x="44" y="43" width="34" height="4" rx="2" fill="#94A3B8" />
        <line x1="16" y1="58" x2="128" y2="58" stroke="#E2E8F0" strokeWidth="1" />

        {/* Incoming deceptive task bubbles */}
        <rect x="16" y="70" width="88" height="26" rx="10" fill="#E8F1FB" />
        <rect x="25" y="79" width="58" height="4" rx="2" fill="#0B5CAD" />
        <rect x="25" y="86" width="38" height="4" rx="2" fill="#0B5CAD" fillOpacity="0.45" />

        <rect x="40" y="106" width="88" height="24" rx="10" fill="#0B5CAD" />
        <rect x="49" y="116" width="58" height="4" rx="2" fill="#FFFFFF" />

        <rect x="16" y="140" width="96" height="32" rx="10" fill="#E8F1FB" />
        <rect x="25" y="150" width="72" height="4" rx="2" fill="#0F2942" fillOpacity="0.6" />
        <rect x="25" y="159" width="52" height="4" rx="2" fill="#0B5CAD" />

        {/* Warning button */}
        <rect x="18" y="186" width="108" height="22" rx="7" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="42" y="195" width="60" height="4" rx="2" fill="#64748B" />
      </g>

      {/* Escalating task cards floating */}
      <g transform="translate(222 78)">
        <rect x="0" y="0" width="114" height="58" rx="12" fill="#FFFFFF" stroke="#DCE5F0" strokeWidth="1.5" />
        <circle cx="24" cy="29" r="12" fill="#0B5CAD" />
        <path d="M19 29L22.5 32.5L29.5 25.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="45" y="21" width="52" height="6" rx="3" fill="#0F2942" />
        <rect x="45" y="32" width="34" height="5" rx="2.5" fill="#0284C7" />
      </g>

      <g transform="translate(238 156)">
        <rect x="0" y="0" width="108" height="58" rx="12" fill="#0F2942" />
        <circle cx="24" cy="29" r="12" fill="#FFFFFF" fillOpacity="0.16" />
        <text x="24" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="sans-serif">!</text>
        <rect x="45" y="21" width="46" height="6" rx="3" fill="#FFFFFF" />
        <rect x="45" y="32" width="32" height="5" rx="2.5" fill="#7DD3FC" />
      </g>

      {/* Subtle pause/question card */}
      <g transform="translate(54 96)">
        <rect x="0" y="0" width="42" height="42" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="21" y="27" textAnchor="middle" fill="#0B5CAD" fontSize="20" fontWeight="700" fontFamily="sans-serif">?</text>
      </g>
    </svg>
  );
}

function RelativeTransferVector() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Minh họa kiểm chứng trước khi chuyển tiền gấp cho người thân bị giả mạo"
    >
      <rect width="400" height="300" fill="#EDF3FA" />
      <circle cx="72" cy="60" r="70" fill="#DBEAFE" fillOpacity="0.7" />
      <circle cx="348" cy="248" r="80" fill="#D5E6FA" fillOpacity="0.55" />

      {/* Outer protective shield outline */}
      <path
        d="M200 38L294 74V146C294 205 253 251 200 268C147 251 106 205 106 146V74L200 38Z"
        fill="#FFFFFF"
        fillOpacity="0.88"
        stroke="#0B5CAD"
        strokeWidth="2.5"
        strokeOpacity="0.28"
      />

      {/* Urgent message bubble 1 */}
      <g transform="translate(76 88)">
        <rect x="0" y="0" width="136" height="48" rx="14" fill="#0F2942" />
        <rect x="18" y="16" width="84" height="5" rx="2.5" fill="#FFFFFF" />
        <rect x="18" y="27" width="60" height="5" rx="2.5" fill="#93C5FD" />
        <path d="M18 48L10 58L28 48" fill="#0F2942" />
      </g>

      {/* Clock symbol signifying pause before acting */}
      <g transform="translate(260 80)">
        <circle cx="28" cy="28" r="28" fill="#DBEAFE" stroke="#0B5CAD" strokeWidth="2" />
        <path d="M28 14V28L38 33" stroke="#0F2942" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Verification call card */}
      <g transform="translate(154 152)">
        <rect x="0" y="0" width="166" height="72" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="32" cy="36" r="17" fill="#0B5CAD" />
        <path
          d="M27.2 29.8C27.5 29.1 28.4 28.9 29 29.3L31.4 30.8C31.9 31.1 32 31.8 31.7 32.3L30.6 34.1C31.5 35.8 32.9 37.2 34.6 38.1L36.4 37C36.9 36.7 37.6 36.8 37.9 37.3L39.4 39.7C39.8 40.3 39.6 41.2 38.9 41.5L37.1 42.3C35.8 42.9 34.2 42.7 32.9 42C29.4 40 26.7 37.3 24.7 33.8C24 32.5 23.8 30.9 24.4 29.6L27.2 29.8Z"
          fill="#FFFFFF"
        />
        <rect x="60" y="24" width="84" height="6" rx="3" fill="#0F2942" />
        <rect x="60" y="36" width="58" height="5" rx="2.5" fill="#64748B" />
        <rect x="60" y="47" width="38" height="4" rx="2" fill="#0284C7" />
      </g>

      {/* Check bubble */}
      <g transform="translate(88 184)">
        <circle cx="24" cy="24" r="24" fill="#047857" />
        <path d="M15 24.5L21 30.5L33 18.5" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
}

export function TopicArtwork({ scenarioId, title, className = '' }: TopicArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (scenarioId === 'viec-nhe-luong-cao') {
    return (
      <div className={`overflow-hidden bg-surface-subtle ${className}`}>
        <JobScamVector />
      </div>
    );
  }

  if (scenarioId === 'gia-danh-nguoi-than') {
    return (
      <div className={`overflow-hidden bg-surface-subtle ${className}`}>
        <RelativeTransferVector />
      </div>
    );
  }

  const imageSrc = IMAGE_MAP[scenarioId];
  if (!imageSrc || imgError) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-trust-soft to-surface-subtle text-trust ${className}`}
      >
        <ShieldCheck className="h-12 w-12 opacity-70" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-surface-subtle ${className}`}>
      <img
        src={imageSrc}
        alt={`Minh họa chủ đề ${title}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

import type { AppView } from '../types/scenario';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/15 bg-canvas-deep text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-2.5">
          <BrandLogo className="h-6 w-6 shrink-0" />
          <span className="font-display text-sm font-bold tracking-tight">
            CÙNG ĐỒNG HÀNH
          </span>
          <span className="text-white/40" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-white/70">
            Không thu thập dữ liệu cá nhân
          </span>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white/80">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-white cursor-pointer transition-colors"
          >
            Trang chủ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('topics')}
            className="hover:text-white cursor-pointer transition-colors"
          >
            Tình huống
          </button>
          <button
            type="button"
            onClick={() => onNavigate('handbook', 'tien-trinh')}
            className="hover:text-white cursor-pointer transition-colors"
          >
            Tiến trình
          </button>
          <button
            type="button"
            onClick={() => onNavigate('handbook', 'cam-nang')}
            className="hover:text-white cursor-pointer transition-colors"
          >
            Cẩm nang
          </button>
        </div>
      </div>
    </footer>
  );
}

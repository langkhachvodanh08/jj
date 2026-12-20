import { useState } from 'react';
import { Menu, MessageSquareText, X } from 'lucide-react';
import type { AppView } from '../types/scenario';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentView: AppView;
  activeSection?: string;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onStartExperience: () => void;
}

export function Navbar({
  currentView,
  activeSection,
  onNavigate,
  onStartExperience,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; view: AppView; sectionId?: string }[] = [
    { label: 'Trang chủ', view: 'home' },
    { label: 'Tình huống', view: 'topics' },
    { label: 'Tiến trình', view: 'handbook', sectionId: 'tien-trinh' },
    { label: 'Cẩm nang', view: 'handbook', sectionId: 'cam-nang' },
  ];

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-canvas-deep/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex shrink-0 items-center gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <BrandLogo className="h-7 w-7 shrink-0" />
          <span className="font-display text-base font-extrabold tracking-tight text-white whitespace-nowrap">
            CÙNG ĐỒNG HÀNH
          </span>
        </button>

        {/* Zone 2: Minimal nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const isActive =
              item.view === currentView &&
              (item.view !== 'handbook' ||
                item.sectionId === (activeSection ?? 'cam-nang'));
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.view, item.sectionId)}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-crimson transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: White pill primary CTA matching reference */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartExperience();
            }}
            className="hidden items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-navy whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-flex"
          >
            <MessageSquareText className="h-4 w-4 text-crimson" aria-hidden="true" />
            <span>Trải nghiệm</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Đóng thực đơn' : 'Mở thực đơn'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-canvas-deep px-4 py-4 md:hidden">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.view, item.sectionId)}
                className="flex h-11 w-full items-center rounded-lg px-3 text-left text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartExperience();
              }}
              className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-navy hover:bg-blue-50 cursor-pointer"
            >
              <MessageSquareText className="h-4 w-4 text-crimson" aria-hidden="true" />
              <span>Trải nghiệm ngay</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

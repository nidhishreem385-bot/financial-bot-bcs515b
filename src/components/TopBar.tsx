import React from 'react';
import { Contrast, Menu, Plus } from 'lucide-react';
import { I18N, MODULE_TITLES } from '../data/constants';
import { LanguageCode, ModuleId, ThemeMode } from '../types';

interface TopBarProps {
  activeMod: ModuleId;
  lang: LanguageCode;
  theme: ThemeMode;
  onOpenSidebar: () => void;
  onChangeLang: (lang: LanguageCode) => void;
  onToggleTheme: () => void;
  onQuickAddExpense: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeMod,
  lang,
  theme,
  onOpenSidebar,
  onChangeLang,
  onToggleTheme,
  onQuickAddExpense,
}) => {
  const dict = I18N[lang];

  return (
    <header className="sticky top-0 z-30 bg-black text-white border-b border-[#222] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="lg:hidden p-2 rounded border border-[#2A3330] hover:bg-[#141918]"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-mono-num text-[11px] sm:text-[12px] font-bold tracking-wider text-[#B2FCE3] truncate">
          {MODULE_TITLES[activeMod] || '01 / DASHBOARD'}
        </span>
        <span className="hidden sm:inline-flex tilted-pill-sm">BCS515B</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* EN | ಕನ್ನಡ Segmented Toggle */}
        <div className="flex items-center border border-[#333] rounded overflow-hidden bg-[#121615]">
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            className={`px-2.5 py-1.5 text-[11px] font-bold font-mono-num transition cursor-pointer ${
              lang === 'en' ? 'bg-[#B2FCE3] text-black' : 'text-white hover:bg-[#1F2624]'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('kn')}
            className={`px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
              lang === 'kn' ? 'bg-[#B2FCE3] text-black' : 'text-white hover:bg-[#1F2624]'
            }`}
          >
            ಕನ್ನಡ
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="px-2.5 py-1.5 rounded border border-[#333] bg-[#121615] hover:border-[#B2FCE3] text-white text-[11px] font-mono-num flex items-center gap-1.5 transition cursor-pointer"
          title="Toggle Theme"
        >
          <Contrast className="w-3.5 h-3.5 text-[#B2FCE3]" />
          <span className="hidden md:inline">
            {theme === 'editorial' ? 'Editorial' : 'Obsidian'}
          </span>
        </button>

        {/* Quick + Expense CTA */}
        <button
          type="button"
          onClick={onQuickAddExpense}
          className="sf-btn-primary px-3 py-1.5 text-[12px] flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{dict.ctaExpense}</span>
        </button>
      </div>
    </header>
  );
};

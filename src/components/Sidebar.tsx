import React from 'react';
import {
  Bot,
  BookOpen,
  Layers,
  LayoutDashboard,
  Receipt,
  SlidersHorizontal,
  TrendingUp,
  X,
} from 'lucide-react';
import { I18N } from '../data/constants';
import { LanguageCode, ModuleId } from '../types';

interface SidebarProps {
  activeMod: ModuleId;
  lang: LanguageCode;
  isOpen: boolean;
  onClose: () => void;
  onSelectModule: (mod: ModuleId) => void;
  onOpenArch: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeMod,
  lang,
  isOpen,
  onClose,
  onSelectModule,
  onOpenArch,
}) => {
  const dict = I18N[lang];

  const navItems: { id: ModuleId; num: string; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', num: '01', label: dict.navDashboard, icon: <LayoutDashboard className="w-4 h-4 shrink-0" /> },
    { id: 'chatbot', num: '02', label: dict.navChatbot, icon: <Bot className="w-4 h-4 shrink-0" /> },
    { id: 'budget', num: '03', label: dict.navBudget, icon: <SlidersHorizontal className="w-4 h-4 shrink-0" /> },
    { id: 'expenses', num: '04', label: dict.navExpenses, icon: <Receipt className="w-4 h-4 shrink-0" /> },
    { id: 'savings', num: '05', label: dict.navSavings, icon: <TrendingUp className="w-4 h-4 shrink-0" /> },
    { id: 'education', num: '06', label: dict.navEducation, icon: <BookOpen className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[264px] shrink-0 bg-black text-white border-r border-[#222] flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Brand Logo Header */}
          <div className="p-5 border-b border-[#1E2422] flex items-center justify-between gap-2">
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => onSelectModule('dashboard')}
            >
              <svg width="42" height="42" viewBox="0 0 64 64" fill="none" className="shrink-0" aria-label="FINANCIAL BOT Logo">
                <circle cx="32" cy="32" r="32" fill="#B2FCE3" />
                <path d="M16 32C16 23.1634 23.1634 16 32 16V32H16Z" fill="#000000" />
                <path d="M48 32C48 40.8366 40.8366 48 32 48V32H48Z" fill="#000000" />
              </svg>
              <div className="leading-none">
                <div className="font-display font-extrabold text-[14px] tracking-wider uppercase text-white">
                  FINANCIAL
                </div>
                <div className="font-display font-extrabold text-[14px] tracking-wider uppercase text-[#B2FCE3] mt-0.5">
                  BOT
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden text-white/70 hover:text-[#B2FCE3] p-1"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Numbered Navigation */}
          <nav className="flex-1 overflow-y-auto p-3.5 space-y-1.5">
            <div className="px-2 pb-1 font-mono-num text-[10px] uppercase tracking-widest text-[#9CA8A5]">
              {dict.navSectionModules}
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${activeMod === item.id ? 'active' : ''}`}
                onClick={() => onSelectModule(item.id)}
              >
                <span className="nav-num">{item.num}</span>
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            <div className="px-2 pt-4 pb-1 font-mono-num text-[10px] uppercase tracking-widest text-[#9CA8A5]">
              {dict.navSectionSystem}
            </div>

            <button
              type="button"
              className="nav-item"
              onClick={() => {
                onClose();
                onOpenArch();
              }}
            >
              <span className="nav-num">07</span>
              <Layers className="w-4 h-4 shrink-0" />
              <span>{dict.navArch}</span>
            </button>
          </nav>

          {/* Footer Student Badge */}
          <div className="p-4 border-t border-[#1E2422] bg-[#080A09]">
            <div className="text-[11px] font-mono-num uppercase text-[#B2FCE3] font-bold tracking-wider">
              BCS515B · AI
            </div>
            <div className="text-[12.5px] font-bold text-white mt-0.5">
              Nidhishree M | 4RA24CS077
            </div>
            <div className="text-[11px] text-[#9CA8A5] mt-0.5">18 December 2026</div>
          </div>
        </div>
      </aside>
    </>
  );
};

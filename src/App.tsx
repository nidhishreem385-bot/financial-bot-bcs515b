/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArchitectureModal } from './components/ArchitectureModal';
import { BudgetModule } from './components/BudgetModule';
import { ChatbotModule } from './components/ChatbotModule';
import { DashboardModule } from './components/DashboardModule';
import { EducationModule } from './components/EducationModule';
import { ExpensesModule } from './components/ExpensesModule';
import { SavingsModule } from './components/SavingsModule';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import {
  computeStats,
  createDefaultState,
  STORE_KEY,
} from './data/constants';
import {
  AppState,
  CategoryName,
  ChatMessage,
  ExpenseItem,
  LanguageCode,
  ModuleId,
  ToastItem,
} from './types';

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      return JSON.parse(raw) as AppState;
    }
  } catch {
    // ignore storage parse failure
  }
  return createDefaultState();
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [activeMod, setActiveMod] = useState<ModuleId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [archOpen, setArchOpen] = useState(false);
  const [focusDescSignal, setFocusDescSignal] = useState(0);
  const [pendingPrompt, setPendingPrompt] = useState<{ id: number; text: string } | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const stats = useMemo(() => computeStats(state), [state]);

  const addToast = useCallback((msg: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2900);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    document.documentElement.lang = state.lang;
  }, [state.lang]);

  const handleSelectModule = (mod: ModuleId) => {
    setActiveMod(mod);
    setSidebarOpen(false);
  };

  const handleToggleTheme = () => {
    setState((prev) => {
      const nextTheme = prev.theme === 'editorial' ? 'obsidian' : 'editorial';
      addToast(nextTheme === 'editorial' ? 'Editorial Contrast Mode' : 'Obsidian Black Mode');
      return { ...prev, theme: nextTheme };
    });
  };

  const handleChangeLang = (lang: LanguageCode) => {
    setState((prev) => ({ ...prev, lang }));
    addToast(lang === 'kn' ? 'ಭಾಷೆ: ಕನ್ನಡ' : 'Language: English');
  };

  const handleQuickAddExpense = () => {
    setActiveMod('expenses');
    setSidebarOpen(false);
    setFocusDescSignal((n) => n + 1);
  };

  const handleAppendMessages = useCallback((msgs: ChatMessage[]) => {
    setState((prev) => ({ ...prev, chat: [...prev.chat, ...msgs] }));
  }, []);

  const handleClearChat = () => {
    setState((prev) => ({
      ...prev,
      chat: [
        {
          role: 'bot',
          mode: 'SMART ENGINE',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text:
            prev.lang === 'kn'
              ? 'ಚಾಟ್ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ.'
              : 'Chat cleared! Ask me anything.',
        },
      ],
    }));
  };

  const handleSaveCoreBudget = (income: number, plannedBudget: number) => {
    setState((prev) => ({
      ...prev,
      income: Math.max(0, income),
      plannedBudget: Math.max(0, plannedBudget),
    }));
    addToast('Budget saved!');
  };

  const handleSaveCaps = (caps: Record<CategoryName, number>) => {
    setState((prev) => ({ ...prev, caps }));
    addToast('Category caps updated!');
  };

  const handleAiOptimize = () => {
    setState((prev) => {
      const b = prev.plannedBudget;
      return {
        ...prev,
        caps: {
          Food: Math.round(b * 0.2),
          Rent: Math.round(b * 0.32),
          Transport: Math.round(b * 0.1),
          Bills: Math.round(b * 0.12),
          Shopping: Math.round(b * 0.1),
          Education: Math.round(b * 0.08),
          Entertainment: Math.round(b * 0.04),
          Health: Math.round(b * 0.04),
        },
      };
    });
    addToast('AI optimized category caps!');
  };

  const handleSaveExpense = (item: ExpenseItem, isEdit: boolean) => {
    setState((prev) => {
      if (isEdit) {
        return {
          ...prev,
          expenses: prev.expenses.map((e) => (e.id === item.id ? item : e)),
        };
      }
      return {
        ...prev,
        expenses: [item, ...prev.expenses],
      };
    });
    addToast(isEdit ? 'Expense updated' : 'Expense added');
  };

  const handleDeleteExpense = (id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
    addToast('Expense deleted');
  };

  const handleAddGoal = (name: string, target: number, saved: number) => {
    setState((prev) => ({
      ...prev,
      goals: [...prev.goals, { id: 'g' + Date.now(), name, target, saved }],
    }));
    addToast('Goal added!');
  };

  const handleDepositGoal = (id: string, amount: number) => {
    setState((prev) => {
      const targetGoal = prev.goals.find((g) => g.id === id);
      if (targetGoal) {
        addToast(`+₹${amount} deposited to ${targetGoal.name}`);
      }
      return {
        ...prev,
        goals: prev.goals.map((g) =>
          g.id === id ? { ...g, saved: g.saved + amount } : g
        ),
      };
    });
  };

  const handleDeleteGoal = (id: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== id),
    }));
  };

  const handleAskAiLesson = (topic: string) => {
    setActiveMod('chatbot');
    setPendingPrompt({ id: Date.now(), text: topic });
  };

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar
        activeMod={activeMod}
        lang={state.lang}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelectModule={handleSelectModule}
        onOpenArch={() => setArchOpen(true)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activeMod={activeMod}
          lang={state.lang}
          theme={state.theme}
          onOpenSidebar={() => setSidebarOpen(true)}
          onChangeLang={handleChangeLang}
          onToggleTheme={handleToggleTheme}
          onQuickAddExpense={handleQuickAddExpense}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {activeMod === 'dashboard' && (
            <DashboardModule
              state={state}
              stats={stats}
              onSwitchModule={handleSelectModule}
              onDepositGoal={handleDepositGoal}
            />
          )}

          {activeMod === 'chatbot' && (
            <ChatbotModule
              state={state}
              stats={stats}
              pendingPrompt={pendingPrompt}
              onClearPendingPrompt={() => setPendingPrompt(null)}
              onAppendMessages={handleAppendMessages}
              onClearChat={handleClearChat}
              onSwitchModule={handleSelectModule}
              onToast={addToast}
            />
          )}

          {activeMod === 'budget' && (
            <BudgetModule
              state={state}
              stats={stats}
              onSaveCore={handleSaveCoreBudget}
              onSaveCaps={handleSaveCaps}
              onAiOptimize={handleAiOptimize}
            />
          )}

          {activeMod === 'expenses' && (
            <ExpensesModule
              state={state}
              focusDescSignal={focusDescSignal}
              onSaveExpense={handleSaveExpense}
              onDeleteExpense={handleDeleteExpense}
              onToast={addToast}
            />
          )}

          {activeMod === 'savings' && (
            <SavingsModule
              state={state}
              onAddGoal={handleAddGoal}
              onDepositGoal={handleDepositGoal}
              onDeleteGoal={handleDeleteGoal}
            />
          )}

          {activeMod === 'education' && (
            <EducationModule
              lang={state.lang}
              onAskAiLesson={handleAskAiLesson}
            />
          )}
        </main>
      </div>

      <ArchitectureModal
        isOpen={archOpen}
        onClose={() => setArchOpen(false)}
        onToast={addToast}
      />

      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className="sf-toast">
            <span className="w-2 h-2 rounded-full bg-[#B2FCE3]" />
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

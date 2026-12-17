import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { CATEGORIES, formatInr, getCatLabel, I18N } from '../data/constants';
import { AppState, CategoryName, ComputedStats } from '../types';

interface BudgetModuleProps {
  state: AppState;
  stats: ComputedStats;
  onSaveCore: (income: number, plannedBudget: number) => void;
  onSaveCaps: (caps: Record<CategoryName, number>) => void;
  onAiOptimize: () => void;
}

export const BudgetModule: React.FC<BudgetModuleProps> = ({
  state,
  stats,
  onSaveCore,
  onSaveCaps,
  onAiOptimize,
}) => {
  const dict = I18N[state.lang];
  const [incomeInput, setIncomeInput] = useState(state.income);
  const [budgetInput, setBudgetInput] = useState(state.plannedBudget);
  const [capsInput, setCapsInput] = useState<Record<CategoryName, number>>(state.caps);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);

  useEffect(() => {
    setIncomeInput(state.income);
    setBudgetInput(state.plannedBudget);
    setCapsInput(state.caps);
  }, [state.income, state.plannedBudget, state.caps]);

  const savingsPct = Math.max(0, 100 - needsPct - wantsPct);

  const handleNeedsChange = (val: number) => {
    let n = val;
    let w = wantsPct;
    if (n + w > 100) {
      w = 100 - n;
    }
    setNeedsPct(n);
    setWantsPct(w);
  };

  const handleWantsChange = (val: number) => {
    let w = val;
    let n = needsPct;
    if (n + w > 100) {
      n = 100 - w;
    }
    setNeedsPct(n);
    setWantsPct(w);
  };

  return (
    <section className="module-panel">
      <div className="micro-header">
        <span>{dict.mh03}</span>
        <span>FINANCIAL BOT · EN / ಕನ್ನಡ</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <div className="sf-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="font-display font-bold text-[15px] uppercase">
              {dict.budgetInputsTitle}
            </h3>
            <button
              type="button"
              onClick={onAiOptimize}
              className="sf-btn-primary px-3 py-1.5 text-[11.5px] flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{dict.btnAiOptimize}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-bold mb-1">
                {dict.lblMonthlyIncome}
              </label>
              <input
                type="number"
                min={0}
                value={incomeInput}
                onChange={(e) => setIncomeInput(Math.max(0, Number(e.target.value) || 0))}
                className="sf-input font-mono-num font-bold"
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold mb-1">
                {dict.lblPlannedCap}
              </label>
              <input
                type="number"
                min={0}
                value={budgetInput}
                onChange={(e) => setBudgetInput(Math.max(0, Number(e.target.value) || 0))}
                className="sf-input font-mono-num font-bold"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSaveCore(incomeInput, budgetInput)}
            className="sf-btn-black px-4 py-2 text-[13px]"
          >
            {dict.btnSaveBudget}
          </button>
        </div>

        {/* 50/30/20 Allocation Tuner */}
        <div className="sf-card p-5 space-y-4 sea-stripes">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-[15px] uppercase">
              {dict.tunerTitle}
            </h3>
            <button
              type="button"
              onClick={() => {
                setNeedsPct(50);
                setWantsPct(30);
              }}
              className="sf-btn-outline px-2.5 py-1 text-[11px]"
            >
              50/30/20
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[12px] font-bold mb-1">
                <span>{dict.lblNeeds}</span>
                <span className="font-mono-num">
                  {needsPct}% · {formatInr((state.income * needsPct) / 100)}
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={80}
                value={needsPct}
                onChange={(e) => handleNeedsChange(Number(e.target.value))}
                className="sf-range"
              />
            </div>
            <div>
              <div className="flex justify-between text-[12px] font-bold mb-1">
                <span>{dict.lblWants}</span>
                <span className="font-mono-num">
                  {wantsPct}% · {formatInr((state.income * wantsPct) / 100)}
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={60}
                value={wantsPct}
                onChange={(e) => handleWantsChange(Number(e.target.value))}
                className="sf-range"
              />
            </div>
            <div>
              <div className="flex justify-between text-[12px] font-bold mb-1">
                <span>{dict.lblSavings}</span>
                <span className="font-mono-num text-[#0B6E4F]">
                  {savingsPct}% · {formatInr((state.income * savingsPct) / 100)}
                </span>
              </div>
              <div className="h-3 w-full border border-black flex overflow-hidden">
                <div className="bg-black h-full" style={{ width: `${needsPct}%` }} />
                <div className="bg-[#7A8E88] h-full" style={{ width: `${wantsPct}%` }} />
                <div className="bg-[#B2FCE3] h-full" style={{ width: `${savingsPct}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sf-card p-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h3 className="font-display font-bold text-[15px] uppercase">
            {dict.catCapsTitle}
          </h3>
          <button
            type="button"
            onClick={() => onSaveCaps(capsInput)}
            className="sf-btn-primary px-3.5 py-1.5 text-[12px]"
          >
            {dict.btnSaveCaps}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((c) => {
            const cap = capsInput[c] || 0;
            const sp = stats.byCat[c] || 0;
            const pct = cap > 0 ? Math.min(100, Math.round((sp / cap) * 100)) : 0;
            const barCol = pct > 95 ? '#D92D4E' : pct > 75 ? '#000000' : '#B2FCE3';

            return (
              <div key={c} className="sf-card p-3.5 space-y-2.5">
                <div className="flex justify-between items-center gap-2">
                  <strong className="text-[13px]">{getCatLabel(c, state.lang)}</strong>
                  <input
                    type="number"
                    min={0}
                    value={cap}
                    onChange={(e) =>
                      setCapsInput((prev) => ({
                        ...prev,
                        [c]: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="sf-input w-24 text-right font-mono-num text-[12px] py-1 px-2"
                  />
                </div>
                <div className="h-2.5 w-full border border-black overflow-hidden bg-white">
                  <div className="h-full" style={{ width: `${pct}%`, background: barCol }} />
                </div>
                <div
                  className="flex justify-between text-[11px] font-mono-num"
                  style={{ color: 'var(--card-muted)' }}
                >
                  <span>{formatInr(sp)}</span>
                  <span>{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

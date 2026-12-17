import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import {
  ArrowUpRight,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
  Target,
  Wallet,
} from 'lucide-react';
import {
  CATEGORIES,
  CHART_COLORS,
  formatInr,
  getCatLabel,
  I18N,
} from '../data/constants';
import { AppState, ComputedStats, ModuleId } from '../types';

Chart.register(...registerables);

interface DashboardModuleProps {
  state: AppState;
  stats: ComputedStats;
  onSwitchModule: (mod: ModuleId) => void;
  onDepositGoal: (id: string, amount: number) => void;
}

export const DashboardModule: React.FC<DashboardModuleProps> = ({
  state,
  stats,
  onSwitchModule,
  onDepositGoal,
}) => {
  const dict = I18N[state.lang];
  const barCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const doughnutCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const barChartRef = useRef<Chart | null>(null);
  const doughnutChartRef = useRef<Chart | null>(null);

  const healthStatus =
    stats.score >= 75
      ? state.lang === 'kn'
        ? 'ಅತ್ಯುತ್ತಮ'
        : 'Strong'
      : stats.score >= 50
      ? state.lang === 'kn'
        ? 'ಸ್ಥಿರ'
        : 'Balanced'
      : state.lang === 'kn'
      ? 'ಗಮನ ಅಗತ್ಯ'
      : 'Needs Care';

  const recentTx = [...state.expenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const tick = styles.getPropertyValue('--chart-tick').trim() || '#000000';
    const grid = styles.getPropertyValue('--chart-grid').trim() || 'rgba(0,0,0,0.12)';

    if (barChartRef.current) {
      barChartRef.current.destroy();
    }
    if (barCanvasRef.current) {
      barChartRef.current = new Chart(barCanvasRef.current, {
        type: 'bar',
        data: {
          labels: CATEGORIES.map((c) => getCatLabel(c, state.lang)),
          datasets: [
            {
              label: state.lang === 'kn' ? 'ಬಜೆಟ್ ಮಿತಿ' : 'Budget Cap',
              data: CATEGORIES.map((c) => state.caps[c] || 0),
              backgroundColor: '#D0D9D7',
              borderColor: '#000000',
              borderWidth: 1,
            },
            {
              label: state.lang === 'kn' ? 'ನಿಜವಾದ ಖರ್ಚು' : 'Actual Spend',
              data: CATEGORIES.map((c) => stats.byCat[c] || 0),
              backgroundColor: state.theme === 'obsidian' ? '#B2FCE3' : '#000000',
              borderColor: '#000000',
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: tick, boxWidth: 12 } } },
          scales: {
            x: { ticks: { color: tick, font: { size: 10 } }, grid: { display: false } },
            y: {
              ticks: { color: tick, callback: (v) => '₹' + v },
              grid: { color: grid },
            },
          },
        },
      });
    }

    if (doughnutChartRef.current) {
      doughnutChartRef.current.destroy();
    }
    if (doughnutCanvasRef.current) {
      const activeCats = CATEGORIES.filter((c) => stats.byCat[c] > 0);
      doughnutChartRef.current = new Chart(doughnutCanvasRef.current, {
        type: 'doughnut',
        data: {
          labels: activeCats.map((c) => getCatLabel(c, state.lang)),
          datasets: [
            {
              data: activeCats.map((c) => stats.byCat[c]),
              backgroundColor: CHART_COLORS,
              borderColor: '#000000',
              borderWidth: 1.5,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '58%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: tick, boxWidth: 10, font: { size: 11 } },
            },
          },
        },
      });
    }

    return () => {
      if (barChartRef.current) barChartRef.current.destroy();
      if (doughnutChartRef.current) doughnutChartRef.current.destroy();
    };
  }, [state.expenses, state.caps, state.lang, state.theme, stats.byCat]);

  return (
    <section className="module-panel">
      <div className="micro-header">
        <span>{dict.mh01}</span>
        <span>FINANCIAL BOT · EN / ಕನ್ನಡ</span>
      </div>

      {/* Editorial Welcome Banner */}
      <div className="sf-card p-5 sm:p-6 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sea-stripes">
        <div className="max-w-2xl">
          <div className="font-display font-black text-2xl sm:text-3xl leading-tight">
            <span>{dict.heroTitle1}</span>{' '}
            <span className="tilted-pill mx-1 text-xl sm:text-2xl">{dict.heroSticker}</span>{' '}
            <span>{dict.heroTitle2}</span>
          </div>
          <p className="mt-3 text-[13.5px] font-medium" style={{ color: 'var(--card-muted)' }}>
            {state.lang === 'kn' ? (
              <>
                ನಿಮ್ಮ ಅತಿ ಹೆಚ್ಚು ಖರ್ಚು{' '}
                <strong>
                  {getCatLabel(stats.topCat[0], 'kn')} ({formatInr(stats.topCat[1])})
                </strong>
                . ನಿವ್ವಳ ಉಳಿತಾಯ ದರ <strong>{stats.savingsRate}%</strong>.
              </>
            ) : (
              <>
                Highest spend category:{' '}
                <strong>
                  {getCatLabel(stats.topCat[0], 'en')} ({formatInr(stats.topCat[1])})
                </strong>
                . You are currently maintaining a <strong>{stats.savingsRate}%</strong> net savings rate.
              </>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onSwitchModule('chatbot')}
            className="sf-btn-black px-4 py-2.5 text-[13px] flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#B2FCE3]" />
            <span>{dict.btnAskBot}</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchModule('budget')}
            className="sf-btn-outline px-4 py-2.5 text-[13px] flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{dict.btnAdjustBudget}</span>
          </button>
        </div>
      </div>

      {/* Top 4-Card Asymmetric Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-6">
        {/* (a) Deep Black Hero Financial Health Score Card */}
        <div className="sf-card-black sea-stripes-dark p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[11px] uppercase tracking-wider text-[#B2FCE3] font-bold">
              {dict.cardHealth}
            </span>
            <span className="font-mono-num text-[10px] px-2 py-0.5 rounded-full bg-[#B2FCE3] text-black font-bold">
              0–100
            </span>
          </div>
          <div className="flex items-center gap-4 my-3">
            <div className="relative w-20 h-20 shrink-0">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="32" fill="none" stroke="#2A3330" strokeWidth="8" />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  fill="none"
                  stroke="#B2FCE3"
                  strokeWidth="8"
                  strokeLinecap="butt"
                  strokeDasharray="201.06"
                  strokeDashoffset={201.06 - (201.06 * stats.score) / 100}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-display font-black text-xl text-[#B2FCE3]">
                {stats.score}
              </div>
            </div>
            <div>
              <div className="font-bold text-[15px] text-white">{healthStatus}</div>
              <div className="text-[11.5px] text-[#9CA8A5]">{dict.cardHealthSub}</div>
            </div>
          </div>
        </div>

        {/* (b) Sea Green Highlight Remaining Budget Card */}
        <div className="sf-card-green p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[11px] uppercase tracking-wider font-bold">
              {dict.cardRemaining}
            </span>
            <Wallet className="w-4 h-4" />
          </div>
          <div className="my-2">
            <div className="font-display font-black text-2xl sm:text-3xl font-mono-num">
              {formatInr(stats.remaining)}
            </div>
            <div className="text-[12px] font-semibold mt-1">
              {state.lang === 'kn'
                ? `${formatInr(state.plannedBudget)} ಮಿತಿಯಲ್ಲಿ`
                : `of ${formatInr(state.plannedBudget)} planned cap`}
            </div>
          </div>
          <div className="h-2 w-full bg-black/15 rounded-none border border-black overflow-hidden">
            <div
              className="h-full bg-black"
              style={{ width: `${Math.max(0, Math.min(100, 100 - stats.util))}%` }}
            />
          </div>
        </div>

        {/* (c) Pure White Monthly Budget Card */}
        <div className="sf-card sf-card-hover p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span
              className="font-mono-num text-[11px] uppercase tracking-wider font-bold"
              style={{ color: 'var(--card-muted)' }}
            >
              {dict.cardBudget}
            </span>
            <Target className="w-4 h-4" />
          </div>
          <div className="my-2">
            <div className="font-display font-extrabold text-2xl sm:text-3xl font-mono-num">
              {formatInr(state.plannedBudget)}
            </div>
            <div className="text-[12px] mt-1 font-medium" style={{ color: 'var(--card-muted)' }}>
              <span>{dict.incomeLbl}</span>:{' '}
              <strong className="font-mono-num">{formatInr(state.income)}</strong>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono-num font-bold text-[#0B6E4F]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {stats.util}% {state.lang === 'kn' ? 'ಬಳಸಲಾಗಿದೆ' : 'Utilized'}
            </span>
          </div>
        </div>

        {/* (d) Pure White Total Expenses + Net Savings Rate Card */}
        <div className="sf-card sf-card-hover p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span
              className="font-mono-num text-[11px] uppercase tracking-wider font-bold"
              style={{ color: 'var(--card-muted)' }}
            >
              {dict.cardExpenses}
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#D92D4E]" />
          </div>
          <div className="my-2">
            <div className="font-display font-extrabold text-2xl sm:text-3xl font-mono-num">
              {formatInr(stats.spent)}
            </div>
            <div className="text-[12px] mt-1 font-medium" style={{ color: 'var(--card-muted)' }}>
              <span>{dict.savingsRateLbl}</span>:{' '}
              <strong className="font-mono-num text-[#0B6E4F]">{stats.savingsRate}%</strong>
            </div>
          </div>
          <div className="text-[11px] font-mono-num font-bold" style={{ color: 'var(--card-muted)' }}>
            {state.expenses.length}{' '}
            {state.lang === 'kn' ? 'ವಹಿವಾಟುಗಳು' : 'Transactions Logged'}
          </div>
        </div>
      </div>

      {/* 2 Chart.js Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="sf-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-[14px] uppercase">
              {dict.chartBarTitle}
            </h3>
            <span className="font-mono-num text-[11px] px-2 py-0.5 border border-current rounded">
              {dict.currencyTag}
            </span>
          </div>
          <div className="h-[260px] w-full relative">
            <canvas ref={barCanvasRef} />
          </div>
        </div>
        <div className="sf-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-[14px] uppercase">
              {dict.chartDoughnutTitle}
            </h3>
            <span className="font-mono-num text-[11px] font-bold">
              {formatInr(stats.spent)}
            </span>
          </div>
          <div className="h-[260px] w-full relative">
            <canvas ref={doughnutCanvasRef} />
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Transactions + Savings Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="sf-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-[14px] uppercase">
              {dict.recentTxTitle}
            </h3>
            <button
              type="button"
              onClick={() => onSwitchModule('expenses')}
              className="sf-btn-outline px-3 py-1 text-[11.5px]"
            >
              {dict.viewAllBtn}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-current font-mono-num text-[11px] uppercase">
                  <th className="py-2 pr-3">{dict.colDesc}</th>
                  <th className="py-2 px-3">{dict.colCat}</th>
                  <th className="py-2 px-3">{dict.colDate}</th>
                  <th className="py-2 pl-3 text-right">{dict.colAmt}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--divider-line)] text-[13px]">
                {recentTx.map((e) => (
                  <tr key={e.id}>
                    <td className="py-2.5 pr-3 font-semibold">{e.desc}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 text-[11px] font-bold border border-current rounded-full">
                        {getCatLabel(e.category, state.lang)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono-num text-[12px]" style={{ color: 'var(--card-muted)' }}>
                      {e.date}
                    </td>
                    <td className="py-2.5 pl-3 text-right font-mono-num font-bold">
                      {formatInr(e.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="sf-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-[14px] uppercase">
                {dict.goalsTitle}
              </h3>
              <button
                type="button"
                onClick={() => onSwitchModule('savings')}
                className="sf-btn-outline px-3 py-1 text-[11.5px]"
              >
                {dict.manageBtn}
              </button>
            </div>
            <div className="space-y-4">
              {state.goals.map((g) => {
                const pct = Math.min(100, Math.round((g.saved / Math.max(1, g.target)) * 100));
                return (
                  <div key={g.id} className="space-y-1.5">
                    <div className="flex justify-between items-center text-[12.5px] font-bold">
                      <span>{g.name}</span>
                      <span className="font-mono-num">{pct}%</span>
                    </div>
                    <div className="h-2.5 w-full border border-current overflow-hidden">
                      <div className="h-full bg-[#B2FCE3]" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex justify-between items-center text-[11px] font-mono-num" style={{ color: 'var(--card-muted)' }}>
                      <span>
                        {formatInr(g.saved)} / {formatInr(g.target)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDepositGoal(g.id, 1000)}
                        className="font-bold text-[#0B6E4F] hover:underline cursor-pointer"
                      >
                        + ₹1,000
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Chart, registerables } from 'chart.js';
import { formatInr, I18N } from '../data/constants';
import { AppState } from '../types';

Chart.register(...registerables);

interface SavingsModuleProps {
  state: AppState;
  onAddGoal: (name: string, target: number, saved: number) => void;
  onDepositGoal: (id: string, amount: number) => void;
  onDeleteGoal: (id: string) => void;
}

export const SavingsModule: React.FC<SavingsModuleProps> = ({
  state,
  onAddGoal,
  onDepositGoal,
  onDeleteGoal,
}) => {
  const dict = I18N[state.lang];
  const [calcMode, setCalcMode] = useState<'sip' | 'lump'>('sip');
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalSaved, setGoalSaved] = useState('0');

  const chartCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  const projection = useMemo(() => {
    const labels: string[] = [];
    const inv: number[] = [];
    const fv: number[] = [];
    for (let y = 1; y <= years; y++) {
      labels.push(`Yr ${y}`);
      if (calcMode === 'sip') {
        const mr = rate / 12 / 100;
        const n = y * 12;
        inv.push(amount * n);
        fv.push(Math.round(amount * (((Math.pow(1 + mr, n) - 1) / mr) * (1 + mr))));
      } else {
        inv.push(amount);
        fv.push(Math.round(amount * Math.pow(1 + rate / 100, y)));
      }
    }
    const finalInv = inv[inv.length - 1] || 0;
    const finalFv = fv[fv.length - 1] || 0;
    return { labels, inv, fv, finalInv, finalFv };
  }, [calcMode, amount, rate, years]);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const tick = styles.getPropertyValue('--chart-tick').trim() || '#000000';
    const grid = styles.getPropertyValue('--chart-grid').trim() || 'rgba(0,0,0,0.12)';

    if (chartRef.current) {
      chartRef.current.destroy();
    }
    if (chartCanvasRef.current) {
      chartRef.current = new Chart(chartCanvasRef.current, {
        type: 'line',
        data: {
          labels: projection.labels,
          datasets: [
            {
              label: 'Maturity Value',
              data: projection.fv,
              borderColor: state.theme === 'obsidian' ? '#B2FCE3' : '#000000',
              backgroundColor: 'rgba(178,252,227,0.45)',
              fill: true,
              borderWidth: 2.5,
              tension: 0.25,
            },
            {
              label: 'Invested',
              data: projection.inv,
              borderColor: '#4F635D',
              borderDash: [4, 4],
              fill: false,
              borderWidth: 1.8,
              tension: 0.25,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: tick } } },
          scales: {
            x: { ticks: { color: tick }, grid: { display: false } },
            y: {
              ticks: { color: tick, callback: (v) => '₹' + Number(v).toLocaleString('en-IN') },
              grid: { color: grid },
            },
          },
        },
      });
    }

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [projection, state.theme]);

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalName.trim() || !goalTarget) return;
    onAddGoal(goalName.trim(), Number(goalTarget), Number(goalSaved) || 0);
    setGoalName('');
    setGoalTarget('');
    setGoalSaved('0');
  };

  return (
    <section className="module-panel">
      <div className="micro-header">
        <span>{dict.mh05}</span>
        <span>FINANCIAL BOT · EN / ಕನ್ನಡ</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="sf-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display font-bold text-[14px] uppercase">{dict.calcTitle}</h3>
            <div className="flex border-[1.5px] border-black rounded overflow-hidden">
              <button
                type="button"
                onClick={() => setCalcMode('sip')}
                className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                  calcMode === 'sip' ? 'bg-black text-[#B2FCE3]' : 'bg-white text-black'
                }`}
              >
                SIP
              </button>
              <button
                type="button"
                onClick={() => setCalcMode('lump')}
                className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                  calcMode === 'lump' ? 'bg-black text-[#B2FCE3]' : 'bg-white text-black'
                }`}
              >
                Lump Sum
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-bold mb-1">
              <span>{calcMode === 'sip' ? dict.lblMonthlyInv : dict.lblLumpInv}</span>
              <span className="font-mono-num">{formatInr(amount)}</span>
            </div>
            <input
              type="range"
              min={500}
              max={100000}
              step={500}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="sf-range"
            />
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-bold mb-1">
              <span>{dict.lblReturn}</span>
              <span className="font-mono-num">{rate}%</span>
            </div>
            <input
              type="range"
              min={4}
              max={20}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="sf-range"
            />
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-bold mb-1">
              <span>{dict.lblDuration}</span>
              <span className="font-mono-num">{years} yrs</span>
            </div>
            <input
              type="range"
              min={1}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="sf-range"
            />
          </div>

          <div className="border-t border-[var(--divider-line)] pt-3 space-y-2 text-[13px]">
            <div className="flex justify-between">
              <span style={{ color: 'var(--card-muted)' }}>{dict.lblInvested}</span>
              <strong className="font-mono-num">{formatInr(projection.finalInv)}</strong>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--card-muted)' }}>{dict.lblReturns}</span>
              <strong className="font-mono-num text-[#0B6E4F]">
                {formatInr(projection.finalFv - projection.finalInv)}
              </strong>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="font-bold">{dict.lblMaturity}</span>
              <span className="font-display font-black text-lg px-2 py-0.5 bg-[#B2FCE3] text-black border border-black font-mono-num">
                {formatInr(projection.finalFv)}
              </span>
            </div>
          </div>
        </div>

        <div className="sf-card p-5 lg:col-span-2">
          <h3 className="font-display font-bold text-[14px] uppercase mb-3">
            {dict.growthChartTitle}
          </h3>
          <div className="h-[290px] w-full relative">
            <canvas ref={chartCanvasRef} />
          </div>
        </div>
      </div>

      <div className="sf-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="font-display font-bold text-[15px] uppercase">
            {dict.goalsManagerTitle}
          </h3>
          <form onSubmit={handleGoalSubmit} className="flex flex-wrap gap-2">
            <input
              type="text"
              required
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              className="sf-input w-40"
              placeholder="Goal Title"
            />
            <input
              type="number"
              min={100}
              required
              value={goalTarget}
              onChange={(e) => setGoalTarget(e.target.value)}
              className="sf-input w-28 font-mono-num"
              placeholder="Target ₹"
            />
            <input
              type="number"
              min={0}
              value={goalSaved}
              onChange={(e) => setGoalSaved(e.target.value)}
              className="sf-input w-28 font-mono-num"
              placeholder="Saved ₹"
            />
            <button type="submit" className="sf-btn-primary px-3.5 py-2 text-[12px]">
              {dict.btnAddGoal}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {state.goals.map((g) => {
            const pct = Math.min(100, Math.round((g.saved / Math.max(1, g.target)) * 100));
            return (
              <div key={g.id} className="sf-card p-4 space-y-2.5">
                <div className="flex justify-between items-center">
                  <strong>{g.name}</strong>
                  <button
                    type="button"
                    onClick={() => onDeleteGoal(g.id)}
                    className="text-[#D92D4E] font-bold text-[12px] cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
                <div className="font-mono-num text-[12px]" style={{ color: 'var(--card-muted)' }}>
                  {formatInr(g.saved)} / {formatInr(g.target)} ({pct}%)
                </div>
                <div className="h-2.5 w-full border border-current overflow-hidden">
                  <div className="h-full bg-[#B2FCE3]" style={{ width: `${pct}%` }} />
                </div>
                <button
                  type="button"
                  onClick={() => onDepositGoal(g.id, 1000)}
                  className="sf-btn-outline w-full py-1.5 text-[12px]"
                >
                  + ₹1,000 Deposit
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React, { useMemo, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { CATEGORIES, formatInr, getCatLabel, I18N } from '../data/constants';
import { AppState, CategoryName, ExpenseItem, PaymentMode } from '../types';

interface ExpensesModuleProps {
  state: AppState;
  focusDescSignal: number;
  onSaveExpense: (item: ExpenseItem, isEdit: boolean) => void;
  onDeleteExpense: (id: string) => void;
  onToast: (msg: string) => void;
}

const PAYMENT_MODES: PaymentMode[] = ['UPI', 'Card', 'Cash', 'Net Banking'];

export const ExpensesModule: React.FC<ExpensesModuleProps> = ({
  state,
  focusDescSignal,
  onSaveExpense,
  onDeleteExpense,
  onToast,
}) => {
  const dict = I18N[state.lang];
  const today = new Date().toISOString().split('T')[0];
  const descRef = useRef<HTMLInputElement | null>(null);

  const [editId, setEditId] = useState('');
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryName>('Food');
  const [date, setDate] = useState(today);
  const [mode, setMode] = useState<PaymentMode>('UPI');

  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<string>('ALL');
  const [filterMode, setFilterMode] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'lowest'>('newest');

  React.useEffect(() => {
    if (focusDescSignal > 0 && descRef.current) {
      descRef.current.focus();
    }
  }, [focusDescSignal]);

  const resetForm = () => {
    setEditId('');
    setDesc('');
    setAmount('');
    setCategory('Food');
    setDate(today);
    setMode('UPI');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim() || !amount) return;
    const obj: ExpenseItem = {
      id: editId || 'e' + Date.now(),
      desc: desc.trim(),
      amount: Number(amount),
      category,
      date,
      mode,
    };
    onSaveExpense(obj, Boolean(editId));
    resetForm();
  };

  const startEdit = (item: ExpenseItem) => {
    setEditId(item.id);
    setDesc(item.desc);
    setAmount(String(item.amount));
    setCategory(item.category);
    setDate(item.date);
    setMode(item.mode);
    descRef.current?.focus();
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const list = state.expenses.filter(
      (e) =>
        e.desc.toLowerCase().includes(q) &&
        (filterCat === 'ALL' || e.category === filterCat) &&
        (filterMode === 'ALL' || e.mode === filterMode)
    );
    if (sortBy === 'newest') list.sort((a, b) => b.date.localeCompare(a.date));
    if (sortBy === 'highest') list.sort((a, b) => b.amount - a.amount);
    if (sortBy === 'lowest') list.sort((a, b) => a.amount - b.amount);
    return list;
  }, [state.expenses, search, filterCat, filterMode, sortBy]);

  const totalFiltered = filtered.reduce((s, e) => s + Number(e.amount), 0);
  const avgFiltered = filtered.length ? totalFiltered / filtered.length : 0;
  const maxFiltered = filtered.length ? Math.max(...filtered.map((e) => Number(e.amount))) : 0;

  const exportCsv = () => {
    const csv = [
      'Description,Category,Mode,Date,Amount',
      ...state.expenses.map(
        (e) => `"${e.desc.replace(/"/g, '""')}",${e.category},${e.mode},${e.date},${e.amount}`
      ),
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'financial_bot_expenses.csv';
    a.click();
    onToast('CSV exported!');
  };

  return (
    <section className="module-panel">
      <div className="micro-header">
        <span>{dict.mh04}</span>
        <span>FINANCIAL BOT · EN / ಕನ್ನಡ</span>
      </div>

      {/* Add / Edit Form */}
      <div className="sf-card p-5 mb-5">
        <h3 className="font-display font-bold text-[14px] uppercase mb-3">
          {dict.addExpTitle}
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
          <div className="lg:col-span-2">
            <label className="block text-[11.5px] font-bold mb-1">{dict.colDesc}</label>
            <input
              ref={descRef}
              type="text"
              required
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="sf-input"
              placeholder="e.g., Grocery Store"
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold mb-1">{dict.colAmt} (₹)</label>
            <input
              type="number"
              min={1}
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="sf-input font-mono-num"
              placeholder="500"
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold mb-1">{dict.colCat}</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryName)}
              className="sf-input"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {getCatLabel(c, state.lang)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11.5px] font-bold mb-1">{dict.colDate}</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="sf-input font-mono-num"
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold mb-1">{dict.colMode}</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as PaymentMode)}
              className="sf-input"
            >
              {PAYMENT_MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div className="lg:col-span-6 flex justify-end gap-2 pt-1">
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="sf-btn-outline px-4 py-2 text-[12.5px]"
              >
                {dict.btnCancel}
              </button>
            )}
            <button type="submit" className="sf-btn-primary px-5 py-2 text-[12.5px]">
              {editId ? dict.btnUpdateExp : dict.btnAddExp}
            </button>
          </div>
        </form>
      </div>

      {/* Filtered Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          ['Count', String(filtered.length)],
          ['Total', formatInr(totalFiltered)],
          ['Average', formatInr(avgFiltered)],
          ['Highest', formatInr(maxFiltered)],
        ].map(([k, v]) => (
          <div key={k} className="sf-card p-3.5">
            <div className="font-mono-num text-[10px] uppercase font-bold" style={{ color: 'var(--card-muted)' }}>
              {k}
            </div>
            <div className="font-display font-bold text-lg font-mono-num mt-0.5">{v}</div>
          </div>
        ))}
      </div>

      {/* Filter Bar + Table */}
      <div className="sf-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="sf-input max-w-[210px]"
              placeholder="Search description..."
            />
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="sf-input max-w-[160px]"
            >
              <option value="ALL">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {getCatLabel(c, state.lang)}
                </option>
              ))}
            </select>
            <select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              className="sf-input max-w-[140px]"
            >
              <option value="ALL">All Modes</option>
              {PAYMENT_MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'highest' | 'lowest')}
              className="sf-input max-w-[140px]"
            >
              <option value="newest">Newest</option>
              <option value="highest">Highest ₹</option>
              <option value="lowest">Lowest ₹</option>
            </select>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="sf-btn-black px-3.5 py-2 text-[12px] flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-[#B2FCE3]" />
            <span>{dict.btnExportCsv}</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-current font-mono-num text-[11px] uppercase">
                <th className="py-2 pr-3">{dict.colDesc}</th>
                <th className="py-2 px-3">{dict.colCat}</th>
                <th className="py-2 px-3">{dict.colMode}</th>
                <th className="py-2 px-3">{dict.colDate}</th>
                <th className="py-2 px-3 text-right">{dict.colAmt}</th>
                <th className="py-2 pl-3 text-right">{dict.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--divider-line)] text-[13px]">
              {filtered.map((e) => (
                <tr key={e.id}>
                  <td className="py-2.5 pr-3 font-semibold">{e.desc}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 text-[11px] font-bold border border-current rounded-full">
                      {getCatLabel(e.category, state.lang)}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono-num text-[12px]">{e.mode}</td>
                  <td className="py-2.5 px-3 font-mono-num text-[12px]" style={{ color: 'var(--card-muted)' }}>
                    {e.date}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono-num font-bold">
                    {formatInr(e.amount)}
                  </td>
                  <td className="py-2.5 pl-3 text-right whitespace-nowrap space-x-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(e)}
                      className="sf-btn-outline px-2 py-1 text-[11px]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteExpense(e.id)}
                      className="px-2 py-1 text-[11px] font-bold border border-[#D92D4E] text-[#D92D4E] rounded hover:bg-[#D92D4E] hover:text-white transition cursor-pointer"
                    >
                      Del
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

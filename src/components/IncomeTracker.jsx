import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, PlusCircle, Trash2, TrendingUp, Wallet } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import TiltCard from './TiltCard';
import { INCOME_CATEGORIES, formatCurrency, getMonthKey } from '../utils/storage';

const todayISO = () => new Date().toISOString().split('T')[0];

export default function IncomeTracker({ incomes, profile, onAddIncome, onDeleteIncome }) {
  const currency = profile?.currency || 'INR';
  const [form, setForm] = useState({
    source: '',
    category: 'Pocket Money',
    amount: '',
    date: todayISO(),
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [savedBanner, setSavedBanner] = useState(false);

  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const totalIncome = useMemo(
    () => incomes.reduce((sum, i) => sum + Number(i.amount || 0), 0),
    [incomes]
  );

  const monthlyIncome = useMemo(
    () =>
      incomes
        .filter((i) => getMonthKey(i.date) === currentMonthKey)
        .reduce((sum, i) => sum + Number(i.amount || 0), 0),
    [incomes, currentMonthKey]
  );

  const monthlyHistory = useMemo(() => {
    const groups = {};
    incomes.forEach((inc) => {
      const m = getMonthKey(inc.date);
      groups[m] = (groups[m] || 0) + Number(inc.amount || 0);
    });
    return Object.entries(groups)
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([month, amount]) => ({ month, amount }));
  }, [incomes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (!form.source.trim()) nextErr.source = 'Income source is required.';
    const amt = Number(form.amount);
    if (!form.amount || Number.isNaN(amt) || amt <= 0) {
      nextErr.amount = 'Enter a valid amount greater than ₹0.';
    }
    if (!form.date) nextErr.date = 'Date is required.';
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    onAddIncome({
      id: `inc-${Date.now()}`,
      source: form.source.trim(),
      category: form.category,
      amount: amt,
      date: form.date,
      description: form.description.trim(),
    });

    setForm({
      source: '',
      category: 'Pocket Money',
      amount: '',
      date: todayISO(),
      description: '',
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  const sortedIncomes = [...incomes].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <div className="pw-page-header">
        <div>
          <h1 className="text-3d-section" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
            INCOME TRACKER
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Track pocket money, scholarships, part-time jobs, and freelancing income.
          </p>
        </div>
      </div>

      <div className="pw-grid-2" style={{ marginBottom: '1.5rem' }}>
        <TiltCard style={{ padding: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>
                Total All-Time Income
              </div>
              <div className="font-display" style={{ fontSize: '2rem', fontWeight: 900, color: '#10b981', marginTop: '0.35rem' }}>
                <AnimatedCounter value={totalIncome} currency={currency} />
              </div>
            </div>
            <div style={{ width: 48, height: 48, borderRadius: 14, display: 'grid', placeItems: 'center', background: 'rgba(16,185,129,0.18)', border: '1px solid rgba(16,185,129,0.45)' }}>
              <Wallet size={24} color="#10b981" />
            </div>
          </div>
        </TiltCard>

        <TiltCard style={{ padding: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>
                Current Month Income
              </div>
              <div className="font-display text-neon-cyan" style={{ fontSize: '2rem', fontWeight: 900, marginTop: '0.35rem' }}>
                <AnimatedCounter value={monthlyIncome} currency={currency} />
              </div>
            </div>
            <div style={{ width: 48, height: 48, borderRadius: 14, display: 'grid', placeItems: 'center', background: 'rgba(0,240,255,0.16)', border: '1px solid rgba(0,240,255,0.45)' }}>
              <TrendingUp size={24} color="#00f0ff" />
            </div>
          </div>
        </TiltCard>
      </div>

      <div className="pw-grid-2" style={{ alignItems: 'start' }}>
        <TiltCard style={{ padding: '1.6rem' }}>
          <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>
            RECORD NEW INCOME
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} noValidate>
            <div className="pw-field-group">
              <label className="pw-label" htmlFor="inc-source">Income Source</label>
              <input
                id="inc-source"
                className="pw-input"
                type="text"
                placeholder="e.g., Merit Scholarship / Freelance Design"
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
              />
              {errors.source && <span className="pw-error-text">{errors.source}</span>}
            </div>

            <div className="pw-grid-2">
              <div className="pw-field-group">
                <label className="pw-label" htmlFor="inc-cat">Income Category</label>
                <select
                  id="inc-cat"
                  className="pw-select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {INCOME_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pw-field-group">
                <label className="pw-label" htmlFor="inc-amount">Amount (₹)</label>
                <input
                  id="inc-amount"
                  className="pw-input"
                  type="number"
                  min="1"
                  step="any"
                  placeholder="5000"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />
                {errors.amount && <span className="pw-error-text">{errors.amount}</span>}
              </div>
            </div>

            <div className="pw-field-group">
              <label className="pw-label" htmlFor="inc-date">Date</label>
              <input
                id="inc-date"
                className="pw-input"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
              {errors.date && <span className="pw-error-text">{errors.date}</span>}
            </div>

            <div className="pw-field-group">
              <label className="pw-label" htmlFor="inc-desc">Description</label>
              <textarea
                id="inc-desc"
                className="pw-textarea"
                rows={2}
                placeholder="Optional note..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-cyber-primary">
              <PlusCircle size={18} /> Add Income
            </button>

            {savedBanner && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel"
                style={{
                  padding: '0.75rem 1rem',
                  borderColor: 'rgba(16,185,129,0.5)',
                  background: 'rgba(16,185,129,0.14)',
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <CheckCircle2 size={18} /> Income recorded & balance updated!
              </motion.div>
            )}
          </form>
        </TiltCard>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <TiltCard style={{ padding: '1.4rem' }}>
            <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.9rem' }}>
              MONTHLY INCOME SUMMARY
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {monthlyHistory.map((m) => (
                <div
                  key={m.month}
                  className="glass-panel"
                  style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <span className="font-heading" style={{ fontWeight: 600 }}>{m.month}</span>
                  <span className="font-display" style={{ fontWeight: 800, color: '#10b981' }}>
                    +{formatCurrency(m.amount, currency)}
                  </span>
                </div>
              ))}
            </div>
          </TiltCard>

          <TiltCard style={{ padding: '1.4rem' }}>
            <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.9rem' }}>
              INCOME HISTORY ({sortedIncomes.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', maxHeight: 330, overflowY: 'auto' }}>
              {sortedIncomes.map((inc) => (
                <div
                  key={inc.id}
                  className="glass-panel"
                  style={{ padding: '0.85rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>{inc.source}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <span style={{ color: '#00f0ff' }}>{inc.category}</span> • {inc.date}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span className="font-display" style={{ fontWeight: 800, color: '#34d399' }}>
                      +{formatCurrency(inc.amount, currency)}
                    </span>
                    <button
                      type="button"
                      className="btn-icon-action danger"
                      onClick={() => onDeleteIncome(inc.id)}
                      aria-label={`Delete ${inc.source}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
  );
}

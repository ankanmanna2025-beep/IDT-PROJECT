import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Save, ShieldAlert, Target } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import TiltCard from './TiltCard';
import {
  EXPENSE_CATEGORIES,
  CATEGORY_COLORS,
  computeDashboardStats,
  formatCurrency,
} from '../utils/storage';

function getStatusInfo(pct) {
  if (pct >= 100) {
    return {
      level: 'red',
      label: 'Budget exceeded',
      barColor: 'linear-gradient(90deg, #ef4444, #f43f5e)',
    };
  }
  if (pct >= 75) {
    return {
      level: 'yellow',
      label: 'Budget is almost exhausted',
      barColor: 'linear-gradient(90deg, #f59e0b, #fbbf24)',
    };
  }
  return {
    level: 'green',
    label: 'Spending is under control',
    barColor: 'linear-gradient(90deg, #10b981, #00f0ff)',
  };
}

export default function BudgetPlanner({ expenses, incomes, budgets, savingsGoals, profile, onUpdateBudgets }) {
  const currency = profile?.currency || 'INR';
  const [monthlyLimitInput, setMonthlyLimitInput] = useState(String(budgets.monthlyLimit));
  const [catInputs, setCatInputs] = useState(() => {
    const map = {};
    EXPENSE_CATEGORIES.forEach((c) => {
      map[c] = String(budgets.categoryBudgets?.[c] ?? 1500);
    });
    return map;
  });
  const [savedMsg, setSavedMsg] = useState(false);

  const stats = useMemo(
    () => computeDashboardStats({ expenses, incomes, budgets, savingsGoals, profile }),
    [expenses, incomes, budgets, savingsGoals, profile]
  );

  const overallPct = Math.round((stats.monthlyExpenses / Math.max(1, budgets.monthlyLimit)) * 100);
  const overallStatus = getStatusInfo(overallPct);

  const exceededCategories = EXPENSE_CATEGORIES.filter((cat) => {
    const spent = stats.categoryTotals[cat] || 0;
    const limit = Number(budgets.categoryBudgets?.[cat] || 0);
    return limit > 0 && spent > limit;
  });

  const handleSaveBudgets = (e) => {
    e.preventDefault();
    const parsedMonthly = Math.max(500, Number(monthlyLimitInput) || 14000);
    const nextCatBudgets = {};
    EXPENSE_CATEGORIES.forEach((c) => {
      nextCatBudgets[c] = Math.max(100, Number(catInputs[c]) || 1000);
    });
    onUpdateBudgets({
      monthlyLimit: parsedMonthly,
      categoryBudgets: nextCatBudgets,
    });
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2400);
  };

  return (
    <div>
      <div className="pw-page-header">
        <div>
          <h1 className="text-3d-section" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
            SMART BUDGET PLANNER
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Configure monthly spending caps and category limits with real-time smart notifications.
          </p>
        </div>
      </div>

      {/* Warning notification when overall or category budget exceeded */}
      {(overallPct >= 100 || exceededCategories.length > 0) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{
            padding: '1rem 1.3rem',
            marginBottom: '1.35rem',
            borderColor: 'rgba(239, 68, 68, 0.65)',
            background: 'rgba(239, 68, 68, 0.14)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem',
          }}
        >
          <AlertTriangle size={24} color="#f87171" style={{ flexShrink: 0 }} />
          <div>
            <div className="font-display" style={{ fontWeight: 800, color: '#fca5a5', fontSize: '0.95rem' }}>
              BUDGET WARNING ALERT
            </div>
            <div style={{ fontSize: '0.88rem', color: '#fecaca' }}>
              {overallPct >= 100
                ? `Your total monthly expenses (${formatCurrency(stats.monthlyExpenses, currency)}) have exceeded your monthly limit (${formatCurrency(budgets.monthlyLimit, currency)}). `
                : ''}
              {exceededCategories.length > 0 &&
                `Exceeded categories: ${exceededCategories.join(', ')}.`}
            </div>
          </div>
        </motion.div>
      )}

      {/* Top Budget Overview */}
      <div className="pw-grid-3" style={{ marginBottom: '1.5rem' }}>
        <TiltCard style={{ padding: '1.35rem' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>
            Monthly Spending Limit
          </div>
          <div className="font-display text-neon-cyan" style={{ fontSize: '1.85rem', fontWeight: 900, marginTop: '0.35rem' }}>
            <AnimatedCounter value={budgets.monthlyLimit} currency={currency} />
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
            Spent so far: {formatCurrency(stats.monthlyExpenses, currency)}
          </div>
        </TiltCard>

        <TiltCard style={{ padding: '1.35rem' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>
            Remaining Budget Balance
          </div>
          <div
            className="font-display"
            style={{
              fontSize: '1.85rem',
              fontWeight: 900,
              marginTop: '0.35rem',
              color: stats.remainingBudget < 0 ? '#f87171' : '#10b981',
            }}
          >
            <AnimatedCounter value={stats.remainingBudget} currency={currency} />
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
            {stats.remainingBudget < 0 ? 'Over monthly budget' : 'Safe to allocate'}
          </div>
        </TiltCard>

        <TiltCard style={{ padding: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>
              Budget Utilization
            </span>
            <span className={`pw-status-pill ${overallStatus.level}`}>{overallStatus.label}</span>
          </div>
          <div className="font-display" style={{ fontSize: '1.85rem', fontWeight: 900, marginTop: '0.35rem' }}>
            <AnimatedCounter value={overallPct} isCurrency={false} suffix="%" />
          </div>
          <div className="pw-progress-track" style={{ marginTop: '0.6rem' }}>
            <div
              className="pw-progress-fill"
              style={{ width: `${Math.min(100, overallPct)}%`, background: overallStatus.barColor }}
            />
          </div>
        </TiltCard>
      </div>

      <div className="pw-grid-2" style={{ alignItems: 'start' }}>
        {/* Live Category Utilization */}
        <TiltCard style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.15rem' }}>
            <Target size={20} color="#00f0ff" />
            <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
              CATEGORY BUDGET HEALTH
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {EXPENSE_CATEGORIES.map((cat) => {
              const spent = stats.categoryTotals[cat] || 0;
              const limit = Number(budgets.categoryBudgets?.[cat] || 1000);
              const pct = Math.round((spent / Math.max(1, limit)) * 100);
              const status = getStatusInfo(pct);

              return (
                <div key={cat} className="glass-panel" style={{ padding: '0.95rem 1.05rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ width: 10, height: 10, borderRadius: '50%', background: CATEGORY_COLORS[cat] }} />
                      <strong style={{ fontSize: '0.95rem' }}>{cat}</strong>
                    </div>
                    <span className={`pw-status-pill ${status.level}`} style={{ fontSize: '0.68rem' }}>
                      {status.label}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                    <span>
                      Spent: <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(spent, currency)}</strong>
                    </span>
                    <span>
                      Limit: <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(limit, currency)}</strong> ({pct}%)
                    </span>
                  </div>

                  <div className="pw-progress-track">
                    <div
                      className="pw-progress-fill"
                      style={{ width: `${Math.min(100, pct)}%`, background: status.barColor }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </TiltCard>

        {/* Budget Configuration Form */}
        <TiltCard style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.15rem' }}>
            <ShieldAlert size={20} color="#a855f7" />
            <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
              CONFIGURE BUDGET LIMITS
            </h2>
          </div>

          <form onSubmit={handleSaveBudgets} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="pw-field-group">
              <label className="pw-label" htmlFor="budget-monthly">Monthly Spending Limit (₹)</label>
              <input
                id="budget-monthly"
                className="pw-input"
                type="number"
                min="500"
                value={monthlyLimitInput}
                onChange={(e) => setMonthlyLimitInput(e.target.value)}
              />
            </div>

            <div className="pw-grid-2">
              {EXPENSE_CATEGORIES.map((cat) => (
                <div key={cat} className="pw-field-group">
                  <label className="pw-label" htmlFor={`budget-${cat}`}>{cat} Limit (₹)</label>
                  <input
                    id={`budget-${cat}`}
                    className="pw-input"
                    type="number"
                    min="100"
                    value={catInputs[cat]}
                    onChange={(e) =>
                      setCatInputs((prev) => ({ ...prev, [cat]: e.target.value }))
                    }
                  />
                </div>
              ))}
            </div>

            <button type="submit" className="btn-cyber-primary" style={{ marginTop: '0.4rem' }}>
              <Save size={18} /> Save Smart Budgets
            </button>

            {savedMsg && (
              <div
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
                <CheckCircle2 size={18} /> Budget thresholds updated & persisted!
              </div>
            )}
          </form>
        </TiltCard>
      </div>
    </div>
  );
}

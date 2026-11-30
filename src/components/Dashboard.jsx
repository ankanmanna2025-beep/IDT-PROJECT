import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Area,
  AreaChart,
} from 'recharts';
import { motion } from 'framer-motion';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ShieldAlert,
  ArrowUpRight,
  Plus,
  CreditCard,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import TiltCard from './TiltCard';
import { computeDashboardStats, formatCurrency, CATEGORY_COLORS } from '../utils/storage';

export default function Dashboard({
  expenses,
  incomes,
  budgets,
  savingsGoals,
  profile,
  onNavigate,
}) {
  const [chartMode, setChartMode] = useState('daily'); // 'daily' | 'monthly'
  const currency = profile?.currency || 'INR';

  const stats = useMemo(
    () => computeDashboardStats({ expenses, incomes, budgets, savingsGoals, profile }),
    [expenses, incomes, budgets, savingsGoals, profile]
  );

  const recentTransactions = useMemo(() => {
    return [...expenses]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 6);
  }, [expenses]);

  const statCards = [
    {
      label: 'Total Balance',
      value: stats.totalBalance,
      icon: Wallet,
      color: '#00f0ff',
      sub: 'All-time net funds',
    },
    {
      label: 'Monthly Income',
      value: stats.monthlyIncome,
      icon: TrendingUp,
      color: '#10b981',
      sub: 'Current month inflow',
    },
    {
      label: 'Monthly Expenses',
      value: stats.monthlyExpenses,
      icon: TrendingDown,
      color: '#ec4899',
      sub: `${stats.budgetUtilizationPct}% of monthly limit`,
    },
    {
      label: 'Total Savings',
      value: stats.totalSavings,
      icon: PiggyBank,
      color: '#fbbf24',
      sub: `${savingsGoals.length} active goals`,
    },
    {
      label: 'Remaining Budget',
      value: stats.remainingBudget,
      icon: ShieldAlert,
      color: stats.remainingBudget < 0 ? '#ef4444' : '#a855f7',
      sub: `Limit: ${formatCurrency(stats.monthlyLimit, currency)}`,
    },
  ];

  // Circular SVG progress ring math
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (stats.savingsGoalPct / 100) * circumference;

  return (
    <div>
      <div className="pw-page-header">
        <div>
          <h1 className="text-3d-section" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
            COMMAND DASHBOARD
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Welcome back, <strong style={{ color: 'var(--neon-cyan)' }}>{profile?.name}</strong>! Live student financial telemetry.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn-cyber-primary" onClick={() => onNavigate('expenses')}>
            <Plus size={17} /> Add Expense
          </button>
          <button type="button" className="btn-cyber-secondary" onClick={() => onNavigate('income')}>
            <TrendingUp size={17} /> Add Income
          </button>
        </div>
      </div>

      {/* 5 Animated Stat Cards with 3D Hover */}
      <div className="pw-stats-grid">
        {statCards.map(({ label, value, icon: Icon, color, sub }, idx) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
          >
            <TiltCard style={{ padding: '1.25rem', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                  {label}
                </span>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 11,
                    display: 'grid',
                    placeItems: 'center',
                    background: `${color}20`,
                    border: `1px solid ${color}55`,
                  }}
                >
                  <Icon size={18} color={color} />
                </div>
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: '1.55rem',
                  fontWeight: 800,
                  color: value < 0 ? '#f87171' : 'var(--text-primary)',
                  textShadow: `0 0 18px ${color}35`,
                }}
              >
                <AnimatedCounter value={value} currency={currency} />
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                {sub}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Charts Row: A. Expense Overview Pie + B. Monthly Spending Analysis Line */}
      <div className="pw-dashboard-charts">
        <TiltCard style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                EXPENSE OVERVIEW
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Monthly breakdown by category
              </p>
            </div>
            <span className="pw-status-pill green">Live</span>
          </div>

          {stats.pieData.length === 0 ? (
            <div style={{ height: 260, display: 'grid', placeItems: 'center', color: 'var(--text-muted)' }}>
              No expenses recorded this month yet.
            </div>
          ) : (
            <>
              <div style={{ width: '100%', height: 240 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={stats.pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={88}
                      paddingAngle={4}
                      animationDuration={900}
                    >
                      {stats.pieData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} stroke="rgba(2,6,23,0.7)" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val) => formatCurrency(val, currency)}
                      contentStyle={{
                        background: 'rgba(10, 17, 42, 0.94)',
                        border: '1px solid rgba(0, 240, 255, 0.45)',
                        borderRadius: 12,
                        color: '#f8fafc',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center', marginTop: '0.5rem' }}>
                {stats.pieData.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.76rem',
                      padding: '0.25rem 0.6rem',
                      borderRadius: 999,
                      background: 'rgba(15, 23, 42, 0.45)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <span style={{ width: 9, height: 9, borderRadius: '50%', background: item.color }} />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </TiltCard>

        <TiltCard style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div>
              <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                MONTHLY SPENDING ANALYSIS
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Interactive {chartMode === 'daily' ? 'daily cash outflow' : '6-month income vs expenses'}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button
                type="button"
                className={`pw-nav-btn ${chartMode === 'daily' ? 'active' : ''}`}
                style={{ padding: '0.38rem 0.75rem', fontSize: '0.78rem' }}
                onClick={() => setChartMode('daily')}
              >
                Daily
              </button>
              <button
                type="button"
                className={`pw-nav-btn ${chartMode === 'monthly' ? 'active' : ''}`}
                style={{ padding: '0.38rem 0.75rem', fontSize: '0.78rem' }}
                onClick={() => setChartMode('monthly')}
              >
                Monthly
              </button>
            </div>
          </div>

          <div style={{ width: '100%', height: 270 }}>
            <ResponsiveContainer>
              {chartMode === 'daily' ? (
                <AreaChart data={stats.dailySeries}>
                  <defs>
                    <linearGradient id="pwAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.55} />
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    formatter={(val) => formatCurrency(val, currency)}
                    contentStyle={{
                      background: 'rgba(10, 17, 42, 0.94)',
                      border: '1px solid rgba(0, 240, 255, 0.45)',
                      borderRadius: 12,
                      color: '#f8fafc',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#00f0ff"
                    strokeWidth={3}
                    fill="url(#pwAreaGrad)"
                    name="Spent"
                  />
                </AreaChart>
              ) : (
                <LineChart data={stats.monthlySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    formatter={(val) => formatCurrency(val, currency)}
                    contentStyle={{
                      background: 'rgba(10, 17, 42, 0.94)',
                      border: '1px solid rgba(0, 240, 255, 0.45)',
                      borderRadius: 12,
                      color: '#f8fafc',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="income"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    name="Income"
                  />
                  <Line
                    type="monotone"
                    dataKey="expenses"
                    stroke="#ec4899"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    name="Expenses"
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </TiltCard>
      </div>

      {/* Bottom Row: C. Recent Transactions + D. Savings Progress */}
      <div className="pw-dashboard-bottom">
        <TiltCard style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                RECENT TRANSACTIONS
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Latest student expenses synced to LocalStorage
              </p>
            </div>
            <button
              type="button"
              className="btn-cyber-secondary"
              style={{ padding: '0.42rem 0.85rem', fontSize: '0.75rem' }}
              onClick={() => onNavigate('transactions')}
            >
              View All <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="pw-table-wrap">
            <table className="pw-table">
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Payment</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => (
                  <tr key={tx.id}>
                    <td style={{ fontWeight: 600 }}>{tx.title}</td>
                    <td>
                      <span
                        style={{
                          padding: '0.22rem 0.6rem',
                          borderRadius: 999,
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          background: `${CATEGORY_COLORS[tx.category] || '#3b82f6'}20`,
                          color: CATEGORY_COLORS[tx.category] || '#38bdf8',
                          border: `1px solid ${CATEGORY_COLORS[tx.category] || '#3b82f6'}45`,
                        }}
                      >
                        {tx.category}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>{tx.date}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        <CreditCard size={13} /> {tx.paymentMethod}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: '#f472b6' }}>
                      -{formatCurrency(tx.amount, currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TiltCard>

        <TiltCard style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
              SAVINGS PROGRESS
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Monthly savings goal achievement
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '1.25rem 0' }}>
            <div style={{ position: 'relative', width: 164, height: 164 }}>
              <svg width="164" height="164" style={{ transform: 'rotate(-90deg)' }}>
                <defs>
                  <linearGradient id="pwRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f0ff" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
                <circle
                  cx="82"
                  cy="82"
                  r={radius}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.16)"
                  strokeWidth="12"
                />
                <circle
                  cx="82"
                  cy="82"
                  r={radius}
                  fill="none"
                  stroke="url(#pwRingGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div className="font-display text-neon-cyan" style={{ fontSize: '1.75rem', fontWeight: 900 }}>
                  <AnimatedCounter value={stats.savingsGoalPct} isCurrency={false} suffix="%" />
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>OF MONTHLY GOAL</div>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '0.9rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Monthly Net Saved</div>
              <div className="font-display" style={{ fontWeight: 800, color: '#10b981' }}>
                {formatCurrency(stats.monthlyNetSavings, currency)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Target</div>
              <div className="font-display" style={{ fontWeight: 700 }}>
                {formatCurrency(stats.monthlySavingsTarget, currency)}
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}

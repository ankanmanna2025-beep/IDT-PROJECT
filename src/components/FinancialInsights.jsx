import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Flame,
  Percent,
  Sparkles,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import TiltCard from './TiltCard';
import { formatCurrency, generateFinancialInsights } from '../utils/storage';

export default function FinancialInsights({ expenses, incomes, budgets, savingsGoals, profile }) {
  const currency = profile?.currency || 'INR';

  const insights = useMemo(
    () => generateFinancialInsights({ expenses, incomes, budgets, savingsGoals, profile }),
    [expenses, incomes, budgets, savingsGoals, profile]
  );

  const metricCards = [
    {
      label: 'Highest Spending Category',
      value: insights.highestCategory,
      sub: `${formatCurrency(insights.highestCategoryAmount, currency)} this month`,
      icon: Flame,
      color: '#ec4899',
      isText: true,
    },
    {
      label: 'Average Daily Expenses',
      value: insights.avgDailyExpense,
      sub: 'Daily burn rate this month',
      icon: Activity,
      color: '#00f0ff',
      isText: false,
    },
    {
      label: 'Most Expensive Day',
      value: insights.mostExpensiveDay,
      sub:
        insights.mostExpensiveDayAmount > 0
          ? `${formatCurrency(insights.mostExpensiveDayAmount, currency)} spent`
          : 'No expenses logged yet',
      icon: CalendarClock,
      color: '#fbbf24',
      isText: true,
    },
    {
      label: 'Monthly Saving Percentage',
      value: insights.savingPct,
      sub: 'Of current month income retained',
      icon: Percent,
      color: '#10b981',
      isPercent: true,
    },
  ];

  const comparisonUp = insights.pctChangeFromLastMonth > 0;

  return (
    <div>
      <div className="pw-page-header">
        <div>
          <h1 className="text-3d-section" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
            SMART FINANCIAL INSIGHTS
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Real-time student expense diagnostics and rule-based recommendations from your stored ledger.
          </p>
        </div>
      </div>

      {/* 4 Key Metrics */}
      <div className="pw-grid-2" style={{ marginBottom: '1.5rem' }}>
        {metricCards.map(({ label, value, sub, icon: Icon, color, isText, isPercent }, idx) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.07 }}
          >
            <TiltCard style={{ padding: '1.35rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>
                    {label}
                  </div>
                  <div className="font-display" style={{ fontSize: '1.7rem', fontWeight: 900, marginTop: '0.4rem', color }}>
                    {isText ? (
                      value
                    ) : isPercent ? (
                      <AnimatedCounter value={value} isCurrency={false} suffix="%" />
                    ) : (
                      <AnimatedCounter value={value} currency={currency} />
                    )}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                    {sub}
                  </div>
                </div>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    display: 'grid',
                    placeItems: 'center',
                    background: `${color}20`,
                    border: `1px solid ${color}55`,
                  }}
                >
                  <Icon size={24} color={color} />
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Month-over-Month Comparison Banner */}
      <TiltCard style={{ padding: '1.35rem', marginBottom: '1.6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 14,
                display: 'grid',
                placeItems: 'center',
                background: comparisonUp ? 'rgba(239,68,68,0.18)' : 'rgba(16,185,129,0.18)',
                border: `1px solid ${comparisonUp ? '#ef4444' : '#10b981'}55`,
              }}
            >
              {comparisonUp ? <ArrowUpRight size={24} color="#f87171" /> : <ArrowDownRight size={24} color="#34d399" />}
            </div>
            <div>
              <div className="font-display" style={{ fontSize: '1rem', fontWeight: 800 }}>
                SPENDING COMPARISON WITH LAST MONTH
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {insights.pctChangeFromLastMonth === 0
                  ? 'Your spending matches last month’s total.'
                  : comparisonUp
                  ? `Your expenses are ${insights.pctChangeFromLastMonth}% higher (${formatCurrency(Math.abs(insights.diffFromLastMonth), currency)} more) than last month.`
                  : `Great discipline! You spent ${Math.abs(insights.pctChangeFromLastMonth)}% less (${formatCurrency(Math.abs(insights.diffFromLastMonth), currency)} saved) compared to last month.`}
              </div>
            </div>
          </div>

          <span className={`pw-status-pill ${comparisonUp ? 'yellow' : 'green'}`}>
            {comparisonUp ? `+${insights.pctChangeFromLastMonth}% vs Last Month` : `${insights.pctChangeFromLastMonth}% vs Last Month`}
          </span>
        </div>
      </TiltCard>

      {/* POCKETWISE AI INSIGHTS (Rule-based Smart Suggestions) */}
      <TiltCard style={{ padding: '1.6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                display: 'grid',
                placeItems: 'center',
                background: 'linear-gradient(135deg, rgba(0,240,255,0.22), rgba(168,85,247,0.3))',
                border: '1px solid rgba(0,240,255,0.5)',
              }}
            >
              <BrainCircuit size={22} color="#00f0ff" />
            </div>
            <div>
              <h2 className="font-display text-neon-cyan" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                POCKETWISE AI INSIGHTS
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Rule-based financial suggestions computed locally from your stored transaction data
              </p>
            </div>
          </div>

          <span className="pw-status-pill" style={{ border: '1px solid var(--border-glow)', color: 'var(--text-secondary)' }}>
            <Sparkles size={13} /> Local Rule Engine
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {insights.suggestions.map((item) => {
            const palette =
              item.severity === 'danger'
                ? { border: '#ef4444', bg: 'rgba(239,68,68,0.12)', icon: AlertCircle, color: '#f87171' }
                : item.severity === 'warning'
                ? { border: '#f59e0b', bg: 'rgba(245,158,11,0.12)', icon: AlertCircle, color: '#fbbf24' }
                : item.severity === 'success'
                ? { border: '#10b981', bg: 'rgba(16,185,129,0.12)', icon: CheckCircle2, color: '#34d399' }
                : { border: '#00f0ff', bg: 'rgba(0,240,255,0.1)', icon: Sparkles, color: '#00f0ff' };

            const Icon = palette.icon;
            return (
              <div
                key={item.id}
                className="glass-panel"
                style={{
                  padding: '1rem 1.15rem',
                  borderColor: `${palette.border}55`,
                  background: palette.bg,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                }}
              >
                <Icon size={20} color={palette.color} style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div className="font-heading" style={{ fontWeight: 700, fontSize: '0.96rem', color: palette.color }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                    {item.message}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </TiltCard>
    </div>
  );
}

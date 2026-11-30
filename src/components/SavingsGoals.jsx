import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Coins, Laptop, PiggyBank, Plane, PlusCircle, ShieldCheck, Smartphone, Sparkles, Trash2 } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import PiggyBank3D from './PiggyBank3D';
import TiltCard from './TiltCard';
import { formatCurrency } from '../utils/storage';

const GOAL_ICONS = {
  Laptop,
  Smartphone,
  Plane,
  ShieldCheck,
  Sparkles,
};

const PRESET_GOALS = [
  'Buy a Laptop',
  'Buy a Smartphone',
  'College Trip',
  'Emergency Fund',
  'Personal Savings',
];

export default function SavingsGoals({
  savingsGoals,
  profile,
  onAddGoal,
  onContributeGoal,
  onDeleteGoal,
}) {
  const currency = profile?.currency || 'INR';
  const [form, setForm] = useState({
    name: '',
    targetAmount: '',
    savedAmount: '',
    targetDate: '',
  });
  const [customContributions, setCustomContributions] = useState({});
  const [error, setError] = useState('');

  const totals = useMemo(() => {
    const totalTarget = savingsGoals.reduce((s, g) => s + Number(g.targetAmount || 0), 0);
    const totalSaved = savingsGoals.reduce((s, g) => s + Number(g.savedAmount || 0), 0);
    const ratio = totalTarget > 0 ? totalSaved / totalTarget : 0;
    return { totalTarget, totalSaved, pct: Math.min(100, Math.round(ratio * 100)), ratio };
  }, [savingsGoals]);

  const handleCreateGoal = (e) => {
    e.preventDefault();
    const targetAmt = Number(form.targetAmount);
    const savedAmt = Number(form.savedAmount || 0);
    if (!form.name.trim() || !targetAmt || targetAmt <= 0 || !form.targetDate) {
      setError('Please enter goal name, valid target amount, and target date.');
      return;
    }
    setError('');
    onAddGoal({
      id: `goal-${Date.now()}`,
      name: form.name.trim(),
      targetAmount: targetAmt,
      savedAmount: Math.max(0, savedAmt),
      targetDate: form.targetDate,
      icon: 'Sparkles',
    });
    setForm({ name: '', targetAmount: '', savedAmount: '', targetDate: '' });
  };

  const handleQuickAdd = (goalId, amount) => {
    const val = Number(amount);
    if (!val || val <= 0) return;
    onContributeGoal(goalId, val);
    setCustomContributions((prev) => ({ ...prev, [goalId]: '' }));
  };

  return (
    <div>
      <div className="pw-page-header">
        <div>
          <h1 className="text-3d-section" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
            3D SAVINGS GOALS
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Turn small student savings into laptops, smartphones, trips, and emergency security.
          </p>
        </div>
      </div>

      {/* Top 3D Piggy Bank Showcase + Overall Stats */}
      <div className="pw-grid-2" style={{ marginBottom: '1.65rem', alignItems: 'stretch' }}>
        <TiltCard style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="font-display text-neon-cyan" style={{ fontSize: '0.9rem', fontWeight: 700 }}>
                INTERACTIVE 3D CYBER PIGGY VAULT
              </span>
              <span className="pw-status-pill green">{totals.pct}% Funded</span>
            </div>
            <PiggyBank3D progressRatio={totals.ratio} height={240} />
          </div>

          <div className="glass-panel" style={{ padding: '0.95rem 1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Total Saved Across Goals</div>
              <div className="font-display" style={{ fontSize: '1.45rem', fontWeight: 900, color: '#fbbf24' }}>
                <AnimatedCounter value={totals.totalSaved} currency={currency} />
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Combined Goal Target</div>
              <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                {formatCurrency(totals.totalTarget, currency)}
              </div>
            </div>
          </div>
        </TiltCard>

        {/* Create New Savings Goal */}
        <TiltCard style={{ padding: '1.55rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <PiggyBank size={22} color="#fbbf24" />
            <h2 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
              CREATE SAVINGS GOAL
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
            {PRESET_GOALS.map((preset) => (
              <button
                key={preset}
                type="button"
                className="pw-nav-btn"
                style={{ fontSize: '0.75rem', padding: '0.32rem 0.68rem', border: '1px solid var(--border-subtle)' }}
                onClick={() => setForm((f) => ({ ...f, name: preset }))}
              >
                + {preset}
              </button>
            ))}
          </div>

          <form onSubmit={handleCreateGoal} style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            <div className="pw-field-group">
              <label className="pw-label" htmlFor="goal-name">Goal Name</label>
              <input
                id="goal-name"
                className="pw-input"
                type="text"
                placeholder="e.g., Buy a Laptop"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="pw-grid-2">
              <div className="pw-field-group">
                <label className="pw-label" htmlFor="goal-target">Target Amount (₹)</label>
                <input
                  id="goal-target"
                  className="pw-input"
                  type="number"
                  min="100"
                  placeholder="50000"
                  value={form.targetAmount}
                  onChange={(e) => setForm({ ...form, targetAmount: e.target.value })}
                />
              </div>

              <div className="pw-field-group">
                <label className="pw-label" htmlFor="goal-saved">Initial Saved (₹)</label>
                <input
                  id="goal-saved"
                  className="pw-input"
                  type="number"
                  min="0"
                  placeholder="5000"
                  value={form.savedAmount}
                  onChange={(e) => setForm({ ...form, savedAmount: e.target.value })}
                />
              </div>
            </div>

            <div className="pw-field-group">
              <label className="pw-label" htmlFor="goal-date">Target Date</label>
              <input
                id="goal-date"
                className="pw-input"
                type="date"
                value={form.targetDate}
                onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
              />
            </div>

            {error && <span className="pw-error-text">{error}</span>}

            <button type="submit" className="btn-cyber-primary">
              <PlusCircle size={18} /> Launch Savings Goal
            </button>
          </form>
        </TiltCard>
      </div>

      {/* Savings Goal Cards */}
      <div className="pw-grid-3">
        {savingsGoals.map((goal, idx) => {
          const pct = Math.min(100, Math.round((Number(goal.savedAmount) / Math.max(1, Number(goal.targetAmount))) * 100));
          const IconComponent = GOAL_ICONS[goal.icon] || Sparkles;
          const completed = pct >= 100;

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <TiltCard style={{ padding: '1.35rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 12,
                          display: 'grid',
                          placeItems: 'center',
                          background: completed ? 'rgba(16,185,129,0.2)' : 'rgba(251,191,36,0.18)',
                          border: `1px solid ${completed ? '#10b981' : '#fbbf24'}55`,
                        }}
                      >
                        <IconComponent size={20} color={completed ? '#34d399' : '#fbbf24'} />
                      </div>
                      <div>
                        <h3 className="font-display" style={{ fontSize: '1rem', fontWeight: 700 }}>
                          {goal.name}
                        </h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          <Calendar size={12} /> Target: {goal.targetDate}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn-icon-action danger"
                      onClick={() => onDeleteGoal(goal.id)}
                      aria-label={`Delete ${goal.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div style={{ marginTop: '1.1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
                      <span className="font-display" style={{ fontSize: '1.15rem', fontWeight: 800, color: '#00f0ff' }}>
                        {formatCurrency(goal.savedAmount, currency)}
                      </span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        of {formatCurrency(goal.targetAmount, currency)} ({pct}%)
                      </span>
                    </div>

                    <div className="pw-progress-track">
                      <div
                        className="pw-progress-fill"
                        style={{
                          width: `${pct}%`,
                          background: completed
                            ? 'linear-gradient(90deg, #10b981, #34d399)'
                            : 'linear-gradient(90deg, #fbbf24, #00f0ff, #a855f7)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Quick & Custom Add Savings Buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    {[500, 1000, 2000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className="btn-cyber-secondary"
                        style={{ flex: 1, padding: '0.42rem 0.35rem', fontSize: '0.74rem' }}
                        onClick={() => handleQuickAdd(goal.id, amt)}
                      >
                        +₹{amt}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <input
                      className="pw-input"
                      type="number"
                      min="1"
                      placeholder="Custom ₹"
                      style={{ padding: '0.48rem 0.7rem', fontSize: '0.84rem' }}
                      value={customContributions[goal.id] || ''}
                      onChange={(e) =>
                        setCustomContributions((prev) => ({ ...prev, [goal.id]: e.target.value }))
                      }
                    />
                    <button
                      type="button"
                      className="btn-cyber-primary"
                      style={{ padding: '0.48rem 0.9rem', fontSize: '0.76rem' }}
                      onClick={() => handleQuickAdd(goal.id, customContributions[goal.id])}
                    >
                      <Coins size={15} /> Add
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

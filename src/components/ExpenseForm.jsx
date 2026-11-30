import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Edit3, PlusCircle, Trash2, X } from 'lucide-react';
import TiltCard from './TiltCard';
import {
  EXPENSE_CATEGORIES,
  PAYMENT_METHODS,
  CATEGORY_COLORS,
  formatCurrency,
} from '../utils/storage';

const todayISO = () => new Date().toISOString().split('T')[0];

export default function ExpenseForm({
  expenses,
  profile,
  onAddExpense,
  onUpdateExpense,
  onDeleteExpense,
}) {
  const currency = profile?.currency || 'INR';

  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: todayISO(),
    paymentMethod: 'UPI',
    description: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Expense title is required.';
    const amt = Number(form.amount);
    if (!form.amount || Number.isNaN(amt) || amt <= 0) {
      next.amount = 'Enter a valid amount greater than ₹0.';
    }
    if (!form.date) next.date = 'Please select a valid date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const resetForm = () => {
    setForm({
      title: '',
      amount: '',
      category: 'Food',
      date: todayISO(),
      paymentMethod: 'UPI',
      description: '',
    });
    setEditingId(null);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      id: editingId || `exp-${Date.now()}`,
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
      paymentMethod: form.paymentMethod,
      description: form.description.trim(),
    };

    if (editingId) {
      onUpdateExpense(payload);
    } else {
      onAddExpense(payload);
    }

    resetForm();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2600);
  };

  const handleStartEdit = (exp) => {
    setEditingId(exp.id);
    setForm({
      title: exp.title,
      amount: String(exp.amount),
      category: exp.category,
      date: exp.date,
      paymentMethod: exp.paymentMethod,
      description: exp.description || '',
    });
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sortedExpenses = [...expenses].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <div className="pw-page-header">
        <div>
          <h1 className="text-3d-section" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
            {editingId ? 'EDIT EXPENSE' : 'ADD NEW EXPENSE'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Log student spending in Indian Rupees (₹) with instant dashboard & budget recalculation.
          </p>
        </div>
      </div>

      <div className="pw-grid-2" style={{ alignItems: 'start' }}>
        <TiltCard style={{ padding: '1.65rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }} noValidate>
            <div className="pw-field-group">
              <label className="pw-label" htmlFor="exp-title">Expense Title</label>
              <input
                id="exp-title"
                className="pw-input"
                type="text"
                placeholder="e.g., Campus Canteen Lunch"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              {errors.title && <span className="pw-error-text">{errors.title}</span>}
            </div>

            <div className="pw-grid-2">
              <div className="pw-field-group">
                <label className="pw-label" htmlFor="exp-amount">Amount (₹)</label>
                <input
                  id="exp-amount"
                  className="pw-input"
                  type="number"
                  min="1"
                  step="any"
                  placeholder="450"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />
                {errors.amount && <span className="pw-error-text">{errors.amount}</span>}
              </div>

              <div className="pw-field-group">
                <label className="pw-label" htmlFor="exp-category">Category</label>
                <select
                  id="exp-category"
                  className="pw-select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {EXPENSE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pw-grid-2">
              <div className="pw-field-group">
                <label className="pw-label" htmlFor="exp-date">Date</label>
                <input
                  id="exp-date"
                  className="pw-input"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                {errors.date && <span className="pw-error-text">{errors.date}</span>}
              </div>

              <div className="pw-field-group">
                <label className="pw-label" htmlFor="exp-method">Payment Method</label>
                <select
                  id="exp-method"
                  className="pw-select"
                  value={form.paymentMethod}
                  onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pw-field-group">
              <label className="pw-label" htmlFor="exp-desc">Description</label>
              <textarea
                id="exp-desc"
                className="pw-textarea"
                rows={3}
                placeholder="Optional note about this expense..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
              <button type="submit" className="btn-cyber-primary" style={{ flex: 1 }}>
                <PlusCircle size={18} />
                <span>{editingId ? 'Update Expense' : 'Add Expense'}</span>
              </button>
              {editingId && (
                <button type="button" className="btn-cyber-secondary" onClick={resetForm}>
                  <X size={17} /> Cancel
                </button>
              )}
            </div>
          </form>

          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                className="glass-panel"
                style={{
                  marginTop: '1.1rem',
                  padding: '0.85rem 1rem',
                  borderColor: 'rgba(16, 185, 129, 0.55)',
                  background: 'rgba(16, 185, 129, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  color: '#34d399',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={20} />
                <span>Expense saved! Dashboard statistics and budgets updated automatically.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </TiltCard>

        <TiltCard style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                MANAGE EXPENSES ({sortedExpenses.length})
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Click edit or delete on any transaction
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: 500, overflowY: 'auto', paddingRight: '0.25rem' }}>
            {sortedExpenses.map((exp) => (
              <motion.div
                key={exp.id}
                layout
                className="glass-panel"
                style={{
                  padding: '0.9rem 1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {exp.title}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginTop: '0.25rem', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                    <span style={{ color: CATEGORY_COLORS[exp.category] || '#00f0ff', fontWeight: 600 }}>
                      {exp.category}
                    </span>
                    <span>• {exp.date}</span>
                    <span>• {exp.paymentMethod}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
                  <span className="font-display" style={{ fontWeight: 800, color: '#f472b6' }}>
                    {formatCurrency(exp.amount, currency)}
                  </span>
                  <button
                    type="button"
                    className="btn-icon-action"
                    onClick={() => handleStartEdit(exp)}
                    aria-label={`Edit ${exp.title}`}
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn-icon-action danger"
                    onClick={() => onDeleteExpense(exp.id)}
                    aria-label={`Delete ${exp.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </TiltCard>
      </div>
    </div>
  );
}

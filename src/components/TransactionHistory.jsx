import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Download,
  Edit3,
  Filter,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import TiltCard from './TiltCard';
import {
  EXPENSE_CATEGORIES,
  PAYMENT_METHODS,
  CATEGORY_COLORS,
  formatCurrency,
} from '../utils/storage';
import { exportTransactionsToCSV } from '../app';

export default function TransactionHistory({
  expenses,
  profile,
  onUpdateExpense,
  onDeleteExpense,
}) {
  const currency = profile?.currency || 'INR';
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [amountSort, setAmountSort] = useState('date-desc'); // 'date-desc' | 'amount-desc' | 'amount-asc'
  const [editingTx, setEditingTx] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = expenses.filter((tx) => {
      const matchesSearch =
        !q ||
        tx.title.toLowerCase().includes(q) ||
        (tx.description || '').toLowerCase().includes(q) ||
        tx.paymentMethod.toLowerCase().includes(q);
      const matchesCat = categoryFilter === 'All' || tx.category === categoryFilter;
      const matchesDate = !dateFilter || tx.date === dateFilter;
      return matchesSearch && matchesCat && matchesDate;
    });

    return [...list].sort((a, b) => {
      if (amountSort === 'amount-desc') return Number(b.amount) - Number(a.amount);
      if (amountSort === 'amount-asc') return Number(a.amount) - Number(b.amount);
      return b.date.localeCompare(a.date);
    });
  }, [expenses, search, categoryFilter, dateFilter, amountSort]);

  const totalFiltered = useMemo(
    () => filtered.reduce((sum, tx) => sum + Number(tx.amount || 0), 0),
    [filtered]
  );

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingTx || !editingTx.title.trim() || Number(editingTx.amount) <= 0) return;
    onUpdateExpense({
      ...editingTx,
      title: editingTx.title.trim(),
      amount: Number(editingTx.amount),
    });
    setEditingTx(null);
  };

  return (
    <div>
      <div className="pw-page-header">
        <div>
          <h1 className="text-3d-section" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
            TRANSACTION HISTORY
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Search, filter, edit, delete, and export your complete student expense ledger.
          </p>
        </div>

        <button
          type="button"
          className="btn-cyber-primary"
          onClick={() => exportTransactionsToCSV(filtered)}
          disabled={filtered.length === 0}
        >
          <Download size={17} /> Export CSV ({filtered.length})
        </button>
      </div>

      {/* Filters Toolbar */}
      <TiltCard style={{ padding: '1.2rem', marginBottom: '1.35rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '0.9rem',
            alignItems: 'end',
          }}
        >
          <div className="pw-field-group">
            <label className="pw-label" htmlFor="tx-search">
              <Search size={12} style={{ marginRight: 4 }} /> Search
            </label>
            <input
              id="tx-search"
              className="pw-input"
              type="text"
              placeholder="Title, note, UPI..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="pw-field-group">
            <label className="pw-label" htmlFor="tx-cat">
              <Filter size={12} style={{ marginRight: 4 }} /> Category
            </label>
            <select
              id="tx-cat"
              className="pw-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              {EXPENSE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="pw-field-group">
            <label className="pw-label" htmlFor="tx-date">Filter by Date</label>
            <input
              id="tx-date"
              className="pw-input"
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>

          <div className="pw-field-group">
            <label className="pw-label" htmlFor="tx-sort">
              <ArrowUpDown size={12} style={{ marginRight: 4 }} /> Sort By
            </label>
            <select
              id="tx-sort"
              className="pw-select"
              value={amountSort}
              onChange={(e) => setAmountSort(e.target.value)}
            >
              <option value="date-desc">Newest Date First</option>
              <option value="amount-desc">Amount: High to Low</option>
              <option value="amount-asc">Amount: Low to High</option>
            </select>
          </div>
        </div>

        {(search || categoryFilter !== 'All' || dateFilter) && (
          <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Showing <strong>{filtered.length}</strong> transactions totaling{' '}
              <strong style={{ color: '#00f0ff' }}>{formatCurrency(totalFiltered, currency)}</strong>
            </span>
            <button
              type="button"
              className="btn-cyber-secondary"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
              onClick={() => {
                setSearch('');
                setCategoryFilter('All');
                setDateFilter('');
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </TiltCard>

      {/* Transactions Table */}
      <TiltCard style={{ padding: '1.25rem' }}>
        <div className="pw-table-wrap">
          <table className="pw-table">
            <thead>
              <tr>
                <th>Title & Notes</th>
                <th>Category</th>
                <th>Date</th>
                <th>Payment</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                    No matching transactions found.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => (
                  <tr key={tx.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{tx.title}</div>
                      {tx.description && (
                        <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>{tx.description}</div>
                      )}
                    </td>
                    <td>
                      <span
                        style={{
                          padding: '0.24rem 0.65rem',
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
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>{tx.date}</td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{tx.paymentMethod}</td>
                    <td style={{ textAlign: 'right', fontWeight: 800, color: '#f472b6' }}>
                      {formatCurrency(tx.amount, currency)}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.45rem' }}>
                        <button
                          type="button"
                          className="btn-icon-action"
                          onClick={() => setEditingTx({ ...tx })}
                          aria-label={`Edit ${tx.title}`}
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon-action danger"
                          onClick={() => onDeleteExpense(tx.id)}
                          aria-label={`Delete ${tx.title}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </TiltCard>

      {/* Edit Modal */}
      {editingTx && (
        <div className="pw-modal-backdrop" role="dialog" aria-modal="true" aria-label="Edit transaction">
          <div className="glass-card pw-modal-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.1rem' }}>
              <h2 className="font-display text-neon-cyan" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                EDIT TRANSACTION
              </h2>
              <button type="button" className="btn-icon-action" onClick={() => setEditingTx(null)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              <div className="pw-field-group">
                <label className="pw-label">Title</label>
                <input
                  className="pw-input"
                  type="text"
                  value={editingTx.title}
                  onChange={(e) => setEditingTx({ ...editingTx, title: e.target.value })}
                  required
                />
              </div>

              <div className="pw-grid-2">
                <div className="pw-field-group">
                  <label className="pw-label">Amount (₹)</label>
                  <input
                    className="pw-input"
                    type="number"
                    min="1"
                    step="any"
                    value={editingTx.amount}
                    onChange={(e) => setEditingTx({ ...editingTx, amount: e.target.value })}
                    required
                  />
                </div>
                <div className="pw-field-group">
                  <label className="pw-label">Category</label>
                  <select
                    className="pw-select"
                    value={editingTx.category}
                    onChange={(e) => setEditingTx({ ...editingTx, category: e.target.value })}
                  >
                    {EXPENSE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pw-grid-2">
                <div className="pw-field-group">
                  <label className="pw-label">Date</label>
                  <input
                    className="pw-input"
                    type="date"
                    value={editingTx.date}
                    onChange={(e) => setEditingTx({ ...editingTx, date: e.target.value })}
                    required
                  />
                </div>
                <div className="pw-field-group">
                  <label className="pw-label">Payment Method</label>
                  <select
                    className="pw-select"
                    value={editingTx.paymentMethod}
                    onChange={(e) => setEditingTx({ ...editingTx, paymentMethod: e.target.value })}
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
                <label className="pw-label">Description</label>
                <textarea
                  className="pw-textarea"
                  rows={2}
                  value={editingTx.description || ''}
                  onChange={(e) => setEditingTx({ ...editingTx, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.4rem' }}>
                <button type="submit" className="btn-cyber-primary" style={{ flex: 1 }}>
                  Save Changes
                </button>
                <button type="button" className="btn-cyber-secondary" onClick={() => setEditingTx(null)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

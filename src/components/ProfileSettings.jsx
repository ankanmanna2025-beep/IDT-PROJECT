import React, { useState } from 'react';
import { CheckCircle2, Moon, RotateCcw, Save, Sun, UserCircle } from 'lucide-react';
import TiltCard from './TiltCard';
import { CURRENCIES } from '../utils/storage';

export default function ProfileSettings({ profile, onUpdateProfile, onResetDemoData }) {
  const [form, setForm] = useState({
    name: profile.name || '',
    email: profile.email || '',
    college: profile.college || '',
    monthlyBudget: String(profile.monthlyBudget ?? 14000),
    monthlySavingsGoal: String(profile.monthlySavingsGoal ?? 6000),
    currency: profile.currency || 'INR',
    theme: profile.theme || 'dark',
  });
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: form.name.trim() || 'Student User',
      email: form.email.trim(),
      college: form.college.trim(),
      monthlyBudget: Math.max(500, Number(form.monthlyBudget) || 14000),
      monthlySavingsGoal: Math.max(500, Number(form.monthlySavingsGoal) || 6000),
      currency: form.currency,
      theme: form.theme,
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2400);
  };

  const handleToggleTheme = () => {
    const nextTheme = form.theme === 'dark' ? 'light' : 'dark';
    setForm((prev) => ({ ...prev, theme: nextTheme }));
    onUpdateProfile({
      ...profile,
      ...form,
      monthlyBudget: Number(form.monthlyBudget) || 14000,
      monthlySavingsGoal: Number(form.monthlySavingsGoal) || 6000,
      theme: nextTheme,
    });
  };

  return (
    <div>
      <div className="pw-page-header">
        <div>
          <h1 className="text-3d-section" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>
            USER PROFILE & SETTINGS
          </h1>
          <p style={{ color: 'var(--neon-cyan)', fontWeight: 600, marginTop: '0.35rem' }}>
            Welcome back! Ready to manage your money?
          </p>
        </div>
      </div>

      <div className="pw-grid-2" style={{ alignItems: 'start' }}>
        <TiltCard style={{ padding: '1.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.35rem' }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                display: 'grid',
                placeItems: 'center',
                background: 'linear-gradient(135deg, rgba(0,240,255,0.22), rgba(168,85,247,0.3))',
                border: '1px solid rgba(0,240,255,0.55)',
              }}
            >
              <UserCircle size={30} color="#00f0ff" />
            </div>
            <div>
              <h2 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                {profile.name}
              </h2>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{profile.email}</div>
            </div>
          </div>

          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="pw-field-group">
              <label className="pw-label" htmlFor="prof-name">Student Name</label>
              <input
                id="prof-name"
                className="pw-input"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="pw-field-group">
              <label className="pw-label" htmlFor="prof-email">Email Address</label>
              <input
                id="prof-email"
                className="pw-input"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="pw-field-group">
              <label className="pw-label" htmlFor="prof-college">College / Institution</label>
              <input
                id="prof-college"
                className="pw-input"
                type="text"
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
              />
            </div>

            <div className="pw-grid-2">
              <div className="pw-field-group">
                <label className="pw-label" htmlFor="prof-budget">Monthly Budget Preference (₹)</label>
                <input
                  id="prof-budget"
                  className="pw-input"
                  type="number"
                  min="500"
                  value={form.monthlyBudget}
                  onChange={(e) => setForm({ ...form, monthlyBudget: e.target.value })}
                />
              </div>

              <div className="pw-field-group">
                <label className="pw-label" htmlFor="prof-sav-goal">Monthly Savings Goal (₹)</label>
                <input
                  id="prof-sav-goal"
                  className="pw-input"
                  type="number"
                  min="500"
                  value={form.monthlySavingsGoal}
                  onChange={(e) => setForm({ ...form, monthlySavingsGoal: e.target.value })}
                />
              </div>
            </div>

            <div className="pw-field-group">
              <label className="pw-label" htmlFor="prof-currency">Currency Preference</label>
              <select
                id="prof-currency"
                className="pw-select"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-cyber-primary" style={{ marginTop: '0.35rem' }}>
              <Save size={18} /> Save Profile Preferences
            </button>

            {savedBanner && (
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
                <CheckCircle2 size={18} /> Profile settings saved!
              </div>
            )}
          </form>
        </TiltCard>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
          <TiltCard style={{ padding: '1.5rem' }}>
            <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.6rem' }}>
              INTERFACE THEME
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.1rem' }}>
              Switch between futuristic Cyber Dark mode and clean Daylight mode.
            </p>
            <button type="button" className="btn-cyber-secondary" onClick={handleToggleTheme} style={{ width: '100%' }}>
              {form.theme === 'dark' ? <Sun size={18} color="#fbbf24" /> : <Moon size={18} color="#3b82f6" />}
              <span>
                Switch to {form.theme === 'dark' ? 'Light Theme' : 'Dark Futuristic Theme'}
              </span>
            </button>
          </TiltCard>

          <TiltCard style={{ padding: '1.5rem' }}>
            <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.6rem' }}>
              DEMO DATA MANAGEMENT
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.1rem' }}>
              Restore the initial sample student transactions, income entries, budgets, and savings goals for your live IDT presentation.
            </p>
            <button
              type="button"
              className="btn-cyber-secondary"
              style={{ width: '100%', borderColor: 'rgba(239, 68, 68, 0.5)', color: '#f87171' }}
              onClick={onResetDemoData}
            >
              <RotateCcw size={18} /> Reset Demo Data
            </button>
          </TiltCard>
        </div>
      </div>
    </div>
  );
}

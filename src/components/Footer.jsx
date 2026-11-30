import React from 'react';
import { ShieldCheck, Sparkles, Wallet } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="pw-footer">
      <div className="pw-footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div className="pw-brand-logo" style={{ width: 38, height: 38 }}>
            <Wallet size={19} color="#00f0ff" />
          </div>
          <div>
            <div className="font-display" style={{ fontWeight: 800, fontSize: '0.95rem', letterSpacing: '0.06em' }}>
              POCKETWISE – STUDENT EXPENSE TRACKER
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Spend Smart. Save More. • Created by <strong style={{ color: 'var(--neon-cyan)' }}>Team FinTech Minds</strong>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center' }}>
          <span className="pw-status-pill green" style={{ textTransform: 'none' }}>
            <ShieldCheck size={14} /> LocalStorage Secured
          </span>
          <span className="pw-status-pill" style={{ border: '1px solid var(--border-glow)', color: 'var(--text-secondary)' }}>
            <Sparkles size={14} /> Innovation & Design Thinking (IDT)
          </span>
          <button
            type="button"
            className="btn-cyber-secondary"
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.74rem' }}
            onClick={() => onNavigate('dashboard')}
          >
            Open Dashboard
          </button>
        </div>
      </div>
    </footer>
  );
}

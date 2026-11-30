import React, { useState } from 'react';
import {
  Home,
  LayoutDashboard,
  PlusCircle,
  TrendingUp,
  Target,
  PiggyBank,
  Sparkles,
  History,
  UserCircle,
  Menu,
  X,
  Wallet,
} from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'expenses', label: 'Expenses', icon: PlusCircle },
  { id: 'income', label: 'Income', icon: TrendingUp },
  { id: 'budget', label: 'Budget', icon: Target },
  { id: 'savings', label: 'Savings', icon: PiggyBank },
  { id: 'insights', label: 'Insights', icon: Sparkles },
  { id: 'transactions', label: 'Transactions', icon: History },
  { id: 'profile', label: 'Profile', icon: UserCircle },
];

export default function Navbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="pw-navbar">
      <div className="pw-navbar-inner">
        <motion.div
          className="pw-brand"
          onClick={() => handleSelect('home')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleSelect('home')}
        >
          <div className="pw-brand-logo">
            <Wallet size={22} color="#00f0ff" />
          </div>
          <div>
            <div
              className="font-display"
              style={{
                fontWeight: 900,
                fontSize: '1.08rem',
                letterSpacing: '0.08em',
                background: 'linear-gradient(90deg, #00f0ff, #a855f7)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              POCKETWISE
            </div>
            <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
              SPEND SMART. SAVE MORE.
            </div>
          </div>
        </motion.div>

        <button
          type="button"
          className="pw-mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`pw-nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              className={`pw-nav-btn ${activePage === id ? 'active' : ''}`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

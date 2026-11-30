import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Bell, CheckCircle2, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import IncomeTracker from './components/IncomeTracker';
import BudgetPlanner from './components/BudgetPlanner';
import SavingsGoals from './components/SavingsGoals';
import FinancialInsights from './components/FinancialInsights';
import TransactionHistory from './components/TransactionHistory';
import ProfileSettings from './components/ProfileSettings';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import {
  loadAllData,
  saveExpenses,
  saveIncomes,
  saveBudgets,
  saveSavingsGoals,
  saveProfile,
  resetAllDemoData,
  computeDashboardStats,
  formatCurrency,
} from './utils/storage';
import { smoothScrollToTop } from './app';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState('home');

  const initial = loadAllData();
  const [expenses, setExpenses] = useState(initial.expenses);
  const [incomes, setIncomes] = useState(initial.incomes);
  const [budgets, setBudgets] = useState(initial.budgets);
  const [savingsGoals, setSavingsGoals] = useState(initial.savingsGoals);
  const [profile, setProfile] = useState(initial.profile);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 950);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', profile?.theme === 'light' ? 'light' : 'dark');
  }, [profile?.theme]);

  const pushToast = (title, message, tone = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    smoothScrollToTop();
  };

  const handleAddExpense = (newExpense) => {
    const nextExpenses = [newExpense, ...expenses];
    setExpenses(nextExpenses);
    saveExpenses(nextExpenses);
    pushToast(
      'Expense Added',
      `${newExpense.title} (${formatCurrency(newExpense.amount, profile.currency)}) saved.`,
      'success'
    );

    const stats = computeDashboardStats({
      expenses: nextExpenses,
      incomes,
      budgets,
      savingsGoals,
      profile,
    });
    const catLimit = Number(budgets.categoryBudgets?.[newExpense.category] || 0);
    const catSpent = stats.categoryTotals[newExpense.category] || 0;

    if (stats.monthlyExpenses > budgets.monthlyLimit) {
      pushToast(
        'Monthly Budget Exceeded!',
        `Total expenses (${formatCurrency(stats.monthlyExpenses, profile.currency)}) exceeded your limit of ${formatCurrency(budgets.monthlyLimit, profile.currency)}.`,
        'danger'
      );
    } else if (catLimit > 0 && catSpent > catLimit) {
      pushToast(
        `${newExpense.category} Budget Exceeded`,
        `You crossed your ${newExpense.category} budget limit.`,
        'danger'
      );
    }
  };

  const handleUpdateExpense = (updated) => {
    const next = expenses.map((e) => (e.id === updated.id ? updated : e));
    setExpenses(next);
    saveExpenses(next);
    pushToast('Transaction Updated', `${updated.title} updated successfully.`, 'success');
  };

  const handleDeleteExpense = (id) => {
    const target = expenses.find((e) => e.id === id);
    const next = expenses.filter((e) => e.id !== id);
    setExpenses(next);
    saveExpenses(next);
    pushToast('Transaction Deleted', `${target?.title || 'Expense'} removed.`, 'info');
  };

  const handleAddIncome = (newIncome) => {
    const next = [newIncome, ...incomes];
    setIncomes(next);
    saveIncomes(next);
    pushToast(
      'Income Recorded',
      `+${formatCurrency(newIncome.amount, profile.currency)} from ${newIncome.source}.`,
      'success'
    );
  };

  const handleDeleteIncome = (id) => {
    const next = incomes.filter((i) => i.id !== id);
    setIncomes(next);
    saveIncomes(next);
    pushToast('Income Removed', 'Income entry deleted from history.', 'info');
  };

  const handleUpdateBudgets = (nextBudgets) => {
    setBudgets(nextBudgets);
    saveBudgets(nextBudgets);
    const nextProfile = { ...profile, monthlyBudget: nextBudgets.monthlyLimit };
    setProfile(nextProfile);
    saveProfile(nextProfile);
    pushToast('Budgets Saved', 'Monthly & category limits updated.', 'success');
  };

  const handleAddGoal = (newGoal) => {
    const next = [...savingsGoals, newGoal];
    setSavingsGoals(next);
    saveSavingsGoals(next);
    pushToast('Savings Goal Created', `${newGoal.name} launched!`, 'success');
  };

  const handleContributeGoal = (goalId, amount) => {
    const next = savingsGoals.map((g) =>
      g.id === goalId ? { ...g, savedAmount: Number(g.savedAmount) + Number(amount) } : g
    );
    setSavingsGoals(next);
    saveSavingsGoals(next);
    const updatedGoal = next.find((g) => g.id === goalId);
    pushToast(
      'Savings Added!',
      `Added ${formatCurrency(amount, profile.currency)} to ${updatedGoal?.name || 'goal'}.`,
      'success'
    );
  };

  const handleDeleteGoal = (goalId) => {
    const next = savingsGoals.filter((g) => g.id !== goalId);
    setSavingsGoals(next);
    saveSavingsGoals(next);
    pushToast('Goal Deleted', 'Savings goal removed.', 'info');
  };

  const handleUpdateProfile = (nextProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    if (nextProfile.monthlyBudget !== budgets.monthlyLimit) {
      const nextBudgets = { ...budgets, monthlyLimit: nextProfile.monthlyBudget };
      setBudgets(nextBudgets);
      saveBudgets(nextBudgets);
    }
    pushToast('Settings Saved', 'Your profile preferences are updated.', 'success');
  };

  const handleResetDemoData = () => {
    const fresh = resetAllDemoData();
    setExpenses(fresh.expenses);
    setIncomes(fresh.incomes);
    setBudgets(fresh.budgets);
    setSavingsGoals(fresh.savingsGoals);
    setProfile(fresh.profile);
    pushToast('Demo Data Reset', 'Sample student data has been restored.', 'info');
  };

  return (
    <div className="pw-app-shell">
      <div className="pw-cyber-grid" aria-hidden="true" />
      <div className="pw-mouse-glow" aria-hidden="true" />

      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="pw-main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {activePage === 'home' && <Hero onNavigate={handleNavigate} />}

            {activePage === 'dashboard' && (
              <Dashboard
                expenses={expenses}
                incomes={incomes}
                budgets={budgets}
                savingsGoals={savingsGoals}
                profile={profile}
                onNavigate={handleNavigate}
              />
            )}

            {activePage === 'expenses' && (
              <ExpenseForm
                expenses={expenses}
                profile={profile}
                onAddExpense={handleAddExpense}
                onUpdateExpense={handleUpdateExpense}
                onDeleteExpense={handleDeleteExpense}
              />
            )}

            {activePage === 'income' && (
              <IncomeTracker
                incomes={incomes}
                profile={profile}
                onAddIncome={handleAddIncome}
                onDeleteIncome={handleDeleteIncome}
              />
            )}

            {activePage === 'budget' && (
              <BudgetPlanner
                expenses={expenses}
                incomes={incomes}
                budgets={budgets}
                savingsGoals={savingsGoals}
                profile={profile}
                onUpdateBudgets={handleUpdateBudgets}
              />
            )}

            {activePage === 'savings' && (
              <SavingsGoals
                savingsGoals={savingsGoals}
                profile={profile}
                onAddGoal={handleAddGoal}
                onContributeGoal={handleContributeGoal}
                onDeleteGoal={handleDeleteGoal}
              />
            )}

            {activePage === 'insights' && (
              <FinancialInsights
                expenses={expenses}
                incomes={incomes}
                budgets={budgets}
                savingsGoals={savingsGoals}
                profile={profile}
              />
            )}

            {activePage === 'transactions' && (
              <TransactionHistory
                expenses={expenses}
                profile={profile}
                onUpdateExpense={handleUpdateExpense}
                onDeleteExpense={handleDeleteExpense}
              />
            )}

            {activePage === 'profile' && (
              <ProfileSettings
                profile={profile}
                onUpdateProfile={handleUpdateProfile}
                onResetDemoData={handleResetDemoData}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Floating Notification Popups */}
      <div className="pw-toast-stack" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => {
            const color =
              t.tone === 'danger' ? '#f87171' : t.tone === 'success' ? '#34d399' : '#00f0ff';
            const Icon = t.tone === 'danger' ? AlertTriangle : t.tone === 'success' ? CheckCircle2 : Bell;
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 40, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.94 }}
                className="pw-toast"
                style={{ borderColor: `${color}88` }}
              >
                <Icon size={20} color={color} style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ flex: 1 }}>
                  <div className="font-heading" style={{ fontWeight: 700, fontSize: '0.88rem', color }}>
                    {t.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-primary)' }}>{t.message}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                  aria-label="Dismiss notification"
                >
                  <X size={15} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

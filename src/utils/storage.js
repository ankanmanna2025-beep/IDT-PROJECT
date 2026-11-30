// PocketWise LocalStorage Persistence & Financial Analytics Engine
// Team FinTech Minds | Innovation and Design Thinking (IDT)

const STORAGE_KEYS = {
  EXPENSES: 'pocketwise_expenses_v1',
  INCOMES: 'pocketwise_incomes_v1',
  BUDGETS: 'pocketwise_budgets_v1',
  SAVINGS_GOALS: 'pocketwise_savings_goals_v1',
  PROFILE: 'pocketwise_profile_v1',
};

export const EXPENSE_CATEGORIES = [
  'Food',
  'Travel',
  'Education',
  'Shopping',
  'Entertainment',
  'Health',
  'Other',
];

export const INCOME_CATEGORIES = [
  'Pocket Money',
  'Scholarship',
  'Part-time Job',
  'Freelancing',
  'Other',
];

export const PAYMENT_METHODS = [
  'UPI',
  'Debit Card',
  'Cash',
  'Net Banking',
  'Credit Card',
  'Student Wallet',
];

export const CURRENCIES = {
  INR: { symbol: '₹', code: 'INR', locale: 'en-IN', rate: 1, label: 'INR (₹)' },
  USD: { symbol: '$', code: 'USD', locale: 'en-US', rate: 0.012, label: 'USD ($)' },
  EUR: { symbol: '€', code: 'EUR', locale: 'en-IE', rate: 0.011, label: 'EUR (€)' },
  GBP: { symbol: '£', code: 'GBP', locale: 'en-GB', rate: 0.0095, label: 'GBP (£)' },
};

export const CATEGORY_COLORS = {
  Food: '#00f0ff',
  Travel: '#a855f7',
  Transportation: '#a855f7',
  Education: '#3b82f6',
  Shopping: '#ec4899',
  Entertainment: '#f59e0b',
  Health: '#10b981',
  Other: '#64748b',
  'Other Expenses': '#10b981',
};

// Helper to create YYYY-MM-DD strings relative to today so demo charts & monthly stats always stay fresh
function getRelativeDate(daysOffset = 0, forceMonthOffset = 0) {
  const now = new Date();
  if (forceMonthOffset !== 0) {
    const d = new Date(now.getFullYear(), now.getMonth() + forceMonthOffset, Math.min(20, Math.max(2, now.getDate() - Math.abs(daysOffset))));
    return d.toISOString().split('T')[0];
  }
  const target = new Date(now.getFullYear(), now.getMonth(), Math.max(1, now.getDate() + daysOffset));
  return target.toISOString().split('T')[0];
}

function getFutureDate(monthsAhead = 3) {
  const now = new Date();
  const future = new Date(now.getFullYear(), now.getMonth() + monthsAhead, 15);
  return future.toISOString().split('T')[0];
}

export function getDefaultExpenses() {
  return [
    {
      id: 'exp-101',
      title: 'Campus Canteen & Coffee',
      amount: 420,
      category: 'Food',
      date: getRelativeDate(0),
      paymentMethod: 'UPI',
      description: 'Lunch combo with friends and cold coffee between lectures',
    },
    {
      id: 'exp-102',
      title: 'Metro Card Recharge',
      amount: 600,
      category: 'Travel',
      date: getRelativeDate(-1),
      paymentMethod: 'UPI',
      description: 'Monthly student metro pass top-up',
    },
    {
      id: 'exp-103',
      title: 'Data Structures Textbook & Notes',
      amount: 1250,
      category: 'Education',
      date: getRelativeDate(-2),
      paymentMethod: 'Debit Card',
      description: 'Reference textbook and printed lab manual',
    },
    {
      id: 'exp-104',
      title: 'Mess & Tiffin Subscription',
      amount: 2800,
      category: 'Food',
      date: getRelativeDate(-3),
      paymentMethod: 'UPI',
      description: 'Monthly hostel dinner plan',
    },
    {
      id: 'exp-105',
      title: 'Wireless Mouse & USB Hub',
      amount: 1150,
      category: 'Shopping',
      date: getRelativeDate(-4),
      paymentMethod: 'Debit Card',
      description: 'Accessories for IDT project presentation',
    },
    {
      id: 'exp-106',
      title: 'Weekend Movie & Snacks',
      amount: 680,
      category: 'Entertainment',
      date: getRelativeDate(-5),
      paymentMethod: 'UPI',
      description: 'IMAX ticket with student discount',
    },
    {
      id: 'exp-107',
      title: 'Cloud Hosting & Domain',
      amount: 799,
      category: 'Education',
      date: getRelativeDate(-6),
      paymentMethod: 'Credit Card',
      description: 'Hackathon project deployment credits',
    },
    {
      id: 'exp-108',
      title: 'Pharmacy & Vitamins',
      amount: 340,
      category: 'Health',
      date: getRelativeDate(-7),
      paymentMethod: 'Cash',
      description: 'General wellness essentials',
    },
    {
      id: 'exp-109',
      title: 'Late Night Pizza Order',
      amount: 550,
      category: 'Food',
      date: getRelativeDate(-8),
      paymentMethod: 'UPI',
      description: 'Group study session dinner',
    },
    {
      id: 'exp-110',
      title: 'Auto & Cab Rides',
      amount: 460,
      category: 'Travel',
      date: getRelativeDate(-10),
      paymentMethod: 'UPI',
      description: 'Commute for internship interview',
    },
    // Previous month transactions for comparative analytics
    {
      id: 'exp-091',
      title: 'Last Month Mess & Cafeteria',
      amount: 2950,
      category: 'Food',
      date: getRelativeDate(-2, -1),
      paymentMethod: 'UPI',
      description: 'Monthly food and snacks',
    },
    {
      id: 'exp-092',
      title: 'Bus & Metro Commute',
      amount: 850,
      category: 'Travel',
      date: getRelativeDate(-5, -1),
      paymentMethod: 'UPI',
      description: 'Daily college travel',
    },
    {
      id: 'exp-093',
      title: 'Online Course Certificate',
      amount: 1500,
      category: 'Education',
      date: getRelativeDate(-8, -1),
      paymentMethod: 'Debit Card',
      description: 'React & UI/UX specialization',
    },
    {
      id: 'exp-094',
      title: 'College Fest Merch',
      amount: 980,
      category: 'Shopping',
      date: getRelativeDate(-12, -1),
      paymentMethod: 'Cash',
      description: 'Department hoodie and badge',
    },
    {
      id: 'exp-095',
      title: 'Spotify & Streaming',
      amount: 299,
      category: 'Entertainment',
      date: getRelativeDate(-15, -1),
      paymentMethod: 'UPI',
      description: 'Student plan subscriptions',
    },
  ];
}

export function getDefaultIncomes() {
  return [
    {
      id: 'inc-201',
      source: 'Monthly Pocket Money',
      category: 'Pocket Money',
      amount: 8000,
      date: getRelativeDate(-12),
      description: 'Family monthly allowance for living and college expenses',
    },
    {
      id: 'inc-202',
      source: 'Merit Tech Scholarship',
      category: 'Scholarship',
      amount: 5000,
      date: getRelativeDate(-9),
      description: 'Semester academic excellence stipend',
    },
    {
      id: 'inc-203',
      source: 'UI Design Freelance Gig',
      category: 'Freelancing',
      amount: 4500,
      date: getRelativeDate(-4),
      description: 'Designed landing page prototype for local startup',
    },
    {
      id: 'inc-204',
      source: 'Campus Lab Assistant',
      category: 'Part-time Job',
      amount: 3000,
      date: getRelativeDate(-2),
      description: 'Part-time evening computer lab support',
    },
    {
      id: 'inc-199',
      source: 'Previous Month Allowance',
      category: 'Pocket Money',
      amount: 12000,
      date: getRelativeDate(-10, -1),
      description: 'Last month pocket money & tutoring',
    },
  ];
}

export function getDefaultBudgets() {
  return {
    monthlyLimit: 14000,
    categoryBudgets: {
      Food: 4000,
      Travel: 1800,
      Education: 3000,
      Shopping: 2000,
      Entertainment: 1200,
      Health: 1000,
      Other: 1000,
    },
  };
}

export function getDefaultSavingsGoals() {
  return [
    {
      id: 'goal-1',
      name: 'Buy a Laptop',
      targetAmount: 65000,
      savedAmount: 38500,
      targetDate: getFutureDate(5),
      icon: 'Laptop',
    },
    {
      id: 'goal-2',
      name: 'Buy a Smartphone',
      targetAmount: 28000,
      savedAmount: 19200,
      targetDate: getFutureDate(3),
      icon: 'Smartphone',
    },
    {
      id: 'goal-3',
      name: 'College Trip',
      targetAmount: 12000,
      savedAmount: 9400,
      targetDate: getFutureDate(2),
      icon: 'Plane',
    },
    {
      id: 'goal-4',
      name: 'Emergency Fund',
      targetAmount: 15000,
      savedAmount: 11500,
      targetDate: getFutureDate(4),
      icon: 'ShieldCheck',
    },
    {
      id: 'goal-5',
      name: 'Personal Savings',
      targetAmount: 20000,
      savedAmount: 8200,
      targetDate: getFutureDate(6),
      icon: 'Sparkles',
    },
  ];
}

export function getDefaultProfile() {
  return {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@fintechminds.edu.in',
    college: 'Institute of Innovation & Design',
    monthlyBudget: 14000,
    monthlySavingsGoal: 6000,
    currency: 'INR',
    theme: 'dark',
  };
}

function readStorage(key, fallbackFn) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      const defaults = fallbackFn();
      window.localStorage.setItem(key, JSON.stringify(defaults));
      return defaults;
    }
    return JSON.parse(raw);
  } catch {
    return fallbackFn();
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadAllData() {
  return {
    expenses: readStorage(STORAGE_KEYS.EXPENSES, getDefaultExpenses),
    incomes: readStorage(STORAGE_KEYS.INCOMES, getDefaultIncomes),
    budgets: readStorage(STORAGE_KEYS.BUDGETS, getDefaultBudgets),
    savingsGoals: readStorage(STORAGE_KEYS.SAVINGS_GOALS, getDefaultSavingsGoals),
    profile: readStorage(STORAGE_KEYS.PROFILE, getDefaultProfile),
  };
}

export function saveExpenses(expenses) {
  writeStorage(STORAGE_KEYS.EXPENSES, expenses);
}

export function saveIncomes(incomes) {
  writeStorage(STORAGE_KEYS.INCOMES, incomes);
}

export function saveBudgets(budgets) {
  writeStorage(STORAGE_KEYS.BUDGETS, budgets);
}

export function saveSavingsGoals(goals) {
  writeStorage(STORAGE_KEYS.SAVINGS_GOALS, goals);
}

export function saveProfile(profile) {
  writeStorage(STORAGE_KEYS.PROFILE, profile);
}

export function resetAllDemoData() {
  const data = {
    expenses: getDefaultExpenses(),
    incomes: getDefaultIncomes(),
    budgets: getDefaultBudgets(),
    savingsGoals: getDefaultSavingsGoals(),
    profile: getDefaultProfile(),
  };
  saveExpenses(data.expenses);
  saveIncomes(data.incomes);
  saveBudgets(data.budgets);
  saveSavingsGoals(data.savingsGoals);
  saveProfile(data.profile);
  return data;
}

export function formatCurrency(amountInINR, currencyCode = 'INR', compact = false) {
  const curr = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const converted = (Number(amountInINR) || 0) * curr.rate;
  if (compact && Math.abs(converted) >= 100000) {
    return `${curr.symbol}${(converted / 1000).toFixed(1)}k`;
  }
  return new Intl.NumberFormat(curr.locale, {
    style: 'currency',
    currency: curr.code,
    maximumFractionDigits: curr.code === 'INR' ? 0 : 2,
  }).format(converted);
}

export function getMonthKey(dateStr) {
  if (!dateStr) return '';
  return String(dateStr).slice(0, 7);
}

export function computeDashboardStats({ expenses, incomes, budgets, savingsGoals, profile }) {
  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonthKey = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

  const currentMonthExpenses = expenses.filter((e) => getMonthKey(e.date) === currentMonthKey);
  const prevMonthExpenses = expenses.filter((e) => getMonthKey(e.date) === prevMonthKey);
  const currentMonthIncomes = incomes.filter((i) => getMonthKey(i.date) === currentMonthKey);

  const totalAllIncome = incomes.reduce((acc, i) => acc + Number(i.amount || 0), 0);
  const totalAllExpense = expenses.reduce((acc, e) => acc + Number(e.amount || 0), 0);
  const totalBalance = Math.max(0, totalAllIncome - totalAllExpense);

  const monthlyIncome = currentMonthIncomes.reduce((acc, i) => acc + Number(i.amount || 0), 0);
  const monthlyExpenses = currentMonthExpenses.reduce((acc, e) => acc + Number(e.amount || 0), 0);
  const prevMonthTotalExpense = prevMonthExpenses.reduce((acc, e) => acc + Number(e.amount || 0), 0);

  const monthlyLimit = Number(budgets?.monthlyLimit ?? profile?.monthlyBudget ?? 14000);
  const remainingBudget = monthlyLimit - monthlyExpenses;

  const totalSavedInGoals = savingsGoals.reduce((acc, g) => acc + Number(g.savedAmount || 0), 0);
  const monthlyNetSavings = Math.max(0, monthlyIncome - monthlyExpenses);
  const monthlySavingsTarget = Number(profile?.monthlySavingsGoal || 6000);
  const savingsGoalPct = Math.min(100, Math.round((monthlyNetSavings / Math.max(1, monthlySavingsTarget)) * 100));

  // Overview pie chart grouped into the 6 requested buckets
  const overviewMap = {
    Food: 0,
    Transportation: 0,
    Education: 0,
    Shopping: 0,
    Entertainment: 0,
    'Other Expenses': 0,
  };

  currentMonthExpenses.forEach((exp) => {
    const amt = Number(exp.amount || 0);
    if (exp.category === 'Food') overviewMap.Food += amt;
    else if (exp.category === 'Travel') overviewMap.Transportation += amt;
    else if (exp.category === 'Education') overviewMap.Education += amt;
    else if (exp.category === 'Shopping') overviewMap.Shopping += amt;
    else if (exp.category === 'Entertainment') overviewMap.Entertainment += amt;
    else overviewMap['Other Expenses'] += amt;
  });

  const pieData = Object.entries(overviewMap)
    .map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || '#00f0ff',
    }))
    .filter((d) => d.value > 0);

  // Category spend map for current month
  const categoryTotals = {};
  EXPENSE_CATEGORIES.forEach((c) => {
    categoryTotals[c] = 0;
  });
  currentMonthExpenses.forEach((e) => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.amount || 0);
  });

  // Daily spending series for current month
  const dailyMap = {};
  currentMonthExpenses.forEach((e) => {
    const dayLabel = e.date.slice(5); // MM-DD
    dailyMap[dayLabel] = (dailyMap[dayLabel] || 0) + Number(e.amount || 0);
  });
  const dailySeries = Object.entries(dailyMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, amount]) => ({ date, amount }));

  // Monthly spending series (last 6 months)
  const monthlySeries = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleString('en-US', { month: 'short' });
    const spent = expenses
      .filter((e) => getMonthKey(e.date) === key)
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    const earned = incomes
      .filter((inc) => getMonthKey(inc.date) === key)
      .reduce((s, inc) => s + Number(inc.amount || 0), 0);
    monthlySeries.push({ month: label, expenses: spent, income: earned });
  }

  return {
    currentMonthKey,
    totalBalance,
    monthlyIncome,
    monthlyExpenses,
    prevMonthTotalExpense,
    totalSavings: totalSavedInGoals,
    monthlyNetSavings,
    monthlySavingsTarget,
    savingsGoalPct,
    monthlyLimit,
    remainingBudget,
    budgetUtilizationPct: Math.round((monthlyExpenses / Math.max(1, monthlyLimit)) * 100),
    pieData,
    categoryTotals,
    dailySeries,
    monthlySeries,
    currentMonthExpenses,
    prevMonthExpenses,
  };
}

export function generateFinancialInsights({ expenses, incomes, budgets, savingsGoals, profile }) {
  const stats = computeDashboardStats({ expenses, incomes, budgets, savingsGoals, profile });
  const { currentMonthExpenses, prevMonthExpenses, categoryTotals, monthlyIncome, monthlyExpenses, prevMonthTotalExpense } = stats;

  // Highest spending category
  let highestCategory = 'Food';
  let highestCategoryAmount = 0;
  Object.entries(categoryTotals).forEach(([cat, amt]) => {
    if (amt > highestCategoryAmount) {
      highestCategoryAmount = amt;
      highestCategory = cat;
    }
  });

  // Average daily expense (based on days elapsed in current month)
  const daysElapsed = Math.max(1, new Date().getDate());
  const avgDailyExpense = Math.round(monthlyExpenses / daysElapsed);

  // Most expensive day
  const dayTotals = {};
  currentMonthExpenses.forEach((e) => {
    dayTotals[e.date] = (dayTotals[e.date] || 0) + Number(e.amount || 0);
  });
  let mostExpensiveDay = 'N/A';
  let mostExpensiveDayAmount = 0;
  Object.entries(dayTotals).forEach(([date, amt]) => {
    if (amt > mostExpensiveDayAmount) {
      mostExpensiveDayAmount = amt;
      mostExpensiveDay = date;
    }
  });

  // Monthly saving percentage
  const savingPct = monthlyIncome > 0 ? Math.max(0, Math.round(((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100)) : 0;

  // Comparison with last month
  const diffFromLastMonth = monthlyExpenses - prevMonthTotalExpense;
  const pctChangeFromLastMonth =
    prevMonthTotalExpense > 0 ? Math.round((diffFromLastMonth / prevMonthTotalExpense) * 100) : 0;

  // Rule-based PocketWise AI Insights (transparently rule-based)
  const suggestions = [];

  // Compare Food vs last month Food
  const prevFood = prevMonthExpenses
    .filter((e) => e.category === 'Food')
    .reduce((s, e) => s + Number(e.amount || 0), 0);
  const currFood = categoryTotals.Food || 0;
  if (prevFood > 0 && currFood > prevFood) {
    const foodPct = Math.round(((currFood - prevFood) / prevFood) * 100);
    suggestions.push({
      id: 'rule-food-spike',
      severity: foodPct >= 25 ? 'warning' : 'info',
      title: 'Food Spend Alert',
      message: `You spent ${foodPct}% more on food this month compared to last month. Try setting a weekly food cap or meal-prepping twice a week.`,
    });
  } else if (currFood > 0) {
    suggestions.push({
      id: 'rule-food-steady',
      severity: 'success',
      title: 'Food Spending Controlled',
      message: `Your food expenses (${formatCurrency(currFood, profile?.currency)}) are within your historical pace. Keep using student meal combos!`,
    });
  }

  // Category budget checks
  Object.entries(budgets?.categoryBudgets || {}).forEach(([cat, limit]) => {
    const spent = categoryTotals[cat] || 0;
    const ratio = spent / Math.max(1, Number(limit));
    if (ratio >= 1) {
      suggestions.push({
        id: `rule-over-${cat}`,
        severity: 'danger',
        title: `${cat} Budget Exceeded`,
        message: `You exceeded your ${cat} limit of ${formatCurrency(limit, profile?.currency)} by ${formatCurrency(spent - limit, profile?.currency)}. Pause non-essential ${cat.toLowerCase()} purchases.`,
      });
    } else if (ratio >= 0.8) {
      suggestions.push({
        id: `rule-near-${cat}`,
        severity: 'warning',
        title: `${cat} Limit Almost Exhausted`,
        message: `You have used ${Math.round(ratio * 100)}% of your ${cat} budget. Only ${formatCurrency(limit - spent, profile?.currency)} remains for this month.`,
      });
    }
  });

  // Savings rate insight
  if (savingPct >= 30) {
    suggestions.push({
      id: 'rule-savings-great',
      severity: 'success',
      title: 'Strong Student Saver',
      message: `You are saving ${savingPct}% of your monthly income! Consider allocating extra surplus into your top Savings Goal.`,
    });
  } else if (monthlyIncome > 0) {
    suggestions.push({
      id: 'rule-savings-boost',
      severity: 'info',
      title: 'Boost Monthly Savings',
      message: `Your current saving rate is ${savingPct}%. Trimming 15% from ${highestCategory} could free up ${formatCurrency(Math.round(highestCategoryAmount * 0.15), profile?.currency)} each month.`,
    });
  }

  // Weekend / high single-day insight
  if (mostExpensiveDayAmount > avgDailyExpense * 2 && mostExpensiveDay !== 'N/A') {
    suggestions.push({
      id: 'rule-peak-day',
      severity: 'info',
      title: 'High-Spend Spike Detected',
      message: `${mostExpensiveDay} was your costliest day (${formatCurrency(mostExpensiveDayAmount, profile?.currency)}), over 2× your daily average of ${formatCurrency(avgDailyExpense, profile?.currency)}.`,
    });
  }

  return {
    highestCategory,
    highestCategoryAmount,
    avgDailyExpense,
    mostExpensiveDay,
    mostExpensiveDayAmount,
    savingPct,
    pctChangeFromLastMonth,
    diffFromLastMonth,
    suggestions,
  };
}

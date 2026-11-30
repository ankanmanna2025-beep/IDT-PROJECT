// PocketWise Non-React Utilities (src/app.js)
// Handles global pointer glow coordinates, smooth anchor scroll, and CSV export downloads
// without manipulating React-managed DOM elements directly.

export function initAppUtilities() {
  if (typeof window === 'undefined') return () => {};

  const handlePointerMove = (event) => {
    const x = `${event.clientX}px`;
    const y = `${event.clientY}px`;
    document.documentElement.style.setProperty('--mouse-x', x);
    document.documentElement.style.setProperty('--mouse-y', y);
  };

  window.addEventListener('pointermove', handlePointerMove, { passive: true });

  return () => {
    window.removeEventListener('pointermove', handlePointerMove);
  };
}

export function smoothScrollToTop() {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function smoothScrollToId(elementId) {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(elementId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function exportTransactionsToCSV(transactions, filename = 'pocketwise-transactions.csv') {
  const headers = ['ID', 'Title', 'Category', 'Date', 'Amount (INR)', 'Payment Method', 'Description'];
  const escapeCSV = (val) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = transactions.map((tx) =>
    [
      escapeCSV(tx.id),
      escapeCSV(tx.title),
      escapeCSV(tx.category),
      escapeCSV(tx.date),
      escapeCSV(tx.amount),
      escapeCSV(tx.paymentMethod),
      escapeCSV(tx.description || ''),
    ].join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

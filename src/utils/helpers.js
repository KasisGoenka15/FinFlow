export const CATEGORIES = [
  'Salary', 'Food', 'Transport', 'Entertainment',
  'Health', 'Shopping', 'Investment', 'Rent', 'Utilities', 'Other'
];

export const CAT_COLORS = {
  Salary:        { bg: 'rgba(62,207,142,0.15)',  text: '#3ecf8e' },
  Food:          { bg: 'rgba(240,150,111,0.15)',  text: '#f0966f' },
  Transport:     { bg: 'rgba(111,162,240,0.15)',  text: '#6fa2f0' },
  Entertainment: { bg: 'rgba(167,111,240,0.15)',  text: '#a76ff0' },
  Health:        { bg: 'rgba(240,111,185,0.15)',  text: '#f06fb9' },
  Shopping:      { bg: 'rgba(240,200,111,0.15)',  text: '#f0c86f' },
  Investment:    { bg: 'rgba(232,168,56,0.15)',   text: '#e8a838' },
  Rent:          { bg: 'rgba(240,111,111,0.15)',  text: '#f06f6f' },
  Utilities:     { bg: 'rgba(111,210,240,0.15)',  text: '#6fd2f0' },
  Other:         { bg: 'rgba(139,143,168,0.15)',  text: '#8b8fa8' },
};

export const CAT_EMOJI = {
  Salary: '💼', Food: '🍽️', Transport: '🚗', Entertainment: '🎬',
  Health: '🏥', Shopping: '🛍️', Investment: '📈', Rent: '🏠',
  Utilities: '💡', Other: '📦',
};

export function formatCurrency(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(Math.abs(n));
}

export function formatDate(d) {
  return new Date(d).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

export function formatShortDate(d) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
}

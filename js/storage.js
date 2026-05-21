// Storage utilities for Aegis Finance
const storageKey = 'aegisFinanceState';
function saveState(state) {
  localStorage.setItem(storageKey, JSON.stringify(state));
}
function loadState() {
  const value = localStorage.getItem(storageKey);
  return value ? JSON.parse(value) : null;
}

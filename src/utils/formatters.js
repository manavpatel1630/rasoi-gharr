export function formatPrice(amount, currency = '₹') {
  const num = Number(amount) || 0;
  return `${currency}${num.toLocaleString('en-IN')}`;
}

export function formatTime(minutes, lang = 'en') {
  const unit = lang === 'hi' ? 'मिनट' : lang === 'gu' ? 'મિનિટ' : 'min';
  if (minutes >= 60) {
    const hrs = Math.floor(minutes / 60);
    const rem = minutes % 60;
    const hrUnit = lang === 'hi' ? 'घं' : lang === 'gu' ? 'કલાક' : 'h';
    return rem > 0 ? `${hrs}${hrUnit} ${rem} ${unit}` : `${hrs}${hrUnit}`;
  }
  return `${minutes} ${unit}`;
}

export function getLocalized(field, lang = 'en', fallback = '') {
  if (typeof field === 'string') return field;
  if (!field || typeof field !== 'object') return fallback;
  return field[lang] || field.en || Object.values(field)[0] || fallback;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

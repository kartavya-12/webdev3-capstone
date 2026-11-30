export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatDateTime = (dateStr) => {
  return new Date(dateStr).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getStatusColor = (status) => {
  const map = {
    placed: 'badge-blue',
    confirmed: 'badge-yellow',
    shipped: 'badge-lavender',
    delivered: 'badge-success',
    cancelled: 'badge-error'
  };
  return map[status] || 'badge-blue';
};

export const getStatusEmoji = (status) => {
  const map = {
    placed: '📦',
    confirmed: '✅',
    shipped: '🚚',
    delivered: '🎉',
    cancelled: '❌'
  };
  return map[status] || '📦';
};

export const getCategoryEmoji = (category) => {
  const map = {
    'Stationery': '✏️',
    'Accessories': '💍',
    'Home Decor': '🏠',
    'Fashion': '👗',
    'Tech': '🎧',
    'Beauty': '💄',
    'Toys': '🧸',
    'Food & Drinks': '🍓'
  };
  return map[category] || '🛍️';
};

export const truncate = (str, n = 60) =>
  str.length > n ? str.slice(0, n) + '...' : str;

export const generateStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
};

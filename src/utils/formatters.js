import { format, formatDistance, parseISO, formatDistanceToNow } from 'date-fns';

// Format date to readable string
export const formatDate = (date, formatStr = 'MMM d, yyyy') => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    return format(dateObj, formatStr);
  } catch (e) {
    console.error('Invalid date:', date);
    return 'Invalid date';
  }
};

// Format time relative to now (e.g., "2 hours ago")
export const formatTimeAgo = (date) => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    return formatDistanceToNow(dateObj, { addSuffix: true });
  } catch (e) {
    console.error('Invalid date:', date);
    return 'Recently';
  }
};

// Format phone number (Indian format: +91 XXXXX XXXXX)
export const formatPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  if (cleaned.length === 12) {
    return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
};

// Mask phone number for display (show only last 2 digits: XXXXXXXX09)
export const maskPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length >= 2) {
    return 'X'.repeat(cleaned.length - 2) + cleaned.slice(-2);
  }
  return phone;
};

// Format currency (Indian format with rupees symbol)
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
  }).format(amount);
};

// Format address (truncate if too long)
export const formatAddress = (address, maxLength = 50) => {
  if (!address) return '';
  if (address.length > maxLength) {
    return `${address.substring(0, maxLength)}...`;
  }
  return address;
};

// Format title/name (capitalize first letter of each word)
export const formatTitle = (text) => {
  return text
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// Format file size (B, KB, MB, GB)
export const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 B';

  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

// Format percentage
export const formatPercentage = (value, decimal = 1) => {
  return `${(value * 100).toFixed(decimal)}%`;
};

// Format distance (km or m)
export const formatDistanceInKmOrM = (distance) => {
  if (distance >= 1) {
    return `${distance.toFixed(1)} km`;
  }
  return `${Math.round(distance * 1000)} m`;
};

// Format number with thousand separators
export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-IN').format(num);
};

// Format short date-time (HH:mm)
export const formatTime = (date, includeDate = false) => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    if (includeDate) {
      return format(dateObj, 'MMM d, HH:mm');
    }
    return format(dateObj, 'HH:mm');
  } catch (e) {
    console.error('Invalid date:', date);
    return 'Invalid time';
  }
};

// Get day name from date
export const getDayName = (date) => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    return format(dateObj, 'EEEE');
  } catch (e) {
    console.error('Invalid date:', date);
    return '';
  }
};

// Get month name from date
export const getMonthName = (date) => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    return format(dateObj, 'MMMM');
  } catch (e) {
    console.error('Invalid date:', date);
    return '';
  }
};

// Check if date is today
export const isToday = (date) => {
  const today = new Date();
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return (
    dateObj.getDate() === today.getDate() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getFullYear() === today.getFullYear()
  );
};

// Slug generation
export const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Truncate text
export const truncate = (text, length = 50) => {
  if (text.length > length) {
    return `${text.substring(0, length)}...`;
  }
  return text;
};

export default {
  formatDate,
  formatTimeAgo,
  formatPhone,
  maskPhone,
  formatCurrency,
  formatAddress,
  formatTitle,
  formatFileSize,
  formatPercentage,
  formatDistanceInKmOrM,
  formatNumber,
  formatTime,
  getDayName,
  getMonthName,
  isToday,
  slugify,
  truncate,
};

// Validation helpers
export const validators = {
  // Phone validation (Indian format)
  isValidPhone: (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  },

  // OTP validation
  isValidOTP: (otp) => {
    return /^\d{6}$/.test(otp);
  },

  // Email validation
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // URL validation
  isValidURL: (url) => {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
  },

  // Name validation
  isValidName: (name) => {
    return name && name.trim().length >= 2 && name.trim().length <= 100;
  },

  // Address validation
  isValidAddress: (address) => {
    return address && address.trim().length >= 5 && address.trim().length <= 500;
  },

  // Price validation
  isValidPrice: (price) => {
    const priceNum = parseFloat(price);
    return !isNaN(priceNum) && priceNum > 0;
  },

  // Quantity validation
  isValidQuantity: (quantity) => {
    const qty = parseInt(quantity, 10);
    return !isNaN(qty) && qty > 0;
  },

  // Description validation
  isValidDescription: (description) => {
    return description && description.trim().length >= 10 && description.trim().length <= 1000;
  },

  // Category validation
  isValidCategory: (category, validCategories) => {
    return validCategories.some((cat) => cat.id === category);
  },

  // File size validation (in MB)
  isValidFileSize: (file, maxSizeMB = 5) => {
    return file.size <= maxSizeMB * 1024 * 1024;
  },

  // File type validation
  isValidImageType: (file) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    return validTypes.includes(file.type);
  },

  // Multiple validation
  validate: (data, rules) => {
    const errors = {};

    Object.keys(rules).forEach((field) => {
      const rule = rules[field];
      const value = data[field];

      if (rule.required && (!value || (typeof value === 'string' && !value.trim()))) {
        errors[field] = `${rule.label || field} is required`;
      } else if (rule.validator && value && !rule.validator(value)) {
        errors[field] = rule.message || `${rule.label || field} is invalid`;
      }
    });

    return { isValid: Object.keys(errors).length === 0, errors };
  },
};

export default validators;

#!/usr/bin/env node

/**
 * Seed Mock Data Script
 * Populates localStorage with sample data for development
 */

const seedData = {
  'auth-storage': JSON.stringify({
    user: {
      id: 1,
      name: 'Dev User',
      email: 'dev@example.com',
      phone: '+91 98765 43210',
    },
    token: 'dev_mock_token_12345',
    role: 'donor',
    isAuthenticated: true,
  }),
};

Object.entries(seedData).forEach(([key, value]) => {
  localStorage.setItem(key, value);
  console.log(`✓ Seeded: ${key}`);
});

console.log('\n✅ Mock data seeded successfully!\nYou can now test the app with sample data.');
console.log('Mock user: dev@example.com');

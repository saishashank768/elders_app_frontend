export const CATEGORIES = [
  { id: 'food', label: 'Food', icon: 'UtensilsCrossed' },
  { id: 'blood', label: 'Blood', icon: 'Droplet' },
  { id: 'medicine', label: 'Medicine', icon: 'Pill' },
  { id: 'groceries', label: 'Groceries', icon: 'ShoppingBag' },
  { id: 'volunteer', label: 'Volunteer', icon: 'Users' },
  { id: 'other', label: 'Other', icon: 'HelpCircle' },
];

export const URGENCY_LEVELS = [
  { id: 'low', label: 'Low', color: 'bg-blue-100 text-blue-800' },
  { id: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
  { id: 'high', label: 'High', color: 'bg-red-100 text-red-800' },
  { id: 'critical', label: 'Critical', color: 'bg-red-500 text-white' },
];

export const ROLES = [
  {
    id: 'donor',
    label: 'Donor',
    description: 'Help by donating resources or funds',
    icon: 'Gift',
  },
  {
    id: 'ngo',
    label: 'NGO',
    description: 'Manage community programs',
    icon: 'Building2',
  },
  {
    id: 'volunteer',
    label: 'Volunteer',
    description: 'Provide direct support',
    icon: 'Users',
  },
  {
    id: 'admin',
    label: 'Admin',
    description: 'Platform administration',
    icon: 'Shield',
  },
  {
    id: 'csr',
    label: 'CSR',
    description: 'Corporate social responsibility',
    icon: 'Building',
  },
];

export const REQUEST_STATUS = [
  { id: 'open', label: 'Open', color: 'bg-green-100 text-green-800' },
  { id: 'in_progress', label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
  { id: 'completed', label: 'Completed', color: 'bg-gray-100 text-gray-800' },
  { id: 'cancelled', label: 'Cancelled', color: 'bg-red-100 text-red-800' },
];

export const DONATION_STATUS = [
  { id: 'pending', label: 'Pending' },
  { id: 'completed', label: 'Completed' },
  { id: 'failed', label: 'Failed' },
];

export default {
  CATEGORIES,
  URGENCY_LEVELS,
  ROLES,
  REQUEST_STATUS,
  DONATION_STATUS,
};

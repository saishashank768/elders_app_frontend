import { RequestCard } from '../RequestCard';

export default {
  title: 'Components/RequestCard',
  component: RequestCard,
};

const mockRequest = {
  id: 1,
  title: 'Need help with groceries',
  description: 'Elderly person needs weekly groceries delivered',
  category: 'groceries',
  urgency: 'medium',
  status: 'open',
  is_live: true,
  image: 'https://images.unsplash.com/photo-1552821206-bcc6dcb360ad?w=400&h=300&fit=crop',
  location: 'Bangalore, Karnataka',
  contact_name: 'Rajesh Kumar',
  contact_phone: '+91 98765 43210',
  date_created: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
};

export const Default = {
  args: {
    request: mockRequest,
  },
};

export const HighUrgency = {
  args: {
    request: {
      ...mockRequest,
      urgency: 'critical',
      title: 'Blood donation needed urgently',
      category: 'blood',
    },
  },
};

export const Offline = {
  args: {
    request: {
      ...mockRequest,
      is_live: false,
    },
  },
};

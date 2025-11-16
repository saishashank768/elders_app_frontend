import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { RequestCard } from '@components/RequestCard';

const mockRequest = {
  id: 1,
  title: 'Test Request',
  description: 'Test description',
  category: 'groceries',
  urgency: 'medium',
  image: 'https://via.placeholder.com/400x300',
  location: 'Bangalore, India',
  date_created: new Date().toISOString(),
  is_live: true,
};

describe('RequestCard', () => {
  it('renders request title', () => {
    render(
      <MemoryRouter>
        <RequestCard request={mockRequest} />
      </MemoryRouter>
    );
    expect(screen.getByText(mockRequest.title)).toBeInTheDocument();
  });

  it('renders location', () => {
    render(
      <MemoryRouter>
        <RequestCard request={mockRequest} />
      </MemoryRouter>
    );
    expect(screen.getByText(mockRequest.location)).toBeInTheDocument();
  });

  it('displays live badge when is_live is true', () => {
    render(
      <MemoryRouter>
        <RequestCard request={mockRequest} />
      </MemoryRouter>
    );
    expect(screen.getByText('Live')).toBeInTheDocument();
  });

  it('displays urgency level', () => {
    render(
      <MemoryRouter>
        <RequestCard request={mockRequest} />
      </MemoryRouter>
    );
    const urgencyText = mockRequest.urgency.charAt(0).toUpperCase() + mockRequest.urgency.slice(1);
    expect(screen.getByText(urgencyText)).toBeInTheDocument();
  });

  it('renders Offer Help button', () => {
    render(
      <MemoryRouter>
        <RequestCard request={mockRequest} />
      </MemoryRouter>
    );
    expect(screen.getByText('Offer Help')).toBeInTheDocument();
  });

  it('has accessible link to request detail', () => {
    render(
      <MemoryRouter>
        <RequestCard request={mockRequest} />
      </MemoryRouter>
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', `/request/${mockRequest.id}`);
  });
});

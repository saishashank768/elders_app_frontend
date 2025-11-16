import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OTPLogin } from '@components/OTPLogin';
import * as authService from '@services/authService';

vi.mock('@services/authService');

describe('OTPLogin', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders phone input form initially', () => {
    render(<OTPLogin />);
    expect(screen.getByPlaceholderText('10-digit mobile number')).toBeInTheDocument();
  });

  it('validates phone number format', async () => {
    const user = userEvent.setup();
    render(<OTPLogin />);

    const input = screen.getByPlaceholderText('10-digit mobile number');
    await user.type(input, '123');

    const button = screen.getByRole('button', { name: /Send OTP/i });
    expect(button).toBeDisabled();
  });

  it('enables send button with valid 10-digit phone', async () => {
    const user = userEvent.setup();
    render(<OTPLogin />);

    const input = screen.getByPlaceholderText('10-digit mobile number');
    await user.type(input, '9876543210');

    const button = screen.getByRole('button', { name: /Send OTP/i });
    expect(button).not.toBeDisabled();
  });

  it('calls sendOTP on form submit', async () => {
    const user = userEvent.setup();
    authService.sendOTP.mockResolvedValue({ otp_token: 'test_token' });

    render(<OTPLogin />);

    const input = screen.getByPlaceholderText('10-digit mobile number');
    await user.type(input, '9876543210');

    const button = screen.getByRole('button', { name: /Send OTP/i });
    await user.click(button);

    await waitFor(() => {
      expect(authService.sendOTP).toHaveBeenCalledWith('9876543210');
    });
  });

  it('shows OTP input after successful send', async () => {
    const user = userEvent.setup();
    authService.sendOTP.mockResolvedValue({ otp_token: 'test_token' });

    render(<OTPLogin />);

    const input = screen.getByPlaceholderText('10-digit mobile number');
    await user.type(input, '9876543210');

    const button = screen.getByRole('button', { name: /Send OTP/i });
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByPlaceholderText('000000')).toBeInTheDocument();
    });
  });

  it('handles OTP verification', async () => {
    const user = userEvent.setup();
    authService.sendOTP.mockResolvedValue({ otp_token: 'test_token' });
    authService.verifyOTP.mockResolvedValue({ access_token: 'test_access_token' });

    render(<OTPLogin />);

    // Send OTP
    const phoneInput = screen.getByPlaceholderText('10-digit mobile number');
    await user.type(phoneInput, '9876543210');
    await user.click(screen.getByRole('button', { name: /Send OTP/i }));

    // Enter OTP
    await waitFor(() => {
      expect(screen.getByPlaceholderText('000000')).toBeInTheDocument();
    });

    const otpInput = screen.getByPlaceholderText('000000');
    await user.type(otpInput, '123456');

    const verifyButton = screen.getByRole('button', { name: /Verify & Login/i });
    await user.click(verifyButton);

    await waitFor(() => {
      expect(authService.verifyOTP).toHaveBeenCalled();
    });
  });
});

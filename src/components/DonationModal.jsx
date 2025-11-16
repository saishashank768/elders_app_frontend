/**
 * Donation Modal Component
 * Handles donation amount input and Razorpay integration
 */

import { Modal } from './Modal/Modal';
import { useState } from 'react';
import { Heart, Loader } from 'lucide-react';

export const DonationModal = ({ isOpen, onClose, requestId, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDonate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Mock Razorpay integration
      // In production, call backend to create order and open Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: amount * 100, // Razorpay expects amount in paise
        currency: 'INR',
        name: 'Elders Helping',
        description: `Donation for request #${requestId}`,
        handler: async (response) => {
          // Payment successful
          onSuccess?.(response);
          onClose();
        },
      };

      // In real implementation, load Razorpay script and open payment
      console.log('Razorpay options:', options);
      alert('Razorpay integration - Mock mode');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Make a Donation" size="md">
      <form onSubmit={handleDonate} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-text mb-2">
            Donation Amount (₹)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            min="1"
            step="1"
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <div className="mt-2 grid grid-cols-4 gap-2">
            {[100, 500, 1000, 5000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset.toString())}
                className="px-2 py-2 text-xs border border-primary text-primary rounded hover:bg-primary/10 transition-colors"
              >
                ₹{preset}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-text mb-2">
            Message (Optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share why you're donating (visible to recipient)"
            rows={3}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-3 border border-neutral-300 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || !amount}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-secondary to-accent text-white rounded-lg font-medium hover:shadow-subtle disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
          >
            {loading ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Heart className="w-4 h-4" />
                Donate ₹{amount || '0'}
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default DonationModal;

// src/components/OfferHelpButton.jsx
import React, { useState } from 'react';
import tasksService from '@services/tasksService'; // <- default import (fix)

export const OfferHelpButton = ({ requestId, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleOffer = async () => {
    if (!requestId) return alert('Request id missing');
    setLoading(true);
    try {
      const payload = { request: requestId, message: 'I can help' };
      await tasksService.create(payload);
      alert('Offer sent — the requester will be notified');
      onSuccess?.();
    } catch (err) {
      console.error(err.response?.data || err);
      const msg =
        err.response?.data?.detail ||
        (err.response?.data && JSON.stringify(err.response.data)) ||
        err.message ||
        'Failed to send offer';
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleOffer}
      disabled={loading}
      className="w-full py-3 bg-gradient-to-r from-secondary to-accent text-white rounded-lg font-medium hover:shadow-subtle disabled:opacity-50"
    >
      {loading ? 'Sending...' : 'Offer Help'}
    </button>
  );
};

export default OfferHelpButton;

// src/pages/RequestDetailPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import requestService from "@services/requestService";
import OfferHelpButton from '@components/OfferHelpButton';

export const RequestDetailPage = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const resp = await requestsService.get(id);
        setRequest(resp.data);
      } catch (err) {
        console.error(err.response?.data || err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="py-12 text-center">Loading...</div>;
  if (!request) return <div className="py-12 text-center">Request not found</div>;

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-lg overflow-hidden mb-6 h-96 bg-neutral-200">
            <img src={request.images?.[0] || request.image || ''} alt={request.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <div className="absolute top-4 left-4 flex gap-2">
              {request.is_live && <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-500 text-white text-sm font-semibold rounded-full">Live</span>}
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full">{request.urgency || request.priority}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-3xl font-poppins font-bold text-text mb-2">{request.title}</h1>
                <p className="text-text-light">{request.category} • Posted {new Date(request.created_at || request.date_created).toLocaleString()}</p>
              </div>

              <div className="bg-white rounded-lg p-6 border border-neutral-200">
                <h2 className="font-poppins font-bold text-lg text-text mb-3">Description</h2>
                <p className="text-text-light leading-relaxed">{request.description || request.summary}</p>
              </div>

              <div className="bg-white rounded-lg p-6 border border-neutral-200">
                <h2 className="font-poppins font-bold text-lg text-text mb-4">Pledges ({request.pledges?.length ?? 0})</h2>
                <div className="space-y-3">
                  {(request.pledges || []).map((pledge) => (
                    <div key={pledge.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                      <div>
                        <p className="font-medium text-text">{pledge.donor_name}</p>
                        {pledge.amount && <p className="text-sm text-secondary">Donated ₹{pledge.amount}</p>}
                      </div>
                      <span className={`px-2 py-1 text-xs rounded font-medium ${pledge.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{pledge.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-neutral-200 sticky top-24">
                <h3 className="font-poppins font-bold text-lg text-text mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div><p className="text-xs uppercase font-semibold text-text-light mb-1">Name</p><p className="font-medium text-text">{request.contact_name || request.requested_by?.name}</p></div>
                  <div><p className="text-xs uppercase font-semibold text-text-light mb-1">Phone</p><p className="font-medium text-text">{request.contact_phone || request.requested_by?.phone || 'Hidden'}</p></div>

                  <div className="space-y-3 pt-4 border-t border-neutral-200">
                    <OfferHelpButton requestId={request.id} onSuccess={() => window.location.reload()} />
                    <button className="w-full flex items-center justify-center gap-2 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/5 transition-all">
                      Send Message
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border border-neutral-200">
                <h3 className="font-poppins font-bold text-lg text-text mb-4">Similar Requests</h3>
                <div className="space-y-3">
                  { (request.similar_requests || []).slice(0,3).map((s) => (
                    <div key={s.id} className="p-3 border border-neutral-200 rounded-lg hover:shadow-card transition-all cursor-pointer">
                      <p className="font-medium text-sm text-text">{s.title}</p>
                      <p className="text-xs text-text-light">{s.distance || '—'}</p>
                    </div>
                  )) }
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RequestDetailPage;

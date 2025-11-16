import { useState } from 'react';
import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import { MapPin, Phone, MessageCircle, Share2, Heart } from 'lucide-react';

export const RequestDetailPage = () => {
  const [liked, setLiked] = useState(false);

  // Mock data
  const request = {
    id: 1,
    title: 'Need help with groceries',
    description: 'Elderly person needs weekly groceries delivered. Items include fresh vegetables, milk, bread, and other essentials.',
    category: 'Groceries',
    urgency: 'medium',
    status: 'open',
    is_live: true,
    image: 'https://images.unsplash.com/photo-1552821206-bcc6dcb360ad?w=800&h=500&fit=crop',
    location: 'Bangalore, Karnataka',
    location_details: 'Koramangala area, near KFC',
    contact_name: 'Rajesh Kumar',
    contact_phone: '+91 98765 43210',
    contact_email: 'rajesh@example.com',
    quantity: 10,
    date_created: '2024-01-15T10:30:00Z',
    pledges: [
      { id: 1, donor_name: 'John Doe', amount: 500, status: 'completed', date: '2024-01-15' },
      { id: 2, donor_name: 'Jane Smith', status: 'pledged', date: '2024-01-16' },
    ],
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Image & Actions */}
          <div className="relative rounded-lg overflow-hidden mb-6 h-96 bg-neutral-200">
            <img src={request.image} alt={request.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
              {request.is_live && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-500 text-white text-sm font-semibold rounded-full">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  Live
                </span>
              )}
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full">
                {request.urgency}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={() => setLiked(!liked)}
                className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
              >
                <Heart className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
              </button>
              <button className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div>
                <h1 className="text-3xl font-poppins font-bold text-text mb-2">{request.title}</h1>
                <p className="text-text-light">{request.category} • Posted 2 hours ago</p>
              </div>

              {/* Description */}
              <div className="bg-white rounded-lg p-6 border border-neutral-200">
                <h2 className="font-poppins font-bold text-lg text-text mb-3">Description</h2>
                <p className="text-text-light leading-relaxed">{request.description}</p>
                <div className="mt-4 pt-4 border-t border-neutral-200">
                  <p className="text-sm text-text-light">
                    <span className="font-medium text-text">Quantity needed:</span> {request.quantity}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="bg-white rounded-lg p-6 border border-neutral-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium text-text">{request.location}</h3>
                    <p className="text-sm text-text-light">{request.location_details}</p>
                  </div>
                </div>
              </div>

              {/* Pledges */}
              <div className="bg-white rounded-lg p-6 border border-neutral-200">
                <h2 className="font-poppins font-bold text-lg text-text mb-4">Pledges ({request.pledges.length})</h2>
                <div className="space-y-3">
                  {request.pledges.map((pledge) => (
                    <div key={pledge.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                      <div>
                        <p className="font-medium text-text">{pledge.donor_name}</p>
                        {pledge.amount && (
                          <p className="text-sm text-secondary">Donated ₹{pledge.amount}</p>
                        )}
                      </div>
                      <span className={`px-2 py-1 text-xs rounded font-medium ${
                        pledge.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {pledge.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <div className="bg-white rounded-lg p-6 border border-neutral-200 sticky top-24">
                <h3 className="font-poppins font-bold text-lg text-text mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs uppercase font-semibold text-text-light mb-1">Name</p>
                    <p className="font-medium text-text">{request.contact_name}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase font-semibold text-text-light mb-1">Phone</p>
                    <p className="font-medium text-text">XXXXXXXX10</p>
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-3 pt-4 border-t border-neutral-200">
                    <button className="w-full py-3 bg-gradient-to-r from-secondary to-accent text-white rounded-lg font-medium hover:shadow-subtle transition-all">
                      Offer Help
                    </button>
                    <button className="w-full flex items-center justify-center gap-2 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/5 transition-all">
                      <MessageCircle className="w-4 h-4" />
                      Send Message
                    </button>
                  </div>
                </div>
              </div>

              {/* Similar Requests */}
              <div className="bg-white rounded-lg p-6 border border-neutral-200">
                <h3 className="font-poppins font-bold text-lg text-text mb-4">Similar Requests</h3>
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="p-3 border border-neutral-200 rounded-lg hover:shadow-card transition-all cursor-pointer">
                      <p className="font-medium text-sm text-text">Other grocery request</p>
                      <p className="text-xs text-text-light">5km away</p>
                    </div>
                  ))}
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

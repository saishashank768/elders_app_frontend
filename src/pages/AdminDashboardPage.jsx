import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import { Users, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

export const AdminDashboardPage = () => {
  const requests = [
    { id: 1, title: 'Grocery Help', status: 'pending', date: '2024-01-20' },
    { id: 2, title: 'Blood Donation', status: 'pending', date: '2024-01-20' },
  ];

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-poppins font-bold text-primary">Admin Dashboard</h1>
          <p className="text-text-light">Platform overview and moderation</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-light text-sm">Total Donations</p>
                <p className="text-2xl font-bold text-primary">₹125K</p>
              </div>
              <TrendingUp className="w-8 h-8 text-primary/20" />
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-light text-sm">Active Users</p>
                <p className="text-2xl font-bold text-secondary">892</p>
              </div>
              <Users className="w-8 h-8 text-secondary/20" />
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-light text-sm">Open Requests</p>
                <p className="text-2xl font-bold text-accent">45</p>
              </div>
              <AlertCircle className="w-8 h-8 text-accent/20" />
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-light text-sm">Fulfilled</p>
                <p className="text-2xl font-bold text-green-600">189</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600/20" />
            </div>
          </div>
        </div>

        {/* Pending Moderation */}
        <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-6">
          <h2 className="text-xl font-poppins font-bold text-text mb-4">Pending Moderation</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Title</th>
                  <th className="px-6 py-3 text-left font-semibold">Date</th>
                  <th className="px-6 py-3 text-left font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr key={req.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                    <td className="px-6 py-4">{req.title}</td>
                    <td className="px-6 py-4 text-text-light">{req.date}</td>
                    <td className="px-6 py-4 space-x-2">
                      <button className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded hover:bg-green-200 transition-colors">
                        Approve
                      </button>
                      <button className="px-3 py-1 bg-red-100 text-red-800 text-xs rounded hover:bg-red-200 transition-colors">
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboardPage;

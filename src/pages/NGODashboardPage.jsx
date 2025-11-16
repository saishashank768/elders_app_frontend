import { useState } from 'react';
import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import { Download, Filter, Plus } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockDashboardStats } from '@mocks/mockData';

export const NGODashboardPage = () => {
  const [activeTab, setActiveTab] = useState('requests');

  const requests = [
    { id: 1, title: 'Grocery Help', category: 'Groceries', status: 'active', pledges: 3 },
    { id: 2, title: 'Blood Donation', category: 'Blood', status: 'fulfilled', pledges: 1 },
    { id: 3, title: 'Medicine Delivery', category: 'Medicine', status: 'active', pledges: 0 },
  ];

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-poppins font-bold text-primary">NGO Dashboard</h1>
            <p className="text-text-light">Manage your organization's requests and impact</p>
          </div>
          <button className="px-4 py-2 bg-primary text-white rounded-lg flex items-center gap-2 hover:bg-primary-700 transition-colors">
            <Plus className="w-4 h-4" />
            New Request
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-neutral-200">
          {['requests', 'donations', 'reports'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-medium capitalize border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-light hover:text-text'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'requests' && (
          <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-4 border-b border-neutral-200">
              <div className="flex gap-2">
                <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <span className="text-sm">Filter</span>
                </button>
              </div>
              <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                <span className="text-sm">Export CSV</span>
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-neutral-50 border-b border-neutral-200">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-text">Title</th>
                    <th className="px-6 py-3 text-left font-semibold text-text">Category</th>
                    <th className="px-6 py-3 text-left font-semibold text-text">Status</th>
                    <th className="px-6 py-3 text-left font-semibold text-text">Pledges</th>
                    <th className="px-6 py-3 text-left font-semibold text-text">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id} className="border-b border-neutral-200 hover:bg-neutral-50 transition-colors">
                      <td className="px-6 py-4">{request.title}</td>
                      <td className="px-6 py-4">{request.category}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                          request.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">{request.pledges}</td>
                      <td className="px-6 py-4 space-x-2">
                        <button className="text-primary hover:underline text-xs">Edit</button>
                        <button className="text-red-600 hover:underline text-xs">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'donations' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-6">
              <h3 className="font-poppins font-bold text-lg text-text mb-4">Monthly Donations</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockDashboardStats.monthly_donations}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="amount" stroke="#0F4C81" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-6">
              <h3 className="font-poppins font-bold text-lg text-text mb-4">Requests by Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockDashboardStats.request_by_category}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0FB5A1" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-6">
            <h3 className="font-poppins font-bold text-lg text-text mb-4">Reports</h3>
            <p className="text-text-light">Generate and download detailed reports of your organization's impact.</p>
            <div className="mt-6 space-y-2">
              <button className="w-full p-3 border border-neutral-300 rounded-lg text-left hover:bg-neutral-50 transition-colors">
                Monthly Impact Report
              </button>
              <button className="w-full p-3 border border-neutral-300 rounded-lg text-left hover:bg-neutral-50 transition-colors">
                Donor Summary
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default NGODashboardPage;

import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockDashboardStats } from '@mocks/mockData';

export const CSRPage = () => {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-poppins font-bold text-primary">CSR Dashboard</h1>
          <p className="text-text-light">Corporate social responsibility impact metrics</p>
        </div>

        {/* Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <p className="text-text-light text-sm mb-1">Total Elders Helped</p>
            <p className="text-3xl font-bold text-primary">5.2K</p>
            <p className="text-xs text-text-lighter mt-2">+15% from last month</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <p className="text-text-light text-sm mb-1">CSR Funds Utilized</p>
            <p className="text-3xl font-bold text-secondary">₹45.6L</p>
            <p className="text-xs text-text-lighter mt-2">68% of allocated budget</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <p className="text-text-light text-sm mb-1">Impact Score</p>
            <p className="text-3xl font-bold text-accent">8.5/10</p>
            <p className="text-xs text-text-lighter mt-2">Excellent performance</p>
          </div>
        </div>

        {/* City-wise Impact */}
        <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-6">
          <h2 className="text-xl font-poppins font-bold text-text mb-4">City-wise Impact</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockDashboardStats.monthly_donations}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#0FB5A1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Export Button */}
        <div className="mt-6">
          <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
            Export Monthly PDF Report
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CSRPage;

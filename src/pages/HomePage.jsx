import { useState, useEffect } from 'react';
import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import { SearchBar } from '@components/SearchBar';
import { CategoryChips } from '@components/CategoryChips';
import { RequestGrid } from '@components/RequestGrid';
import { FloatingActionButton } from '@components/FloatingActionButton';
import { mockRequests } from '@mocks/mockData';
import { TrendingUp, Users, Heart } from 'lucide-react';

export const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Simulate API fetch delay
    setTimeout(() => {
      let filtered = mockRequests;

      if (selectedCategory) {
        filtered = filtered.filter((r) => r.category === selectedCategory);
      }

      if (searchQuery) {
        filtered = filtered.filter(
          (r) =>
            r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.location.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      setRequests(filtered);
      setLoading(false);
    }, 300);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-b border-neutral-200 py-8 md:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-2">
            Help Elderly in Your Community
          </h1>
          <p className="text-text-light text-lg mb-6">
            Browse requests from seniors who need support and make a difference today
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 text-center shadow-card">
              <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-text">234</p>
              <p className="text-sm text-text-light">Active Requests</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-card">
              <Heart className="w-6 h-6 text-secondary mx-auto mb-2" />
              <p className="text-2xl font-bold text-text">5.2K</p>
              <p className="text-sm text-text-light">Lives Helped</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-card">
              <Users className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-text">892</p>
              <p className="text-sm text-text-light">Volunteers</p>
            </div>
          </div>

          {/* Search */}
          <SearchBar onSearch={setSearchQuery} />
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-poppins font-bold text-text mb-4">Categories</h2>
          <CategoryChips selected={selectedCategory} onChange={setSelectedCategory} />
        </div>

        {/* Results Header */}
        <div className="mb-6">
          <h2 className="text-lg font-poppins font-bold text-text">
            {selectedCategory ? `${selectedCategory} Requests` : 'All Requests'}
          </h2>
          <p className="text-sm text-text-light">
            {requests.length} request{requests.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Request Grid */}
        <RequestGrid requests={requests} loading={loading} />

        {/* Load More Button */}
        {requests.length > 0 && (
          <div className="flex justify-center mt-8">
            <button className="px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/5 transition-colors">
              Load More
            </button>
          </div>
        )}
      </main>

      <FloatingActionButton />
      <Footer />
    </div>
  );
};

export default HomePage;

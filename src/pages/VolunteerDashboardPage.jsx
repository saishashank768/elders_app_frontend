import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import { Calendar, Users, MapPin } from 'lucide-react';

export const VolunteerDashboardPage = () => {
  const upcomingVisits = [
    {
      id: 1,
      name: 'Grocery Delivery - Mrs. Sharma',
      date: '2024-01-20',
      time: '10:00 AM',
      location: 'Koramangala, Bangalore',
    },
    {
      id: 2,
      name: 'Medical Assistance - Mr. Kumar',
      date: '2024-01-21',
      time: '2:00 PM',
      location: 'Whitefield, Bangalore',
    },
  ];

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-poppins font-bold text-primary">Volunteer Dashboard</h1>
          <p className="text-text-light">Manage your volunteer activities and schedule</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <p className="text-text-light text-sm mb-1">Visits Completed</p>
            <p className="text-3xl font-bold text-primary">24</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <p className="text-text-light text-sm mb-1">Hours Volunteered</p>
            <p className="text-3xl font-bold text-secondary">96</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-card border border-neutral-200">
            <p className="text-text-light text-sm mb-1">Rating</p>
            <p className="text-3xl font-bold text-accent">4.9</p>
          </div>
        </div>

        {/* Upcoming Visits */}
        <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-6">
          <h2 className="text-xl font-poppins font-bold text-text mb-4">Upcoming Visits</h2>
          <div className="space-y-4">
            {upcomingVisits.map((visit) => (
              <div key={visit.id} className="p-4 border border-neutral-200 rounded-lg hover:shadow-card transition-all">
                <h3 className="font-medium text-text mb-3">{visit.name}</h3>
                <div className="space-y-2 text-sm text-text-light">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{visit.date} at {visit.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{visit.location}</span>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-700 transition-colors">
                    Accept
                  </button>
                  <button className="flex-1 py-2 border border-primary text-primary text-sm rounded-lg hover:bg-primary/5 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VolunteerDashboardPage;

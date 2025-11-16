import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';

export const ProfilePage = () => {
  const user = {
    name: 'John Donor',
    email: 'john@example.com',
    phone: '+91 98765 43210',
    role: 'donor',
    city: 'Bangalore',
    state: 'Karnataka',
    profile_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-poppins font-bold text-primary mb-8">My Profile</h1>

          {/* Profile Card */}
          <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-8">
            {/* Profile Image */}
            <div className="flex justify-center mb-6">
              <img
                src={user.profile_image}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>

            {/* Profile Info */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-text-light mb-1 block">Name</label>
                  <p className="text-lg text-text font-medium">{user.name}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-text-light mb-1 block">Email</label>
                  <p className="text-lg text-text font-medium">{user.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-text-light mb-1 block">Phone</label>
                  <p className="text-lg text-text font-medium">{user.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-text-light mb-1 block">Role</label>
                  <p className="text-lg text-text font-medium capitalize">{user.role}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-text-light mb-1 block">City</label>
                  <p className="text-lg text-text font-medium">{user.city}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-text-light mb-1 block">State</label>
                  <p className="text-lg text-text font-medium">{user.state}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-neutral-200">
                <button className="flex-1 px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
                  Edit Profile
                </button>
                <button className="flex-1 px-4 py-3 border border-neutral-300 text-text rounded-lg font-medium hover:bg-neutral-50 transition-colors">
                  Change Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProfilePage;

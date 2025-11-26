// src/pages/ProfilePage.jsx
import React, { useState } from 'react';
import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import documentsService from '@services/documentsService'; // <- default import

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

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert('Select a file');
    const form = new FormData();
    form.append('file', file);
    form.append('doc_type', 'id_proof'); // adjust per backend
    try {
      setUploading(true);
      const resp = await documentsService.upload(form);
      alert('Uploaded successfully');
      // refresh profile or documents list as needed
    } catch (err) {
      console.error(err.response?.data || err);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-poppins font-bold text-primary mb-8">My Profile</h1>

          {/* Profile Card */}
          <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-8">
            <div className="flex justify-center mb-6">
              <img
                src={user.profile_image}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="space-y-6">
              {/* existing fields kept as-is */}
              <div>
                <input type="file" onChange={(e) => setFile(e.target.files?.[0])} />
                <button onClick={handleUpload} disabled={uploading} className="ml-3 px-4 py-2 bg-primary text-white rounded">
                  {uploading ? 'Uploading...' : 'Upload Document'}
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

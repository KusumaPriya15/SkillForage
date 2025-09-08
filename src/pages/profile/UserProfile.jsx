import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import profileService from '../../services/profileService';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Loading from '../../components/common/Loading';

const UserProfile = () => {
  const { user } = useAuth();
  const { success, error } = useNotification();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    bio: '',
    phone: '',
    location: ''
  });
  const [profilePicture, setProfilePicture] = useState(null);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setIsLoading(true);
      const data = await profileService.getUserProfile();
      setProfile(data);
      setFormData({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        email: data.email || '',
        bio: data.bio || '',
        phone: data.phone || '',
        location: data.location || ''
      });
    } catch (err) {
      error('Failed to load profile data');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfilePicture(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await profileService.updateProfile(formData);
      
      // Upload profile picture if selected
      if (profilePicture) {
        await profileService.uploadProfilePicture(profilePicture);
      }
      
      await fetchUserProfile();
      setIsEditing(false);
      success('Profile updated successfully');
    } catch (err) {
      error('Failed to update profile');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading && !profile) {
    return <Loading fullScreen text="Loading profile..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">User Profile</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1">
          <Card>
            <div className="flex flex-col items-center p-4">
              <div className="relative">
                <img 
                  src={profile?.profilePicture || 'https://via.placeholder.com/150'} 
                  alt="Profile" 
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
                />
                {isEditing && (
                  <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </label>
                )}
              </div>
              <h2 className="text-xl font-semibold mt-4">{profile?.firstName} {profile?.lastName}</h2>
              <p className="text-gray-600">{profile?.email}</p>
              <p className="text-gray-500 mt-2 capitalize">{profile?.role}</p>
              
              {!isEditing && (
                <Button 
                  type="primary" 
                  className="mt-4 w-full"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </Card>
          
          {/* Additional Info Card */}
          <Card className="mt-6">
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-4">Account Information</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Member Since</p>
                  <p>{new Date(profile?.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Last Login</p>
                  <p>{new Date(profile?.lastLogin || Date.now()).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Account Status</p>
                  <p className="capitalize">{profile?.status || 'Active'}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Profile Form */}
        <div className="md:col-span-2">
          <Card>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-4">
                {isEditing ? 'Edit Profile' : 'Profile Details'}
              </h3>
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <Input
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    required
                  />
                  <Input
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    required
                  />
                </div>
                
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={true} // Email cannot be changed
                  className="mb-4"
                  required
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <Input
                    label="Phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                  <Input
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    rows="4"
                    value={formData.bio}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                {isEditing && (
                  <div className="flex justify-end space-x-3">
                    <Button 
                      type="secondary" 
                      onClick={() => {
                        setIsEditing(false);
                        // Reset form data to original profile
                        setFormData({
                          firstName: profile.firstName || '',
                          lastName: profile.lastName || '',
                          email: profile.email || '',
                          bio: profile.bio || '',
                          phone: profile.phone || '',
                          location: profile.location || ''
                        });
                        setProfilePicture(null);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="primary" submit isLoading={isLoading}>
                      Save Changes
                    </Button>
                  </div>
                )}
              </form>
            </div>
          </Card>
          
          {/* Change Password Card */}
          <Card className="mt-6">
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-4">Change Password</h3>
              <p className="text-gray-600 mb-4">
                To change your password, click the button below. You'll be redirected to a secure page.
              </p>
              <Button type="secondary">
                Change Password
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
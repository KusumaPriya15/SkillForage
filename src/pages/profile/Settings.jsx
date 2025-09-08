import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import profileService from '../../services/profileService';

const Settings = () => {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const { success, error } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  
  // Notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    courseUpdates: true,
    quizReminders: true,
    newMessages: true,
    marketingEmails: false
  });

  // Privacy settings
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public', // public, connections, private
    showCourseProgress: true,
    showAchievements: true,
    allowDataCollection: true
  });

  // Accessibility settings
  const [accessibilitySettings, setAccessibilitySettings] = useState({
    highContrast: false,
    largerText: false,
    reducedMotion: false
  });

  useEffect(() => {
    // Fetch user settings from API
    const fetchSettings = async () => {
      try {
        setIsLoading(true);
        const userProfile = await profileService.getUserProfile();
        
        // Update settings if available in profile
        if (userProfile.settings) {
          if (userProfile.settings.notifications) {
            setNotificationSettings(userProfile.settings.notifications);
          }
          if (userProfile.settings.privacy) {
            setPrivacySettings(userProfile.settings.privacy);
          }
          if (userProfile.settings.accessibility) {
            setAccessibilitySettings(userProfile.settings.accessibility);
          }
        }
      } catch (err) {
        error('Failed to load settings');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSettings();
  }, [error]);

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handlePrivacyChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPrivacySettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAccessibilityChange = (e) => {
    const { name, checked } = e.target;
    setAccessibilitySettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const saveSettings = async () => {
    try {
      setIsLoading(true);
      
      // Combine all settings
      const settings = {
        notifications: notificationSettings,
        privacy: privacySettings,
        accessibility: accessibilitySettings
      };
      
      // Update profile with settings
      await profileService.updateProfile({ settings });
      success('Settings saved successfully');
    } catch (err) {
      error('Failed to save settings');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = () => {
    // This would typically show a confirmation dialog
    // and then call an API to delete the account
    alert('This feature would delete your account after confirmation');
  };

  if (isLoading && !notificationSettings) {
    return <Loading fullScreen text="Loading settings..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Account Settings</h1>
      
      <div className="grid grid-cols-1 gap-6">
        {/* Appearance Settings */}
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Appearance</h2>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div>
                <h3 className="font-medium">Dark Mode</h3>
                <p className="text-sm text-gray-500">Switch between light and dark theme</p>
              </div>
              <div className="relative inline-block w-12 mr-2 align-middle select-none">
                <input 
                  type="checkbox" 
                  name="darkMode" 
                  id="darkMode" 
                  checked={darkMode}
                  onChange={toggleTheme}
                  className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                />
                <label 
                  htmlFor="darkMode" 
                  className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${darkMode ? 'bg-blue-500' : 'bg-gray-300'}`}
                ></label>
              </div>
            </div>
            
            {/* Accessibility Options */}
            <div className="mt-4">
              <h3 className="font-medium mb-3">Accessibility</h3>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="highContrast"
                    name="highContrast"
                    checked={accessibilitySettings.highContrast}
                    onChange={handleAccessibilityChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="highContrast" className="ml-2 block text-sm text-gray-700">
                    High contrast mode
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="largerText"
                    name="largerText"
                    checked={accessibilitySettings.largerText}
                    onChange={handleAccessibilityChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="largerText" className="ml-2 block text-sm text-gray-700">
                    Larger text
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="reducedMotion"
                    name="reducedMotion"
                    checked={accessibilitySettings.reducedMotion}
                    onChange={handleAccessibilityChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="reducedMotion" className="ml-2 block text-sm text-gray-700">
                    Reduced motion
                  </label>
                </div>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Notification Settings */}
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Notifications</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium">Email Notifications</h3>
                  <p className="text-sm text-gray-500">Receive email notifications</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    name="emailNotifications" 
                    id="emailNotifications" 
                    checked={notificationSettings.emailNotifications}
                    onChange={handleNotificationChange}
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label 
                    htmlFor="emailNotifications" 
                    className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${notificationSettings.emailNotifications ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></label>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium">Course Updates</h3>
                  <p className="text-sm text-gray-500">Get notified about course updates</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    name="courseUpdates" 
                    id="courseUpdates" 
                    checked={notificationSettings.courseUpdates}
                    onChange={handleNotificationChange}
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label 
                    htmlFor="courseUpdates" 
                    className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${notificationSettings.courseUpdates ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></label>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium">Quiz Reminders</h3>
                  <p className="text-sm text-gray-500">Get reminders about upcoming quizzes</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    name="quizReminders" 
                    id="quizReminders" 
                    checked={notificationSettings.quizReminders}
                    onChange={handleNotificationChange}
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label 
                    htmlFor="quizReminders" 
                    className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${notificationSettings.quizReminders ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></label>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium">New Messages</h3>
                  <p className="text-sm text-gray-500">Get notified about new messages</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    name="newMessages" 
                    id="newMessages" 
                    checked={notificationSettings.newMessages}
                    onChange={handleNotificationChange}
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label 
                    htmlFor="newMessages" 
                    className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${notificationSettings.newMessages ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></label>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium">Marketing Emails</h3>
                  <p className="text-sm text-gray-500">Receive promotional emails</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    name="marketingEmails" 
                    id="marketingEmails" 
                    checked={notificationSettings.marketingEmails}
                    onChange={handleNotificationChange}
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label 
                    htmlFor="marketingEmails" 
                    className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${notificationSettings.marketingEmails ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></label>
                </div>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Privacy Settings */}
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Privacy</h2>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="profileVisibility" className="block text-sm font-medium text-gray-700 mb-1">
                  Profile Visibility
                </label>
                <select
                  id="profileVisibility"
                  name="profileVisibility"
                  value={privacySettings.profileVisibility}
                  onChange={handlePrivacyChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="public">Public - Anyone can view your profile</option>
                  <option value="connections">Connections Only - Only your connections can view your profile</option>
                  <option value="private">Private - Only you can view your profile</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium">Show Course Progress</h3>
                  <p className="text-sm text-gray-500">Allow others to see your course progress</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    name="showCourseProgress" 
                    id="showCourseProgress" 
                    checked={privacySettings.showCourseProgress}
                    onChange={handlePrivacyChange}
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label 
                    htmlFor="showCourseProgress" 
                    className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${privacySettings.showCourseProgress ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></label>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium">Show Achievements</h3>
                  <p className="text-sm text-gray-500">Display your achievements on your profile</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    name="showAchievements" 
                    id="showAchievements" 
                    checked={privacySettings.showAchievements}
                    onChange={handlePrivacyChange}
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label 
                    htmlFor="showAchievements" 
                    className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${privacySettings.showAchievements ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></label>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium">Data Collection</h3>
                  <p className="text-sm text-gray-500">Allow us to collect usage data to improve your experience</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    name="allowDataCollection" 
                    id="allowDataCollection" 
                    checked={privacySettings.allowDataCollection}
                    onChange={handlePrivacyChange}
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label 
                    htmlFor="allowDataCollection" 
                    className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${privacySettings.allowDataCollection ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></label>
                </div>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Account Actions */}
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Account Actions</h2>
            
            <div className="space-y-4">
              <div>
                <Button type="primary" onClick={saveSettings} isLoading={isLoading}>
                  Save All Settings
                </Button>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <h3 className="font-medium mb-2">Logout</h3>
                <p className="text-sm text-gray-500 mb-2">Log out of your account on this device</p>
                <Button type="secondary" onClick={logout}>
                  Logout
                </Button>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <h3 className="font-medium mb-2 text-red-600">Delete Account</h3>
                <p className="text-sm text-gray-500 mb-2">Permanently delete your account and all data</p>
                <Button type="danger" onClick={handleDeleteAccount}>
                  Delete Account
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
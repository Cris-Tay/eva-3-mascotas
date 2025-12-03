'use client';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import Notification from '@/components/UI/Notification';
import { useState } from 'react';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!user) {
    return <LoadingSpinner fullScreen />;
  }

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      setNotification({
        type: 'success',
        message: 'Logged out successfully!',
      });
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    } catch (error) {
      setNotification({
        type: 'error',
        message: 'Error logging out. Please try again.',
      });
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Settings ⚙️</h1>

      {notification && (
        <div className="mb-6">
          <Notification
            type={notification.type}
            message={notification.message}
            autoClose
            onClose={() => setNotification(null)}
          />
        </div>
      )}

      <Card className="p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Display Settings</h2>

        <div className="space-y-4">
          <div>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Dark Mode</span>
              <input
                type="checkbox"
                defaultChecked={false}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Calendar View</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="month">Month View (Default)</option>
              <option value="week">Week View</option>
              <option value="day">Day View</option>
            </select>
          </div>
        </div>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Notification Settings</h2>

        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-700">Event reminders</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-700">Email notifications</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-700">Birthday reminders</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-700">Push notifications</span>
          </label>
        </div>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Data & Privacy</h2>

        <div className="space-y-4">
          <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <p className="text-gray-700 font-medium">Export My Data</p>
            <p className="text-sm text-gray-500 mt-1">Download all your data in a portable format</p>
          </button>

          <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <p className="text-gray-700 font-medium">Privacy Policy</p>
            <p className="text-sm text-gray-500 mt-1">Read our privacy policy</p>
          </button>

          <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
            <p className="text-red-600 font-medium">Delete My Account</p>
            <p className="text-sm text-gray-500 mt-1">Permanently delete your account and all data</p>
          </button>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Account</h2>

        <p className="text-gray-600 mb-6">
          Are you sure you want to log out? You'll need to log in again to access your calendar and pets.
        </p>

        <Button
          variant="danger"
          fullWidth
          onClick={handleLogout}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? 'Logging out...' : 'Logout'}
        </Button>
      </Card>
    </div>
  );
}

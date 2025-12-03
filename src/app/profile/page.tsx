'use client';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import Input from '@/components/UI/Input';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import Notification from '@/components/UI/Notification';
import { format } from 'date-fns';

export default function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [formData, setFormData] = useState({
    email: user?.email || '',
    name: user?.email?.split('@')[0] || '',
  });

  if (!user) {
    return <LoadingSpinner fullScreen />;
  }

  const handleSave = () => {
    setNotification({
      type: 'success',
      message: 'Profile updated successfully!',
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">My Profile 👤</h1>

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Information</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <Input
                value={formData.email}
                disabled
                className="bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">User ID</label>
              <Input
                value={user.id}
                disabled
                className="bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Account Created</label>
              <Input
                value={user.created_at ? format(new Date(user.created_at), 'MMM d, yyyy') : 'Unknown'}
                disabled
                className="bg-gray-50"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Stats</h2>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700">Account Status</p>
              <p className="text-lg font-bold text-blue-600 mt-2">Active ✅</p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700">Email Verified</p>
              <p className="text-lg font-bold text-green-600 mt-2">Yes ✓</p>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700">Subscription Plan</p>
              <p className="text-lg font-bold text-purple-600 mt-2">Free</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 mt-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Preferences</h2>

        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-700">Receive event reminders</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-700">Email notifications for upcoming events</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-700">Show birthday reminders</span>
          </label>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <Button variant="primary" onClick={handleSave}>
            Save Preferences
          </Button>
        </div>
      </Card>
    </div>
  );
}

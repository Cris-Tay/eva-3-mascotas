'use client';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/UI/Button';
import { useRouter } from 'next/navigation';
import { IoArrowForward } from 'react-icons/io5';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="text-center">
          <div className="text-6xl mb-4">🐾</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome back!</h1>
          <p className="text-gray-600 mb-8">You are logged in as {user.email}</p>
          <Button variant="primary" onClick={() => router.push('/dashboard')}>
            Go to Dashboard <IoArrowForward className="ml-2 inline" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="text-6xl mb-6">🐾</div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Pet Calendar</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Organize your pet's events, appointments, and reminders in one beautiful calendar. Never miss an important date again!
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="primary" size="lg" onClick={() => router.push('/login')}>
              Sign In
            </Button>
            <Button variant="secondary" size="lg" onClick={() => router.push('/register')}>
              Create Account
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Calendar</h3>
            <p className="text-gray-600">
              View your pet events in month, week, or day view. Easily see all appointments at a glance.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">🔔</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Reminders</h3>
            <p className="text-gray-600">
              Get notified about upcoming events so you never miss a vet appointment or feeding time.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Multiple Pets</h3>
            <p className="text-gray-600">
              Manage events for all your pets in one place. Keep track of different schedules easily.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Features</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✅ Create and manage events for each pet</li>
              <li>✅ Filter events by type, pet, and priority</li>
              <li>✅ Mark events as completed</li>
              <li>✅ Set custom reminders</li>
              <li>✅ View upcoming events dashboard</li>
              <li>✅ Mobile-friendly design</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Event Types</h3>
            <ul className="space-y-2 text-gray-700">
              <li>💉 Vaccinations</li>
              <li>🏥 Vet Checkups</li>
              <li>✂️ Grooming</li>
              <li>🍖 Feeding Schedule</li>
              <li>🎾 Training Sessions</li>
              <li>🎪 Playtime</li>
              <li>💊 Medications</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 bg-blue-600 rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to organize your pet's life?</h2>
          <p className="text-lg mb-8 opacity-90">
            Sign up today and get started with your pet calendar. It's free!
          </p>
          <Button variant="primary" size="lg" onClick={() => router.push('/register')}>
            Get Started Now <IoArrowForward className="ml-2 inline" />
          </Button>
        </div>
      </div>
    </div>
  );
}

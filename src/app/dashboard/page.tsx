'use client';
import { useAuth } from '@/hooks/useAuth';
import { usePets } from '@/hooks/usePets';
import { useEvents } from '@/hooks/useEvents';
import Link from 'next/link';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import EventList from '@/components/events/EventList';
import { format, differenceInDays, parseISO } from 'date-fns';
import { IoPaw, IoCalendar, IoAdd } from 'react-icons/io5';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user } = useAuth();
  const { pets, loading: petsLoading } = usePets();
  const { events, loading: eventsLoading, updateEvent, deleteEvent } = useEvents({ showCompleted: false });
  const router = useRouter();

  const petMap = new Map(pets.map((pet) => [pet.id, pet.name]));

  const upcomingEvents = events
    .filter((e) => !e.completed)
    .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
    .slice(0, 5);

  const handleEventToggleCompletion = async (event: any) => {
    try {
      await updateEvent(event.id, { completed: !event.completed });
    } catch (error) {
      console.error('Error updating event:', error);
    }
  };

  const handleEventEdit = (event: any) => {
    router.push(`/events/create?edit=${event.id}`);
  };

  const handleEventDelete = async (eventId: string) => {
    try {
      await deleteEvent(eventId);
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  if (petsLoading || eventsLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome, {user?.email?.split('@')[0] || 'User'}! 🐾
        </h1>
        <p className="text-gray-600">Here's an overview of your pets and upcoming events</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Pets</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{pets.length}</p>
            </div>
            <div className="text-4xl">🐾</div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Upcoming Events</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{upcomingEvents.length}</p>
            </div>
            <div className="text-4xl">📅</div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Completed Events</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {events.filter((e) => e.completed).length}
              </p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Upcoming Events</h2>
            <Button variant="primary" size="sm" onClick={() => router.push('/events/create')}>
              <IoAdd className="mr-2" /> New Event
            </Button>
          </div>

          {upcomingEvents.length > 0 ? (
            <EventList
              events={upcomingEvents}
              petMap={petMap}
              onEventToggleCompletion={handleEventToggleCompletion}
              onEventEdit={handleEventEdit}
              onEventDelete={handleEventDelete}
            />
          ) : (
            <Card className="p-8 text-center">
              <p className="text-gray-600 text-lg">No upcoming events</p>
              <Button
                variant="primary"
                className="mt-4"
                onClick={() => router.push('/events/create')}
              >
                Create your first event
              </Button>
            </Card>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Pets</h2>
          {pets.length > 0 ? (
            <div className="space-y-3">
              {pets.map((pet) => (
                <Card key={pet.id} hoverable className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{pet.name}</p>
                      <p className="text-sm text-gray-600 capitalize">{pet.type}</p>
                      {pet.birth_date && (
                        <p className="text-xs text-gray-500 mt-1">
                          Born: {format(parseISO(pet.birth_date), 'MMM d, yyyy')}
                        </p>
                      )}
                    </div>
                    <div className="text-2xl flex-shrink-0">🐾</div>
                  </div>
                </Card>
              ))}
              <Button
                variant="secondary"
                fullWidth
                onClick={() => router.push('/pets')}
              >
                View all pets
              </Button>
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-gray-600 text-sm">No pets yet</p>
              <Button
                variant="primary"
                className="mt-4"
                onClick={() => router.push('/pets')}
              >
                Add your first pet
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

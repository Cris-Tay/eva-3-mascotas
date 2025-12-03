'use client';
import { useSearchParams } from 'next/navigation';
import { usePets } from '@/hooks/usePets';
import { useEvents } from '@/hooks/useEvents';
import { useState, useMemo } from 'react';
import CalendarView from '@/components/Calendar/CalendarView';
import EventFilters from '@/components/events/EventFilters';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import Button from '@/components/UI/Button';
import { IoAdd } from 'react-icons/io5';
import { useRouter } from 'next/navigation';

export default function CalendarPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const petFilter = searchParams.get('pet');

  const { pets, loading: petsLoading } = usePets();
  const [filters, setFilters] = useState({
    petIds: petFilter ? [petFilter] : [],
  });

  const { events, loading: eventsLoading, updateEvent, deleteEvent } = useEvents(filters);

  const petMap = new Map(pets.map((pet) => [pet.id, pet.name]));

  const handleFiltersChange = (newFilters: any) => {
    setFilters(newFilters);
  };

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Calendar 📅</h1>
        <Button variant="primary" onClick={() => router.push('/events/create')}>
          <IoAdd className="mr-2" /> New Event
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <EventFilters
            pets={pets}
            onFiltersChange={handleFiltersChange}
          />
        </div>

        <div className="lg:col-span-3">
          <CalendarView
            events={events}
            petMap={petMap}
            loading={eventsLoading}
            onEventToggleCompletion={handleEventToggleCompletion}
            onEventEdit={handleEventEdit}
            onEventDelete={handleEventDelete}
          />
        </div>
      </div>
    </div>
  );
}

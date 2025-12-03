'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { usePets } from '@/hooks/usePets';
import { useEvents } from '@/hooks/useEvents';
import { useState, useEffect } from 'react';
import EventForm from '@/components/events/EventForm';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import Notification from '@/components/UI/Notification';
import { Event } from '@/types/index';

export default function CreateEventPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('edit');

  const { pets, loading: petsLoading } = usePets();
  const { events, loading: eventsLoading, createEvent, updateEvent } = useEvents();
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  useEffect(() => {
    if (editId && events.length > 0) {
      const event = events.find((e) => e.id === editId);
      if (event) {
        setEditingEvent(event);
      }
    }
  }, [editId, events]);

  const handleSubmit = async (formData: any) => {
    try {
      setLoading(true);

      if (editingEvent) {
        await updateEvent(editingEvent.id, formData);
        setNotification({
          type: 'success',
          message: 'Event updated successfully!',
        });
      } else {
        await createEvent(formData);
        setNotification({
          type: 'success',
          message: 'Event created successfully!',
        });
      }

      setTimeout(() => {
        router.push('/calendar');
      }, 1500);
    } catch (error) {
      setNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'An error occurred',
      });
    } finally {
      setLoading(false);
    }
  };

  if (petsLoading || eventsLoading) {
    return <LoadingSpinner fullScreen />;
  }

  if (pets.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Notification
          type="error"
          title="No Pets Found"
          message="You need to create at least one pet before you can create events. Go to the Pets page to add a pet."
          autoClose={false}
        />
        <div className="mt-4">
          <button
            onClick={() => router.push('/pets')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Go to Pets page →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

      <EventForm
        pets={pets}
        event={editingEvent || undefined}
        onSubmit={handleSubmit}
        onCancel={() => router.push('/calendar')}
        loading={loading}
      />
    </div>
  );
}

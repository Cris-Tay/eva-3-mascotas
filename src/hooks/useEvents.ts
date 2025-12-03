'use client';
import { useState, useEffect, useCallback } from 'react';
import { Event, FilterOptions, Reminder } from '@/types/index';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from './useAuth';

export function useEvents(filters?: FilterOptions) {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      let query = supabase
        .from('events')
        .select('*')
        .eq('owner_id', user.id);

      if (filters?.petIds && filters.petIds.length > 0) {
        query = query.in('pet_id', filters.petIds);
      }

      if (filters?.eventTypes && filters.eventTypes.length > 0) {
        query = query.in('event_type', filters.eventTypes);
      }

      if (filters?.importanceLevels && filters.importanceLevels.length > 0) {
        query = query.in('importance', filters.importanceLevels);
      }

      if (filters?.startDate) {
        query = query.gte('start_date', filters.startDate);
      }

      if (filters?.endDate) {
        query = query.lte('start_date', filters.endDate);
      }

      if (filters?.showCompleted === false) {
        query = query.eq('completed', false);
      }

      const { data, error } = await query.order('start_date', { ascending: true });

      if (error) throw error;
      setEvents(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching events');
    } finally {
      setLoading(false);
    }
  }, [user?.id, filters]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const createEvent = async (eventData: Omit<Event, 'id' | 'owner_id' | 'created_at' | 'updated_at'>) => {
    if (!user?.id) throw new Error('User not authenticated');

    try {
      const { data, error } = await supabase
        .from('events')
        .insert([{ ...eventData, owner_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      setEvents([...events, data]);
      return data;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error creating event';
      setError(errorMsg);
      throw err;
    }
  };

  const updateEvent = async (id: string, eventData: Partial<Event>) => {
    try {
      const { data, error } = await supabase
        .from('events')
        .update(eventData)
        .eq('id', id)
        .eq('owner_id', user?.id)
        .select()
        .single();

      if (error) throw error;
      setEvents(events.map(e => e.id === id ? data : e));
      return data;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error updating event';
      setError(errorMsg);
      throw err;
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id)
        .eq('owner_id', user?.id);

      if (error) throw error;
      setEvents(events.filter(e => e.id !== id));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error deleting event';
      setError(errorMsg);
      throw err;
    }
  };

  const toggleEventCompletion = async (id: string, completed: boolean) => {
    return updateEvent(id, { completed });
  };

  const getReminders = useCallback(async (): Promise<Reminder[]> => {
    if (!user?.id) return [];

    try {
      const { data, error } = await supabase
        .from('events')
        .select(`
          id,
          pet_id,
          title,
          event_type,
          start_date,
          time,
          completed,
          pets(name)
        `)
        .eq('owner_id', user.id)
        .eq('completed', false)
        .eq('reminder_enabled', true)
        .order('start_date', { ascending: true })
        .limit(10);

      if (error) throw error;

      return (data || []).map((event: any) => ({
        id: event.id,
        event_id: event.id,
        pet_id: event.pet_id,
        pet_name: event.pets?.name || 'Unknown',
        title: event.title,
        event_type: event.event_type,
        due_date: event.start_date,
        due_time: event.time,
        completed: event.completed,
      }));
    } catch (err) {
      console.error('Error fetching reminders:', err);
      return [];
    }
  }, [user?.id]);

  return {
    events,
    loading,
    error,
    fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    toggleEventCompletion,
    getReminders,
  };
}

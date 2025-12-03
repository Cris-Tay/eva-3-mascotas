'use client';
import { useState, useMemo } from 'react';
import { Event } from '@/types/index';
import { useCalendar } from '@/hooks/useCalendar';
import CalendarControls from './CalendarControls';
import MonthView from './MonthView';
import WeekView from './WeekView';
import DayView from './DayView';
import EventModal from './EventModal';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import Notification from '@/components/UI/Notification';

interface CalendarViewProps {
  events: Event[];
  petMap?: Map<string, string>;
  loading?: boolean;
  onEventToggleCompletion?: (event: Event) => void;
  onEventEdit?: (event: Event) => void;
  onEventDelete?: (eventId: string) => void;
}

export default function CalendarView({
  events,
  petMap = new Map(),
  loading = false,
  onEventToggleCompletion,
  onEventEdit,
  onEventDelete,
}: CalendarViewProps) {
  const calendar = useCalendar();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const viewDays = useMemo(() => {
    if (calendar.view === 'month') {
      return calendar.getMonthDays();
    } else if (calendar.view === 'week') {
      return calendar.getWeekDays();
    } else {
      return [calendar.currentDate];
    }
  }, [calendar.currentDate, calendar.view, calendar.getMonthDays, calendar.getWeekDays]);

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
  };

  const handleToggleCompletion = async (event: Event) => {
    try {
      onEventToggleCompletion?.(event);
      setNotification({
        type: 'success',
        message: `Event marked as ${event.completed ? 'incomplete' : 'complete'}`,
      });
    } catch (error) {
      setNotification({
        type: 'error',
        message: 'Failed to update event',
      });
    }
  };

  const handleEventEdit = (event: Event) => {
    onEventEdit?.(event);
    setSelectedEvent(null);
  };

  const handleEventDelete = async (eventId: string) => {
    try {
      onEventDelete?.(eventId);
      setNotification({
        type: 'success',
        message: 'Event deleted successfully',
      });
      setSelectedEvent(null);
    } catch (error) {
      setNotification({
        type: 'error',
        message: 'Failed to delete event',
      });
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <CalendarControls
        currentDate={calendar.currentDate}
        view={calendar.view}
        onViewChange={calendar.setView}
        onNextPeriod={calendar.nextPeriod}
        onPrevPeriod={calendar.prevPeriod}
        onToday={calendar.goToToday}
      />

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

      {calendar.view === 'month' && (
        <MonthView
          days={viewDays}
          events={events}
          isToday={calendar.isToday}
          isCurrentMonth={calendar.isCurrentMonth}
          onDayClick={calendar.goToDate}
          currentDate={calendar.currentDate}
        />
      )}

      {calendar.view === 'week' && (
        <WeekView
          days={viewDays}
          events={events}
          isToday={calendar.isToday}
          onDayClick={(date) => {
            calendar.goToDate(date);
            calendar.setView('day');
          }}
        />
      )}

      {calendar.view === 'day' && (
        <DayView
          date={calendar.currentDate}
          events={events}
          onEventClick={handleEventClick}
        />
      )}

      <EventModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        petName={selectedEvent ? petMap.get(selectedEvent.pet_id) : undefined}
        onToggleCompletion={handleToggleCompletion}
        onEdit={handleEventEdit}
        onDelete={handleEventDelete}
      />
    </div>
  );
}

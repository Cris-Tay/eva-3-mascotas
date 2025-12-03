'use client';
import { Event } from '@/types/index';
import { format, isSameDay } from 'date-fns';
import Card from '@/components/UI/Card';
import { IoCheckmarkDone } from 'react-icons/io5';

interface DayViewProps {
  date: Date;
  events: Event[];
  onEventClick?: (event: Event) => void;
}

export default function DayView({ date, events, onEventClick }: DayViewProps) {
  const dayEvents = events.filter((event) => isSameDay(new Date(event.start_date), date));

  const getEventTypeLabel = (type: string): string => {
    const labels: { [key: string]: string } = {
      vaccination: 'Vaccination',
      checkup: 'Checkup',
      grooming: 'Grooming',
      feeding: 'Feeding',
      training: 'Training',
      play: 'Play',
      medication: 'Medication',
      other: 'Other',
    };
    return labels[type] || type;
  };

  const getImportanceColor = (importance: string): string => {
    const colors: { [key: string]: string } = {
      critical: 'text-red-600 bg-red-50',
      high: 'text-orange-600 bg-orange-50',
      medium: 'text-yellow-600 bg-yellow-50',
      low: 'text-green-600 bg-green-50',
    };
    return colors[importance] || colors.low;
  };

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {format(date, 'EEEE, MMMM d, yyyy')}
        </h2>
        <p className="text-gray-600 mt-2">
          {dayEvents.length} event{dayEvents.length !== 1 ? 's' : ''}
        </p>
      </Card>

      {dayEvents.length > 0 ? (
        <div className="space-y-3">
          {dayEvents.map((event) => (
            <Card
              key={event.id}
              hoverable
              onClick={() => onEventClick?.(event)}
              className="p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {event.title}
                      {event.completed && <IoCheckmarkDone className="text-green-600 ml-2" />}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-700">
                      {getEventTypeLabel(event.event_type)}
                    </span>
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getImportanceColor(event.importance)}`}>
                      {event.importance.charAt(0).toUpperCase() + event.importance.slice(1)} Priority
                    </span>
                    {event.time && (
                      <span className="text-xs text-gray-500">
                        ⏰ {event.time}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No events scheduled for this day</p>
        </Card>
      )}
    </div>
  );
}

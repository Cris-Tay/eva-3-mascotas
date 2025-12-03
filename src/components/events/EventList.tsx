'use client';
import { Event } from '@/types/index';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import { format } from 'date-fns';
import { IoCheckmarkDone, IoTrash, IoPencil } from 'react-icons/io5';

interface EventListProps {
  events: Event[];
  petMap?: Map<string, string>;
  onEventToggleCompletion?: (event: Event) => void;
  onEventEdit?: (event: Event) => void;
  onEventDelete?: (eventId: string) => void;
  loading?: boolean;
}

export default function EventList({
  events,
  petMap = new Map(),
  onEventToggleCompletion,
  onEventEdit,
  onEventDelete,
  loading = false,
}: EventListProps) {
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

  if (events.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-600 text-lg">No events found</p>
        <p className="text-gray-500 text-sm mt-2">Create your first event to get started!</p>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {events.map((event) => (
        <Card key={event.id} className="p-4 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className={`font-semibold text-gray-900 ${event.completed ? 'line-through text-gray-500' : ''}`}>
                  {event.title}
                </h3>
                {event.completed && <IoCheckmarkDone className="text-green-600 flex-shrink-0" size={20} />}
              </div>

              <p className="text-sm text-gray-600 mb-3">{event.description}</p>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-2.5 py-1 rounded text-xs font-medium bg-blue-50 text-blue-700">
                  {getEventTypeLabel(event.event_type)}
                </span>
                <span className={`inline-block px-2.5 py-1 rounded text-xs font-medium ${getImportanceColor(event.importance)}`}>
                  {event.importance.charAt(0).toUpperCase() + event.importance.slice(1)} Priority
                </span>
                {petMap.has(event.pet_id) && (
                  <span className="inline-block px-2.5 py-1 rounded text-xs font-medium bg-purple-50 text-purple-700">
                    🐾 {petMap.get(event.pet_id)}
                  </span>
                )}
                <span className="text-xs text-gray-600">
                  📅 {format(new Date(event.start_date), 'MMM d, yyyy')}
                </span>
                {event.time && (
                  <span className="text-xs text-gray-600">
                    ⏰ {event.time}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEventToggleCompletion?.(event)}
                disabled={loading}
                className="p-2"
                title={event.completed ? 'Mark as incomplete' : 'Mark as complete'}
              >
                <IoCheckmarkDone
                  size={18}
                  className={event.completed ? 'text-green-600' : 'text-gray-400'}
                />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEventEdit?.(event)}
                disabled={loading}
                className="p-2"
                title="Edit event"
              >
                <IoPencil size={18} className="text-gray-400 hover:text-blue-600" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEventDelete?.(event.id)}
                disabled={loading}
                className="p-2"
                title="Delete event"
              >
                <IoTrash size={18} className="text-gray-400 hover:text-red-600" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

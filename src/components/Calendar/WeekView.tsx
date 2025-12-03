'use client';
import { Event } from '@/types/index';
import { format, isSameDay } from 'date-fns';
import Card from '@/components/UI/Card';

interface WeekViewProps {
  days: Date[];
  events: Event[];
  isToday: (date: Date) => boolean;
  onDayClick: (date: Date) => void;
}

export default function WeekView({ days, events, isToday, onDayClick }: WeekViewProps) {
  const getEventsForDay = (date: Date) => {
    return events.filter((event) => isSameDay(new Date(event.start_date), date));
  };

  const getEventColor = (eventType: string): string => {
    const colors: { [key: string]: string } = {
      vaccination: 'bg-red-500',
      checkup: 'bg-blue-500',
      grooming: 'bg-purple-500',
      feeding: 'bg-green-500',
      training: 'bg-yellow-500',
      play: 'bg-pink-500',
      medication: 'bg-orange-500',
      other: 'bg-gray-500',
    };
    return colors[eventType] || colors.other;
  };

  return (
    <Card>
      <div className="grid grid-cols-7 gap-4 p-6">
        {days.map((day, index) => {
          const dayEvents = getEventsForDay(day);
          const isCurrentDay = isToday(day);

          return (
            <div
              key={index}
              onClick={() => onDayClick(day)}
              className={`min-h-40 border rounded-lg p-3 cursor-pointer transition-colors ${
                isCurrentDay
                  ? 'bg-blue-50 border-blue-300'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <div
                className={`text-sm font-semibold mb-3 ${
                  isCurrentDay ? 'text-blue-600' : 'text-gray-900'
                }`}
              >
                <div className="text-xs text-gray-500">{format(day, 'EEE')}</div>
                <div className="text-lg">{format(day, 'd')}</div>
              </div>

              <div className="space-y-2">
                {dayEvents.map((event) => (
                  <div
                    key={event.id}
                    className={`text-xs px-2 py-1 rounded text-white ${getEventColor(event.event_type)} truncate`}
                    title={event.title}
                  >
                    {event.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

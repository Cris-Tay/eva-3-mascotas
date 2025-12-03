'use client';
import { Event } from '@/types/index';
import { format, isSameDay } from 'date-fns';

interface CalendarGridProps {
  days: Date[];
  events: Event[];
  isToday: (date: Date) => boolean;
  isCurrentMonth: (date: Date) => boolean;
  onDayClick: (date: Date) => void;
  currentDate: Date;
}

export default function CalendarGrid({
  days,
  events,
  isToday,
  isCurrentMonth,
  onDayClick,
  currentDate,
}: CalendarGridProps) {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getEventsForDay = (date: Date) => {
    return events.filter((event) => isSameDay(new Date(event.start_date), date));
  };

  const getEventColor = (eventType: string): string => {
    const colors: { [key: string]: string } = {
      vaccination: 'bg-red-100 text-red-800 border-red-300',
      checkup: 'bg-blue-100 text-blue-800 border-blue-300',
      grooming: 'bg-purple-100 text-purple-800 border-purple-300',
      feeding: 'bg-green-100 text-green-800 border-green-300',
      training: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      play: 'bg-pink-100 text-pink-800 border-pink-300',
      medication: 'bg-orange-100 text-orange-800 border-orange-300',
      other: 'bg-gray-100 text-gray-800 border-gray-300',
    };
    return colors[eventType] || colors.other;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      <div className="grid grid-cols-7 gap-0 border-b border-gray-200 bg-gray-50">
        {daysOfWeek.map((day) => (
          <div key={day} className="px-4 py-3 text-center font-semibold text-gray-700 text-sm">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0 divide-x divide-y divide-gray-200">
        {days.map((day, index) => {
          const dayEvents = getEventsForDay(day);
          const isCurrentDay = isToday(day);
          const inCurrentMonth = isCurrentMonth(day);

          return (
            <div
              key={index}
              onClick={() => onDayClick(day)}
              className={`min-h-24 p-2 cursor-pointer transition-colors ${
                isCurrentDay
                  ? 'bg-blue-50'
                  : inCurrentMonth
                    ? 'bg-white hover:bg-gray-50'
                    : 'bg-gray-50 hover:bg-gray-100'
              } ${!inCurrentMonth ? 'opacity-40' : ''}`}
            >
              <div
                className={`text-sm font-semibold mb-1 ${
                  isCurrentDay ? 'text-blue-600' : 'text-gray-900'
                }`}
              >
                {format(day, 'd')}
              </div>

              <div className="space-y-1">
                {dayEvents.slice(0, 2).map((event) => (
                  <div
                    key={event.id}
                    className={`text-xs px-2 py-1 rounded border ${getEventColor(event.event_type)} truncate`}
                    title={event.title}
                  >
                    {event.title}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-xs text-gray-600 px-2 py-1">
                    +{dayEvents.length - 2} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

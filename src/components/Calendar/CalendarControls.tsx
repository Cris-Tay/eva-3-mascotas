'use client';
import Button from '@/components/UI/Button';
import { CalendarView } from '@/types/index';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import { format } from 'date-fns';

interface CalendarControlsProps {
  currentDate: Date;
  view: CalendarView;
  onViewChange: (view: CalendarView) => void;
  onNextPeriod: () => void;
  onPrevPeriod: () => void;
  onToday: () => void;
}

export default function CalendarControls({
  currentDate,
  view,
  onViewChange,
  onNextPeriod,
  onPrevPeriod,
  onToday,
}: CalendarControlsProps) {
  const getDateRangeText = (): string => {
    if (view === 'month') {
      return format(currentDate, 'MMMM yyyy');
    } else if (view === 'week') {
      return format(currentDate, 'MMM d, yyyy');
    } else {
      return format(currentDate, 'EEEE, MMMM d, yyyy');
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onPrevPeriod} className="p-2">
            <IoChevronBack size={20} />
          </Button>
          <h2 className="text-lg font-semibold text-gray-900 min-w-[200px] text-center">
            {getDateRangeText()}
          </h2>
          <Button variant="ghost" size="sm" onClick={onNextPeriod} className="p-2">
            <IoChevronForward size={20} />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={onToday}>
            Today
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewChange('month')}
            className={`px-3 py-2 rounded-lg font-medium transition-colors ${
              view === 'month'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => onViewChange('week')}
            className={`px-3 py-2 rounded-lg font-medium transition-colors ${
              view === 'week'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => onViewChange('day')}
            className={`px-3 py-2 rounded-lg font-medium transition-colors ${
              view === 'day'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Day
          </button>
        </div>
      </div>
    </div>
  );
}

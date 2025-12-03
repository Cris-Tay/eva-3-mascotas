'use client';
import { Event } from '@/types/index';
import CalendarGrid from './CalendarGrid';
import { useCallback } from 'react';

interface MonthViewProps {
  days: Date[];
  events: Event[];
  isToday: (date: Date) => boolean;
  isCurrentMonth: (date: Date) => boolean;
  onDayClick: (date: Date) => void;
  currentDate: Date;
}

export default function MonthView({
  days,
  events,
  isToday,
  isCurrentMonth,
  onDayClick,
  currentDate,
}: MonthViewProps) {
  return (
    <CalendarGrid
      days={days}
      events={events}
      isToday={isToday}
      isCurrentMonth={isCurrentMonth}
      onDayClick={onDayClick}
      currentDate={currentDate}
    />
  );
}

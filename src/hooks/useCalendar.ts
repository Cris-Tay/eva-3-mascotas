'use client';
import { useState, useCallback } from 'react';
import { Event, CalendarView } from '@/types/index';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isSameMonth, format, addMonths, subMonths, addWeeks, subWeeks } from 'date-fns';

export function useCalendar(initialDate: Date = new Date()) {
  const [currentDate, setCurrentDate] = useState(initialDate);
  const [view, setView] = useState<CalendarView>('month');

  const getDaysInView = useCallback((): Date[] => {
    if (view === 'month') {
      const start = startOfWeek(startOfMonth(currentDate));
      const end = endOfWeek(endOfMonth(currentDate));
      return eachDayOfInterval({ start, end });
    } else if (view === 'week') {
      const start = startOfWeek(currentDate);
      const end = endOfWeek(currentDate);
      return eachDayOfInterval({ start, end });
    } else {
      return [currentDate];
    }
  }, [currentDate, view]);

  const getEventsForDay = useCallback((date: Date, events: Event[]): Event[] => {
    return events.filter((event) => {
      const eventDate = new Date(event.start_date);
      return isSameDay(eventDate, date);
    });
  }, []);

  const getEventsForDateRange = useCallback((startDate: Date, endDate: Date, events: Event[]): Event[] => {
    return events.filter((event) => {
      const eventDate = new Date(event.start_date);
      return eventDate >= startDate && eventDate <= endDate;
    });
  }, []);

  const nextPeriod = useCallback(() => {
    if (view === 'month') {
      setCurrentDate((prev) => addMonths(prev, 1));
    } else if (view === 'week') {
      setCurrentDate((prev) => addWeeks(prev, 1));
    } else {
      setCurrentDate((prev) => new Date(prev.getTime() + 24 * 60 * 60 * 1000));
    }
  }, [view]);

  const prevPeriod = useCallback(() => {
    if (view === 'month') {
      setCurrentDate((prev) => subMonths(prev, 1));
    } else if (view === 'week') {
      setCurrentDate((prev) => subWeeks(prev, 1));
    } else {
      setCurrentDate((prev) => new Date(prev.getTime() - 24 * 60 * 60 * 1000));
    }
  }, [view]);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  const goToDate = useCallback((date: Date) => {
    setCurrentDate(date);
  }, []);

  const getMonthDays = useCallback((): Date[] => {
    const start = startOfWeek(startOfMonth(currentDate));
    const end = endOfWeek(endOfMonth(currentDate));
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const getWeekDays = useCallback((): Date[] => {
    const start = startOfWeek(currentDate);
    const end = endOfWeek(currentDate);
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const isToday = useCallback((date: Date): boolean => {
    return isSameDay(date, new Date());
  }, []);

  const isCurrentMonth = useCallback((date: Date): boolean => {
    return isSameMonth(date, currentDate);
  }, [currentDate]);

  const formatDate = useCallback((date: Date, formatStr: string = 'yyyy-MM-dd'): string => {
    return format(date, formatStr);
  }, []);

  return {
    currentDate,
    view,
    setView,
    getDaysInView,
    getEventsForDay,
    getEventsForDateRange,
    nextPeriod,
    prevPeriod,
    goToToday,
    goToDate,
    getMonthDays,
    getWeekDays,
    isToday,
    isCurrentMonth,
    formatDate,
  };
}

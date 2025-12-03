// types/index.ts
export interface Pet {
  id: string;
  owner_id: string;
  name: string;
  type: string;
  breed?: string;
  birth_date?: string;
  photo_url?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}
export type EventType = 'vaccination' | 'checkup' | 'grooming' | 'feeding' | 'training' | 'play' | 'medication' | 'other';

export type EventImportance = 'low' | 'medium' | 'high' | 'critical';

export type Event = {
  id: string;
  owner_id: string;
  pet_id: string;
  title: string;
  description: string;
  event_type: EventType;
  importance: EventImportance;
  start_date: string;
  end_date?: string;
  time?: string;
  completed: boolean;
  reminder_enabled: boolean;
  reminder_minutes?: number;
  created_at: string;
  updated_at: string;
};

export type User = {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
};

export type CalendarView = 'month' | 'week' | 'day';

export type FilterOptions = {
  petIds?: string[];
  eventTypes?: EventType[];
  importanceLevels?: EventImportance[];
  showCompleted?: boolean;
  startDate?: string;
  endDate?: string;
};

export type Reminder = {
  id: string;
  event_id: string;
  pet_id: string;
  pet_name: string;
  title: string;
  event_type: EventType;
  due_date: string;
  due_time?: string;
  completed: boolean;
};

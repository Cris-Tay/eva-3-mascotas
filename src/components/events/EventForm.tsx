'use client';
import { useState, useEffect } from 'react';
import { Event, Pet, EventType, EventImportance } from '@/types/index';
import Button from '@/components/UI/Button';
import Input from '@/components/UI/Input';
import Card from '@/components/UI/Card';

interface EventFormProps {
  pets: Pet[];
  event?: Event;
  onSubmit: (data: Omit<Event, 'id' | 'owner_id' | 'created_at' | 'updated_at'>) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export default function EventForm({ pets, event, onSubmit, onCancel, loading = false }: EventFormProps) {
  const [formData, setFormData] = useState({
    pet_id: event?.pet_id || (pets[0]?.id ?? ''),
    title: event?.title || '',
    description: event?.description || '',
    event_type: event?.event_type || ('other' as EventType),
    importance: event?.importance || ('medium' as EventImportance),
    start_date: event?.start_date || new Date().toISOString().split('T')[0],
    time: event?.time || '',
    reminder_enabled: event?.reminder_enabled ?? true,
    reminder_minutes: event?.reminder_minutes || 30,
    completed: event?.completed || false,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const eventTypeOptions: EventType[] = ['vaccination', 'checkup', 'grooming', 'feeding', 'training', 'play', 'medication', 'other'];
  const importanceOptions: EventImportance[] = ['low', 'medium', 'high', 'critical'];

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.pet_id) newErrors.pet_id = 'Pet is required';
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.start_date) newErrors.start_date = 'Date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        {event ? 'Edit Event' : 'Create New Event'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Pet</label>
            <select
              value={formData.pet_id}
              onChange={(e) => handleChange('pet_id', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            >
              <option value="">Select a pet</option>
              {pets.map((pet) => (
                <option key={pet.id} value={pet.id}>
                  {pet.name}
                </option>
              ))}
            </select>
            {errors.pet_id && <p className="mt-1 text-sm text-red-600">{errors.pet_id}</p>}
          </div>

          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            error={errors.title}
            disabled={loading}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            disabled={loading}
            placeholder="Enter event description..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Event Type</label>
            <select
              value={formData.event_type}
              onChange={(e) => handleChange('event_type', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            >
              {eventTypeOptions.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Priority</label>
            <select
              value={formData.importance}
              onChange={(e) => handleChange('importance', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            >
              {importanceOptions.map((imp) => (
                <option key={imp} value={imp}>
                  {imp.charAt(0).toUpperCase() + imp.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Date"
            type="date"
            value={formData.start_date}
            onChange={(e) => handleChange('start_date', e.target.value)}
            error={errors.start_date}
            disabled={loading}
            required
          />

          <Input
            label="Time (optional)"
            type="time"
            value={formData.time}
            onChange={(e) => handleChange('time', e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.reminder_enabled}
                onChange={(e) => handleChange('reminder_enabled', e.target.checked)}
                disabled={loading}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">Enable reminder</span>
            </label>
          </div>

          {formData.reminder_enabled && (
            <Input
              label="Remind me (minutes before)"
              type="number"
              value={formData.reminder_minutes?.toString()}
              onChange={(e) => handleChange('reminder_minutes', parseInt(e.target.value) || 0)}
              disabled={loading}
            />
          )}
        </div>

        {event && (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.completed}
              onChange={(e) => handleChange('completed', e.target.checked)}
              disabled={loading}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-gray-700">Mark as completed</span>
          </label>
        )}

        <div className="flex gap-4 pt-4">
          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Saving...' : event ? 'Update Event' : 'Create Event'}
          </Button>
          <Button type="button" variant="secondary" fullWidth onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}

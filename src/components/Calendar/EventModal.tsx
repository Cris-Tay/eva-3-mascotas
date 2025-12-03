'use client';
import Modal from '@/components/UI/Modal';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import { Event } from '@/types/index';
import { format } from 'date-fns';
import { IoCheckmarkDone, IoClose, IoTrash } from 'react-icons/io5';
import { useState } from 'react';

interface EventModalProps {
  event: Event | null;
  isOpen: boolean;
  onClose: () => void;
  petName?: string;
  onToggleCompletion?: (event: Event) => void;
  onEdit?: (event: Event) => void;
  onDelete?: (eventId: string) => void;
}

export default function EventModal({
  event,
  isOpen,
  onClose,
  petName,
  onToggleCompletion,
  onEdit,
  onDelete,
}: EventModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!event) return null;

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

  const handleDelete = async () => {
    if (!isDeleting && window.confirm('Are you sure you want to delete this event?')) {
      setIsDeleting(true);
      try {
        onDelete?.(event.id);
        onClose();
      } finally {
        setIsDeleting(false);
      }
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              {event.title}
              {event.completed && <IoCheckmarkDone className="text-green-600" size={24} />}
            </h3>
            {petName && <p className="text-sm text-gray-600 mt-1">Pet: {petName}</p>}
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div>
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Description</p>
            <p className="text-gray-900 mt-1">{event.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Type</p>
              <p className="text-gray-900 mt-1">{getEventTypeLabel(event.event_type)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Priority</p>
              <p className={`mt-1 text-sm font-medium ${getImportanceColor(event.importance)}`}>
                {event.importance.charAt(0).toUpperCase() + event.importance.slice(1)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Date</p>
              <p className="text-gray-900 mt-1">
                {format(new Date(event.start_date), 'MMM d, yyyy')}
              </p>
            </div>
            {event.time && (
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Time</p>
                <p className="text-gray-900 mt-1">{event.time}</p>
              </div>
            )}
          </div>

          {event.reminder_enabled && (
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Reminder</p>
              <p className="text-gray-900 mt-1">
                Enabled {event.reminder_minutes ? `(${event.reminder_minutes} minutes before)` : ''}
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-2 flex-wrap">
          {!event.completed && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                onToggleCompletion?.(event);
                onClose();
              }}
            >
              Mark as Complete
            </Button>
          )}
          {event.completed && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                onToggleCompletion?.(event);
                onClose();
              }}
            >
              Mark as Incomplete
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              onEdit?.(event);
              onClose();
            }}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            <IoTrash className="inline mr-1" />
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}

'use client';
import { useState } from 'react';
import { Pet, EventType, EventImportance, FilterOptions } from '@/types/index';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';

interface EventFiltersProps {
  pets: Pet[];
  onFiltersChange: (filters: FilterOptions) => void;
  onShowCompleted?: (showCompleted: boolean) => void;
}

export default function EventFilters({ pets, onFiltersChange, onShowCompleted }: EventFiltersProps) {
  const [showCompleted, setShowCompleted] = useState(true);
  const [selectedPets, setSelectedPets] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<EventType[]>([]);
  const [selectedImportance, setSelectedImportance] = useState<EventImportance[]>([]);

  const eventTypeOptions: EventType[] = ['vaccination', 'checkup', 'grooming', 'feeding', 'training', 'play', 'medication', 'other'];
  const importanceOptions: EventImportance[] = ['low', 'medium', 'high', 'critical'];

  const handlePetToggle = (petId: string) => {
    const updated = selectedPets.includes(petId)
      ? selectedPets.filter((id) => id !== petId)
      : [...selectedPets, petId];
    setSelectedPets(updated);
    applyFilters({ petIds: updated.length > 0 ? updated : undefined, eventTypes: selectedTypes.length > 0 ? selectedTypes : undefined, importanceLevels: selectedImportance.length > 0 ? selectedImportance : undefined });
  };

  const handleTypeToggle = (type: EventType) => {
    const updated = selectedTypes.includes(type)
      ? selectedTypes.filter((t) => t !== type)
      : [...selectedTypes, type];
    setSelectedTypes(updated);
    applyFilters({ petIds: selectedPets.length > 0 ? selectedPets : undefined, eventTypes: updated.length > 0 ? updated : undefined, importanceLevels: selectedImportance.length > 0 ? selectedImportance : undefined });
  };

  const handleImportanceToggle = (importance: EventImportance) => {
    const updated = selectedImportance.includes(importance)
      ? selectedImportance.filter((i) => i !== importance)
      : [...selectedImportance, importance];
    setSelectedImportance(updated);
    applyFilters({ petIds: selectedPets.length > 0 ? selectedPets : undefined, eventTypes: selectedTypes.length > 0 ? selectedTypes : undefined, importanceLevels: updated.length > 0 ? updated : undefined });
  };

  const handleShowCompletedToggle = () => {
    const newValue = !showCompleted;
    setShowCompleted(newValue);
    onShowCompleted?.(newValue);
    applyFilters({ petIds: selectedPets.length > 0 ? selectedPets : undefined, eventTypes: selectedTypes.length > 0 ? selectedTypes : undefined, importanceLevels: selectedImportance.length > 0 ? selectedImportance : undefined, showCompleted: newValue });
  };

  const applyFilters = (filters: FilterOptions) => {
    onFiltersChange(filters);
  };

  const handleClearAll = () => {
    setSelectedPets([]);
    setSelectedTypes([]);
    setSelectedImportance([]);
    setShowCompleted(true);
    onShowCompleted?.(true);
    onFiltersChange({});
  };

  const hasActiveFilters = selectedPets.length > 0 || selectedTypes.length > 0 || selectedImportance.length > 0 || !showCompleted;

  return (
    <Card className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleClearAll}>
            Clear All
          </Button>
        )}
      </div>

      {pets.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Pets</h4>
          <div className="space-y-2">
            {pets.map((pet) => (
              <label key={pet.id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPets.includes(pet.id)}
                  onChange={() => handlePetToggle(pet.id)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{pet.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Event Type</h4>
        <div className="space-y-2">
          {eventTypeOptions.map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => handleTypeToggle(type)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Priority</h4>
        <div className="space-y-2">
          {importanceOptions.map((imp) => (
            <label key={imp} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedImportance.includes(imp)}
                onChange={() => handleImportanceToggle(imp)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{imp.charAt(0).toUpperCase() + imp.slice(1)}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showCompleted}
            onChange={handleShowCompletedToggle}
            className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">Show completed events</span>
        </label>
      </div>
    </Card>
  );
}

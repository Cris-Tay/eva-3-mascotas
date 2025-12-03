'use client';
import { useState } from 'react';
import { usePets } from '@/hooks/usePets';
import CreatePetForm from '@/components/pets/CreatePetForm';
import PetList from '@/components/pets/PetList';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import Button from '@/components/UI/Button';
import Card from '@/components/UI/Card';
import { IoAdd } from 'react-icons/io5';
import { format, parseISO } from 'date-fns';

export default function PetsPage() {
  const { pets, loading, createPet, updatePet, deletePet } = usePets();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingPetId, setEditingPetId] = useState<string | null>(null);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-gray-900">My Pets 🐾</h1>
        <Button
          variant="primary"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          <IoAdd className="mr-2" /> Add Pet
        </Button>
      </div>

      {showCreateForm && (
        <div className="mb-8">
          <CreatePetForm />
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => setShowCreateForm(false)}
          >
            Cancel
          </Button>
        </div>
      )}

      {pets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <Card key={pet.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{pet.name}</h2>
                  <p className="text-gray-600 capitalize mt-1">{pet.type}</p>
                </div>
                <div className="text-4xl">🐾</div>
              </div>

              {pet.birth_date && (
                <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600">Birth Date</p>
                  <p className="text-gray-900 font-medium mt-1">
                    {format(parseISO(pet.birth_date), 'MMMM d, yyyy')}
                  </p>
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  onClick={() => setEditingPetId(pet.id)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  fullWidth
                  onClick={() => {
                    if (window.confirm(`Delete ${pet.name}?`)) {
                      deletePet(pet.id);
                    }
                  }}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <div className="text-6xl mb-4">🐾</div>
          <p className="text-gray-600 text-lg mb-4">No pets yet</p>
          <p className="text-gray-500 mb-8">Start by adding your first pet to create events and reminders</p>
          <Button
            variant="primary"
            onClick={() => setShowCreateForm(true)}
          >
            Add Your First Pet
          </Button>
        </Card>
      )}
    </div>
  );
}

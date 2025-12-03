"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface Pet {
  id: string;
  name: string;
  type: string;
  birth_date: string;
  notes?: string;
  photo_url?: string; // columna en la tabla pets
  owner_id: string;
}

export default function PetList() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError) throw userError;
        if (!user) {
          setPets([]);
          return;
        }

        const { data, error: petsError } = await supabase
          .from("pets")
          .select("*")
          .eq("owner_id", user.id);

        if (petsError) throw petsError;

        setPets(data || []);
      } catch (err: any) {
        setError(err.message ?? "Error cargando mascotas");
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  if (loading) return <p>Cargando mascotas...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (pets.length === 0) return <p>No tienes mascotas registradas.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {pets.map((pet) => (
        <div
          key={pet.id}
          className="border rounded-lg shadow p-4 flex flex-col items-center"
        >
          {pet.photo_url ? (
            <img
              src={pet.photo_url}
              alt={pet.name}
              className="w-32 h-32 object-cover rounded-full mb-3"
            />
          ) : (
            <div className="w-32 h-32 bg-gray-200 rounded-full mb-3 flex items-center justify-center text-gray-500">
              Sin foto
            </div>
          )}
          <h2 className="text-lg font-semibold">{pet.name}</h2>
          <p className="text-sm text-gray-600">
            {pet.type} — Nacido el {pet.birth_date}
          </p>
          {pet.notes && (
            <p className="text-xs text-gray-500 mt-2">{pet.notes}</p>
          )}
        </div>
      ))}
    </div>
  );
}

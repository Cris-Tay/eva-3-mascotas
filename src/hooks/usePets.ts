'use client';
import { useState, useEffect, useCallback } from 'react';
import { Pet } from '@/types/index';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from './useAuth';

export function usePets() {
  const { user } = useAuth();
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPets = useCallback(async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPets(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching pets');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchPets();
  }, [fetchPets]);

  const createPet = async (petData: Omit<Pet, 'id' | 'owner_id' | 'created_at' | 'updated_at'>) => {
    if (!user?.id) throw new Error('User not authenticated');
    
    try {
      const { data, error } = await supabase
        .from('pets')
        .insert([{ ...petData, owner_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      setPets([data, ...pets]);
      return data;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error creating pet';
      setError(errorMsg);
      throw err;
    }
  };

  const updatePet = async (id: string, petData: Partial<Pet>) => {
    try {
      const { data, error } = await supabase
        .from('pets')
        .update(petData)
        .eq('id', id)
        .eq('owner_id', user?.id)
        .select()
        .single();

      if (error) throw error;
      setPets(pets.map(p => p.id === id ? data : p));
      return data;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error updating pet';
      setError(errorMsg);
      throw err;
    }
  };

  const deletePet = async (id: string) => {
    try {
      const { error } = await supabase
        .from('pets')
        .delete()
        .eq('id', id)
        .eq('owner_id', user?.id);

      if (error) throw error;
      setPets(pets.filter(p => p.id !== id));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error deleting pet';
      setError(errorMsg);
      throw err;
    }
  };

  return { pets, loading, error, fetchPets, createPet, updatePet, deletePet };
}

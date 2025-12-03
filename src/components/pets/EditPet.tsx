"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface EditPetProps {
  pet: {
    id: string;
    name: string;
    type: string;
    birth_date: string;
  };
  onUpdated: () => void;
}

export default function EditPet({ pet, onUpdated }: EditPetProps) {
  const [name, setName] = useState(pet.name);
  const [type, setType] = useState(pet.type);
  const [birthDate, setBirthDate] = useState(pet.birth_date);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase
      .from("pets")
      .update({ name, type, birth_date: birthDate })
      .eq("id", pet.id);

    if (error) alert(error.message);
    else {
      alert("Mascota actualizada ✅");
      onUpdated();
    }
  };

  return (
    <form onSubmit={handleUpdate}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={type} onChange={(e) => setType(e.target.value)} />
      <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
      <button type="submit">Guardar cambios</button>
    </form>
  );
}

"use client";
import { supabase } from "@/lib/supabaseClient";

interface DeletePetProps {
  petId: string;
  onDeleted: () => void;
}

export default function DeletePet({ petId, onDeleted }: DeletePetProps) {
  const handleDelete = async () => {
    const { error } = await supabase.from("pets").delete().eq("id", petId);

    if (error) alert(error.message);
    else {
      alert("Mascota eliminada ❌");
      onDeleted();
    }
  };

  return <button onClick={handleDelete}>Eliminar</button>;
}

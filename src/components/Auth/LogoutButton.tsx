"use client";
import { supabase } from "@/lib/supabaseClient";

export default function LogoutButton() {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    alert("Sesión cerrada 👋");
  };

  return <button onClick={handleLogout}>Cerrar Sesión</button>;
}

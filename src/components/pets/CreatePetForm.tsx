"use client";
import { useState, useRef } from "react";
import { supabase } from "@/lib/supabaseClient";
import { 
  Calendar, 
  PawPrint, 
  Check, 
  Loader2, 
  Upload, 
  Image as ImageIcon,
  X,
  FileText
} from "lucide-react";
import Image from "next/image";

export default function CreatePetForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [notes, setNotes] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tipo de archivo
      if (!file.type.startsWith('image/')) {
        alert("Por favor, sube solo archivos de imagen");
        return;
      }
      
      // Validar tamaño (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("La imagen debe ser menor a 5MB");
        return;
      }
      
      setPhotoFile(file);
      
      // Crear preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const uploadPhoto = async (userId: string, petId: string): Promise<string | null> => {
    if (!photoFile) return null;

    const fileExt = photoFile.name.split('.').pop();
    const fileName = `${userId}/${petId}/profile.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('pet-photos')
      .upload(fileName, photoFile, {
        cacheControl: '3600',
        upsert: true
      });

    if (uploadError) {
      console.error("Error uploading photo:", uploadError);
      return null;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('pet-photos')
      .getPublicUrl(fileName);

    return publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setIsSuccess(false);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        alert("Debes iniciar sesión para crear una mascota");
        return;
      }

      // Primero insertar la mascota
      const { data: petData, error: insertError } = await supabase
        .from("pets")
        .insert({
          name,
          type,
          birth_date: birthDate,
          notes: notes || null,
          owner_id: user.id,
          photo_url: null // Inicialmente nulo
        })
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      // Subir foto si existe
      let photoUrl = null;
      if (photoFile && petData) {
        photoUrl = await uploadPhoto(user.id, petData.id);
        
        // Actualizar mascota con la URL de la foto
        if (photoUrl) {
          await supabase
            .from("pets")
            .update({ photo_url: photoUrl })
            .eq("id", petData.id);
        }
      }

      // Éxito
      setIsSuccess(true);
      
      // Resetear formulario
      setName("");
      setType("");
      setBirthDate("");
      setNotes("");
      setPhotoFile(null);
      setPhotoPreview(null);
      
      // Ocultar mensaje de éxito después de 4 segundos
      setTimeout(() => setIsSuccess(false), 4000);

    } catch (error: any) {
      alert(error.message || "Error al crear la mascota");
    } finally {
      setIsLoading(false);
    }
  };

  const petTypes = [
    "Perro", "Gato", "Conejo", "Ave", "Hamster", 
    "Pez", "Tortuga", "Serpiente", "Otro"
  ];

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      {/* Encabezado */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-blue-100 rounded-lg">
          <PawPrint className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Registrar Nueva Mascota
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Completa toda la información de tu mascota
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Columna Izquierda */}
          <div className="space-y-4">
            {/* Campo Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de la mascota *
              </label>
              <div className="relative">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: Max, Luna, Simba"
                  required
                  className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
                <PawPrint className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Campo Tipo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de mascota *
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none bg-white"
              >
                <option value="">Selecciona un tipo</option>
                {petTypes.map((petType) => (
                  <option key={petType} value={petType}>
                    {petType}
                  </option>
                ))}
              </select>
            </div>

            {/* Campo Fecha de Nacimiento */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de nacimiento
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none"
                />
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              {birthDate && (
                <p className="mt-2 text-sm text-gray-500">
                  Nació el {new Date(birthDate).toLocaleDateString("es-ES")}
                </p>
              )}
            </div>
          </div>

          {/* Columna Derecha - Foto */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Foto de perfil
            </label>
            
            {photoPreview ? (
              <div className="relative">
                <div className="border-2 border-dashed border-gray-300 rounded-2xl overflow-hidden h-64">
                  <div className="relative w-full h-full">
                    <Image
                      src={photoPreview}
                      alt="Preview de foto"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all h-64 flex flex-col items-center justify-center"
              >
                <div className="p-3 bg-blue-100 rounded-full mb-4">
                  <Upload className="w-8 h-8 text-blue-600" />
                </div>
                <p className="text-gray-600 font-medium mb-1">
                  Haz clic para subir una foto
                </p>
                <p className="text-gray-400 text-sm">
                  PNG, JPG o WEBP (max. 5MB)
                </p>
              </div>
            )}
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            
            {photoPreview && (
              <p className="text-green-600 text-sm mt-2 flex items-center gap-1">
                <Check className="w-4 h-4" />
                Foto lista para subir
              </p>
            )}
          </div>
        </div>

        {/* Campo Notas (ancho completo) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notas adicionales
          </label>
          <div className="relative">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Escribe aquí información adicional sobre tu mascota: características especiales, cuidados específicos, alergias, comportamiento, etc."
              rows={4}
              className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
            />
            <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          </div>
          <p className="text-gray-400 text-sm mt-2">
            {notes.length}/500 caracteres
          </p>
        </div>

        {/* Botón de Envío y Mensajes */}
        <div className="space-y-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-xl font-medium text-white transition-all flex items-center justify-center gap-2
              ${isLoading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              }
              ${isSuccess ? "bg-green-600 hover:bg-green-700" : ""}
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Creando mascota...
              </>
            ) : isSuccess ? (
              <>
                <Check className="w-5 h-5" />
                ¡Mascota Registrada!
              </>
            ) : (
              "Registrar Mascota"
            )}
          </button>

          {/* Mensaje de éxito */}
          {isSuccess && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl animate-pulse">
              <p className="text-green-700 font-medium flex items-center gap-2">
                <Check className="w-5 h-5" />
                ¡Mascota registrada exitosamente! ✅
              </p>
              <p className="text-green-600 text-sm mt-1">
                La información ha sido guardada en tu perfil. Puedes verla en tu lista de mascotas.
              </p>
            </div>
          )}

          {/* Información adicional */}
          <div className="pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              <span className="font-medium">* Campos obligatorios</span>. 
              La foto y notas son opcionales pero recomendadas para un mejor seguimiento.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
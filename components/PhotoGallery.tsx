// Estructura de un ítem de la galería
interface GalleryItem {
  id: number;
  src: string;        // Ruta de la imagen (ej: /images/galeria/concierto-1.jpg)
  alt: string;        // Descripción alternativa
  caption: string;    // Descripción corta o lugar/evento
}

interface PhotoGalleryProps {
  images: GalleryItem[];
}

export default function PhotoGallery({ images }: PhotoGalleryProps) {
  return (
    <section id="fotos" class="py-16 md:py-24 bg-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 class="text-4xl font-serif text-center font-extrabold text-gray-900 mb-16">
          Momentos en Escena
        </h2>

        {/* Rejilla de Imágenes */}
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {images.map((item) => (
            <div 
              key={item.id} 
              class="relative group overflow-hidden rounded-lg shadow-xl bg-white 
                     transform hover:scale-[1.03] transition duration-500 cursor-pointer"
            >
              {/* Imagen */}
              <img 
                src={item.src} 
                alt={item.alt} 
                loading="lazy"
                class="w-full h-48 sm:h-64 object-cover object-center transition duration-500 group-hover:opacity-75"
              />
              
              {/* Pie de Foto / Overlay (Opcional, para un toque elegante) */}
              <div class="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                <p class="text-sm font-semibold text-white truncate">
                  {item.caption}
                </p>
              </div>

            </div>
          ))}
          
        </div>

        {/* Si tienes más de 12 fotos, podrías añadir un botón de "Ver más" */}
        {/* <div class="text-center mt-12">
          <button class="text-indigo-600 font-medium hover:text-indigo-800">
            Cargar más fotos...
          </button>
        </div> */}

      </div>
    </section>
  );
}
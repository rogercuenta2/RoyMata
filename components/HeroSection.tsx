// ./components/HeroSection.tsx

interface HeroProps {
  pianistName: string;
  tagline: string; // Frase corta de presentación
  imageSrc: string; // URL de la foto redonda
}

export default function HeroSection({ pianistName, tagline, imageSrc }: HeroProps) {
  return (
    <section class="py-16 md:py-24 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          
          {/* Columna 1: Foto Redonda */}
          <div class="flex-shrink-0">
            <div class="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-blue-500/50 transform transition duration-500 hover:scale-[1.03] hover:shadow-indigo-500/40">
              <img
                src={imageSrc}
                alt={`Retrato de ${pianistName}`}
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Columna 2: Texto de Presentación */}
          <div class="flex-grow text-center md:text-left">
            <p class="text-xl text-gray-600 mb-2 font-light">
              Maestro y Pianista Profesional e Concertista
            </p>
            
            <h1 class="text-5xl sm:text-6xl font-extrabold font-serif text-gray-900 mb-4 leading-tight">
              {pianistName}
            </h1>
            
            <p class="text-2xl text-blue-600 font-semibold italic mb-6">
              "{tagline}"
            </p>
            
            {/* Botón de Llamada a la Acción */}
         
          </div>
          
        </div>
      </div>
    </section>
  );
}
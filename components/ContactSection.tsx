// ./components/ContactSection.tsx

// Interfaz para los enlaces sociales/profesionales
interface SocialLink {
  icon: string; 
  url: string;
  label: string;
}

interface ContactSectionProps {
  email: string;
  phoneNumber: string; // Nuevo: Para generar el enlace de WhatsApp
  socialLinks: SocialLink[];
}

// Función para generar el enlace de WhatsApp
function getWhatsappLink(phoneNumber: string) {
  // Aseguramos el formato internacional sin símbolos: +521234567890 -> 521234567890
  const formattedPhone = phoneNumber.replace(/\D/g, ''); 
  const message = encodeURIComponent("Hola, me gustaría solicitar una cotización para un evento. Encontré tu contacto en tu portafolio.");
  
  // Enlace para abrir directamente WhatsApp
  return `https://wa.me/${formattedPhone}?text=${message}`;
}


export default function ContactSection({ email, phoneNumber, socialLinks }: ContactSectionProps) {
  const whatsappLink = getWhatsappLink(phoneNumber);
  
  return (
    <section id="contacto" class="py-16 md:py-24 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <h2 class="text-4xl font-serif font-extrabold text-gray-900 mb-4">
          Hablemos de Música
        </h2>
        <p class="text-xl text-gray-600 mb-10">
          Para contrataciones directas, clases magistrales o consultas, utiliza los siguientes medios:
        </p>

        {/* 1. Botón de WhatsApp */}
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center px-12 py-4 border border-transparent text-xl font-bold rounded-full shadow-2xl text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition duration-300 transform hover:scale-105"
        >
          {/* Ícono de WhatsApp (Placeholder) */}
          <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.5 2 2 6.5 2 12c0 2.8 1.1 5.4 2.9 7.3L3 22l3.7-.9c1.7.9 3.6 1.4 5.3 1.4 5.5 0 10-4.5 10-10S17.5 2 12 2zm4.8 14.8c-.3.8-1.5 1.5-2.2 1.6-1.1.2-2.3 0-3.3-.3-4-1.4-6.5-5.2-6.5-8.8 0-2.3.9-4.5 2.5-6.1.4-.4 1-.7 1.6-.7s1.2.3 1.6.7l1.1 1.1c.3.3.4.8.2 1.2s-.6.6-1.1.7l-.4.1c-.2.1-.4 0-.6-.1-.5-.3-1.2-.6-1.9-.6-1 0-1.8.8-1.8 1.8 0 .8.6 1.5 1.4 1.8 1.5.5 3.3 1.5 4.8 2.5.5.3.8.7.8 1.2s-.3.9-.7 1.2c-.4.3-.8.4-1.2.4-.4 0-.8-.1-1.2-.4l-1.1-1.1c-.3-.3-.8-.4-1.2-.2s-.6.6-.7 1.1l-.1.4c-.1.2 0 .4.1.6.4.5.9 1 1.4 1.4.3.3.7.5 1.1.5h.1c.5 0 .9-.2 1.2-.4.4-.3.8-.7 1.1-1.1.3-.3.8-.4 1.2-.2s.6.6.7 1.1l.4 1.1c.1.2 0 .4-.1.6-.2.4-.5.8-.8 1.1z"/></svg>
          Contacto Directo (WhatsApp)
        </a>

        <div class="mt-12 space-y-6">
            {/* Contacto Directo por Correo */}
            <h3 class="text-xl font-semibold text-gray-800">O escríbenos a:</h3>
            <a href={`mailto:${email}`} class="text-indigo-600 hover:text-indigo-800 text-2xl font-medium break-words">
              {email}
            </a>

            {/* Redes Sociales / Plataformas */}
            <div class="mt-8 pt-8 border-t border-gray-200">
              <h3 class="text-xl font-semibold text-gray-800 mb-4">Sígueme y Escucha</h3>
              <div class="flex justify-center space-x-6">
                {socialLinks.map((link) => (
                  <a 
                    key={link.url} 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    class="text-gray-500 hover:text-indigo-600 transition duration-200"
                    aria-label={`Enlace a ${link.label}`}
                  >
                    <div class="w-10 h-10 flex items-center justify-center border-2 border-gray-300 rounded-full hover:border-indigo-600 text-lg font-bold">
                      {link.icon.substring(0, 1).toUpperCase()}
                    </div>
                  </a>
                ))}
              </div>
            </div>
        </div>

      </div>
    </section>
  );
}
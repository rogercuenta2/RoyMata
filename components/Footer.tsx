// ./components/Footer.tsx

// Reutilizamos la interfaz SocialLink del Contacto
interface SocialLink {
  icon: string; 
  url: string;
  label: string;
}

interface FooterProps {
  pianistName: string;
  socialLinks: SocialLink[];
  currentYear: number;
}

// Enlaces de navegación rápida para el footer
const footerNav = [
  { href: "/#acerca-de", label: "Acerca de Mí" },
  { href: "/#fotos", label: "Galería" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Footer({ pianistName, socialLinks, currentYear }: FooterProps) {
  return (
    <footer class="bg-gray-900 text-white mt-12">
      <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        
        {/* Sección 1: Logo y Enlaces Rápidos */}
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
          
          {/* Columna 1: Nombre del Pianista */}
          <div>
            <h3 class="text-xl font-serif font-bold text-indigo-400 mb-4">
              {pianistName}
            </h3>
            <p class="text-sm text-gray-400">
              Pianista Concertista & Educador Musical
            </p>
          </div>
          
          {/* Columna 2: Navegación Rápida */}
          <div>
            <h4 class="text-base font-semibold text-white mb-4">Explora</h4>
            <ul class="space-y-2">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} class="text-sm text-gray-400 hover:text-indigo-400 transition duration-150">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Columna 3: Información de Contacto */}
          <div class="col-span-2 md:col-span-1">
            <h4 class="text-base font-semibold text-white mb-4">Legal</h4>
            <ul class="space-y-2">
                <li>
                    <a href="/politica-privacidad" class="text-sm text-gray-400 hover:text-indigo-400 transition duration-150">
                        Política de Privacidad
                    </a>
                </li>
                <li>
                    <a href="/terminos" class="text-sm text-gray-400 hover:text-indigo-400 transition duration-150">
                        Términos de Servicio
                    </a>
                </li>
            </ul>
          </div>

          {/* Columna 4: Redes Sociales */}
          <div>
            <h4 class="text-base font-semibold text-white mb-4">Sígueme</h4>
            <div class="flex space-x-4">
              {socialLinks.map((link) => (
                <a 
                  key={link.url} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="text-gray-400 hover:text-indigo-400 transition duration-200"
                  aria-label={`Enlace a ${link.label}`}
                >
                  {/* Placeholder para SVG/Icono */}
                  <div class="w-8 h-8 flex items-center justify-center border border-gray-700 rounded-full text-sm font-bold">
                    {link.icon.substring(0, 1).toUpperCase()}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Sección 2: Copyright */}
        <div class="mt-8 pt-4 border-t border-gray-800 text-center">
          <p class="text-sm text-gray-500">
            &copy; {currentYear} {pianistName}. Todos los derechos reservados.
          </p>
          <p class="text-xs text-gray-600 mt-1">
            Diseñado y Desarrollado con Fresh & Deno.
          </p>
        </div>

      </div>
    </footer>
  );
}
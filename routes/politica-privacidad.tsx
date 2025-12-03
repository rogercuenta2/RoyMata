// ./routes/politica-privacidad.tsx



export default function PoliticaPrivacidad() {
  const PianistName = "Rogerlio matadama";
  const WebsiteURL = "RogelioMatadama.com";
  const ContactEmail = "rogerlio.matadama@gmail.com";
  const Date = "2 de Diciembre de 2025";
  
 
  return (
    <>

        <title>Política de Privacidad | {PianistName}</title>

      
      <main class="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        
        {/* === BOTÓN DE REGRESO === */}
         <a 
          href="/" 
          class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium mb-10 transition duration-150"
        >
          {/* Ícono de Flecha (SVG) */}
          <svg class="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Volver al Portafolio
        </a>
        {/* ======================= */}
        
        <h1 class="text-4xl font-serif font-extrabold text-gray-900 mb-6 text-center">
          Política de Privacidad
        </h1>
        <p class="text-sm text-gray-500 mb-12 text-center">
          Vigente a partir de: {Date}
        </p>

        {/* --- 1. Información General --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          1. Recopilación y Uso de Información Personal
        </h2>
        <p class="text-gray-700 mb-4">
          **{PianistName}** (a quien nos referiremos como "nosotros") respeta su privacidad. Esta Política describe cómo se recopila, utiliza y protege la información que usted proporciona al usar **{WebsiteURL}**.
        </p>

        <h3 class="text-xl font-semibold text-gray-800 mt-6 mb-3">
          Información que Usted Proporciona Directamente
        </h3>
        <p class="text-gray-700 mb-2">
          Recopilamos información personal solo cuando usted nos la proporciona de forma voluntaria, principalmente a través de:
        </p>
        <ul class="list-disc ml-6 text-gray-700 space-y-2">
          <li>**Comunicaciones Directas (WhatsApp/Email):** Cuando usted se comunica a través de los enlaces de contacto proporcionados, recopilamos su nombre, correo electrónico o número de teléfono para responder a su consulta, cotización o solicitud de servicio.</li>
          <li>**No hay formulario:** Actualmente no utilizamos un formulario de contacto en el sitio que almacene datos directamente.</li>
        </ul>
        
        {/* --- 2. Datos de Navegación y Cookies --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          2. Datos de Navegación, Cookies y Analítica
        </h2>
        <p class="text-gray-700 mb-2">
          Recopilamos cierta información automáticamente cuando usted visita el sitio web, como su dirección IP, tipo de navegador, sistema operativo y las páginas que visita.
        </p>
        <ul class="list-disc ml-6 text-gray-700 space-y-2">
          <li>**Cookies:** El sitio web **{WebsiteURL}** utiliza cookies técnicas esenciales para el funcionamiento del sitio (propias del *framework* Fresh/Deno) y cookies de analítica para entender cómo se utiliza nuestro sitio (por ejemplo, Google Analytics).</li>
          <li>**Analítica:** Utilizamos servicios de análisis web para medir el tráfico y las tendencias de uso, lo que nos ayuda a mejorar la experiencia. Estos datos se agregan y se utilizan de forma anónima.</li>
        </ul>

        {/* --- 3. Uso y Divulgación de la Información --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          3. Uso de la Información Recopilada
        </h2>
        <p class="text-gray-700 mb-4">
          Su información se utiliza exclusivamente para los siguientes propósitos:
        </p>
        <ul class="list-disc ml-6 text-gray-700 space-y-2">
          <li>Responder a sus consultas y solicitudes de contratación.</li>
          <li>Mantener, operar y mejorar la funcionalidad del sitio web.</li>
          <li>Analizar el uso del sitio (datos anónimos) para optimizar el contenido.</li>
        </ul>

        <p class="text-gray-700 mt-4 mb-4">
          **No vendemos, alquilamos ni cedemos** su información personal a terceros. Solo compartiremos su información si es legalmente requerido.
        </p>

        {/* --- 4. Enlaces de Terceros --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          4. Enlaces de Terceros
        </h2>
        <p class="text-gray-700 mb-4">
          Este sitio contiene enlaces a plataformas de terceros (YouTube, Spotify, Instagram, etc.). Una vez que usted abandona nuestro sitio, ya no estamos cubiertos por esta Política de Privacidad, y le recomendamos revisar las políticas de privacidad de esos sitios.
        </p>

        {/* --- 5. Derechos del Usuario y Contacto --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          5. Derechos del Usuario y Contacto
        </h2>
        <p class="text-gray-700 mb-4">
          Usted tiene derecho a solicitar acceso, corrección o eliminación de la información personal que hayamos recopilado. Para ejercer estos derechos o si tiene preguntas sobre esta Política, contáctenos en:
        </p>
        <p class="text-center font-bold text-indigo-600 text-lg">
          {ContactEmail}
        </p>
        
      </main>
      
      {/* Opcional: Incluir el Footer aquí */}
    </>
  );
}
// ./routes/terminos.tsx


export default function Terminos() {
  const PianistName = "Rogerlio Matadama";
  const WebsiteURL = "RogelioMatadama.com";
  const Date = "2 de Diciembre de 2025";
  
  return (
    <>
        <title>Términos de Servicio | {PianistName}</title>

      {/* Puedes incluir el Header aquí si lo deseas */}
      
      <main class="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* === BOTÓN DE REGRESO A LA PÁGINA PRINCIPAL === */}
        <a 
          href="/" 
          class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium mb-10 transition duration-150"
        >
          {/* Ícono de Flecha (SVG) */}
          <svg class="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Volver al Portafolio
        </a>
        {/* ============================================== */}
        <h1 class="text-4xl font-serif font-extrabold text-gray-900 mb-6 text-center">
          Términos de Servicio y Condiciones de Uso
        </h1>
        <p class="text-sm text-gray-500 mb-12 text-center">
          Última actualización: {Date}
        </p>

        {/* --- 1. Aceptación de los Términos --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          1. Aceptación de los Términos
        </h2>
        <p class="text-gray-700 mb-4">
          Al acceder y utilizar el sitio web {WebsiteURL}, usted acepta y se compromete a estar legalmente vinculado por estos Términos de Servicio. Si no está de acuerdo con alguna parte de los términos, no debe utilizar este sitio web.
        </p>
        
        {/* --- 2. Propiedad Intelectual y Derechos de Autor --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          2. Propiedad Intelectual
        </h2>
        <p class="text-gray-700 mb-2">
          Todo el contenido del sitio, incluyendo imágenes, textos, logotipos, clips de audio y video, es propiedad de **{PianistName}** o de sus respectivos creadores y está protegido por las leyes de derechos de autor y propiedad intelectual.
        </p>
        <ul class="list-disc ml-6 text-gray-700 space-y-2">
          <li>**Uso Personal:** El contenido se proporciona únicamente para su información y uso personal, no comercial.</li>
          <li>**Grabaciones y Repertorio:** Las grabaciones de audio y video incluidas están protegidas. Su descarga, reproducción o distribución con fines comerciales sin el permiso expreso de **{PianistName}** está estrictamente prohibida.</li>
        </ul>
        
        {/* --- 3. Servicios Ofrecidos --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          3. Contratación de Servicios (Conciertos, Clases)
        </h2>
        <p class="text-gray-700 mb-2">
          El sitio web actúa como un portafolio y un medio de contacto para la contratación de servicios profesionales (conciertos, clases magistrales, colaboraciones, etc.).
        </p>
        <ul class="list-disc ml-6 text-gray-700 space-y-2">
          <li>**Acuerdos Formales:** Toda contratación de servicios requiere un **contrato formal y escrito** que detalle el alcance, los términos financieros, los requisitos logísticos y las fechas de los servicios.</li>
          <li>**Contacto:** El contacto inicial a través de correo electrónico o WhatsApp no constituye una obligación contractual por parte de **{PianistName}**.</li>
        </ul>

        {/* --- 4. Limitación de Responsabilidad --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          4. Limitación de Responsabilidad
        </h2>
        <p class="text-gray-700 mb-4">
          El sitio web y su contenido se proporcionan "tal cual" y **{PianistName}** no asume ninguna responsabilidad por errores u omisiones en el contenido del sitio, ni por cualquier daño directo o indirecto que resulte del uso del mismo.
        </p>

        {/* --- 5. Cambios en los Términos --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          5. Modificaciones
        </h2>
        <p class="text-gray-700 mb-4">
          **{PianistName}** se reserva el derecho de modificar estos Términos de Servicio en cualquier momento. La fecha de la última actualización se indicará al inicio de este documento. El uso continuado del sitio tras dichas modificaciones constituye su aceptación de los nuevos términos.
        </p>

        {/* --- 6. Contacto --- */}
        <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">
          6. Contacto
        </h2>
        <p class="text-gray-700 mb-4">
          Si tiene preguntas sobre estos Términos de Servicio, puede contactar a través del correo electrónico: rocadmata2003@gmail.com.
        </p>
        
      </main>
      
      {/* Opcional: Incluir el Footer aquí */}
    </>
  );
}
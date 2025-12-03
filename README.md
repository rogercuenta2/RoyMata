# 🎹 Portafolio Profesional: [Rogerlio Matadama]

Este es un portafolio web profesional diseñado para un pianista concertista, desarrollado utilizando el framework Fresh con TypeScript (TSX) y estilizado con Tailwind CSS.

El objetivo del proyecto es ofrecer una presentación elegante, rápida y con contenido bien estructurado (SEO-friendly) para contrataciones y promoción profesional.

## 🚀 Arquitectura y Tecnologías

* **Framework:** Fresh (construido sobre Deno y Preact)
* **Lenguaje:** TypeScript (TSX)
* **Estilado:** Tailwind CSS (integrado nativamente en Fresh)
* **Estructura:** Single Page Application (SPA) con navegación basada en anclas (`#id`).

## 📂 Estructura de Componentes

La mayoría de la lógica de presentación reside en la carpeta `./components/`, mientras que la información de configuración se centraliza en `pianistData` (ubicado en `./routes/index.tsx` para este proyecto).

| Archivo | Ruta de Ejemplo | Descripción |
| :--- | :--- | :--- |
| **Header** | `./components/Header.tsx` | Componente de navegación principal. Fijo (*sticky*) en la parte superior. |
| **HeroSection** | `./components/HeroSection.tsx` | La sección de inicio. Incluye la foto de perfil redonda y la frase de bienvenida. |
| **AboutMe** | `./components/AboutMe.tsx` | Sección de biografía detallada, logros clave y formación. |
| **PhotoGallery** | `./components/PhotoGallery.tsx` | Componente de cuadrícula adaptable para mostrar fotos de conciertos y trabajo. |
| **ContactSection** | `./components/ContactSection.tsx` | Sección de contacto simplificada con un botón de **WhatsApp** directo y enlaces sociales. |
| **Footer** | `./components/Footer.tsx` | Pie de página con copyright, enlaces rápidos y redes sociales. |

## 🌐 Estructura de Rutas (Fresh)

| Archivo | Descripción |
| :--- | :--- |
| **`./routes/index.tsx`** | **Página Principal.** Contiene el *layout* maestro y renderiza todos los componentes de la SPA (Hero, AboutMe, Gallery, Contacto). También almacena el objeto de datos `pianistData`. |
| **`./routes/terminos.tsx`** | **Ruta Estática.** Página dedicada a los Términos de Servicio y Condiciones de Uso. Incluye un botón para regresar a la página anterior. |
| **`./routes/politica-privacidad.tsx`** | **Ruta Estática.** Página dedicada a la Política de Privacidad (uso de datos de contacto, cookies y analítica). Incluye un botón de regreso. |
| `[PENDIENTE]` | Se recomienda crear una ruta para el Repertorio o integrar la sección en `index.tsx`. |

## 🔗 Enlaces Importantes

* **Deno Deploy:** La plataforma recomendada para el despliegue del proyecto.
* **Tailwind CSS:** Documentación para modificar los estilos.

## ⚙️ Notas de Implementación

1.  **Manejo de Datos:** Toda la información del pianista (biografía, enlaces sociales, galería) se gestiona a través del objeto `pianistData` para facilitar las actualizaciones de contenido.
2.  **Contacto Simplificado:** Se optó por un **enlace directo a WhatsApp** (`wa.me/`) en lugar de un formulario de backend para una comunicación inmediata.
3.  **TSX Tipado:** Todos los componentes utilizan interfaces (ej: `AboutMeProps`, `SocialLink`) para garantizar la robustez y la correcta transferencia de datos.

---
`Fecha de Documentación: 2 de Diciembre de 2025`
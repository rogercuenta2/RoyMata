import { define } from "../utils.ts";
import HeroSection from "../components/HeroSection.tsx"; // Importa el nuevo componente
// ... (Importa Header, HeroSection, AboutMe)
import PhotoGallery from "../components/PhotoGallery.tsx"; // Importa el componente
// ... (Importa Header, HeroSection, PhotoGallery, etc.)
import ContactSection from "../components/ContactSection.tsx"; // Importa el componente

import Footer from "../components/Footer.tsx"; // Importa el componente

const galleryData = [
  {
    id: 1,
    src: "/foto2.JPG",
    alt: "Pianista en un gran piano de cola",
    caption: "Teatro Principal, Estreno",
  },
  {
    id: 2,
    src: "/foto3.JPG",
    alt: "",
    caption: "Sesión de Grabación 2024",
  },
  {
    id: 3,
    src: "/foto4.JPG",
    alt: "",
    caption: "Masterclass, Conservatorio",
  },
  {
    id: 4,
    src: "/foto1.JPG",
    alt: "",
    caption: "Masterclass, Conservatorio",
  },
];

const contactData = {
  email: "rogerlio.matadama@gmail.com",
  phoneNumber: "7442680711", // Clave: Código de País + Código de Área + Número
  socials: [
     {
      icon: "youtube",
      url: "https://www.youtube.com/@roymata9061",
      label: "YouTube",
    },
    {
      icon: "instagram",
      url: "https://www.instagram.com/roymata2024/",
      label: "Instagram",
    },
   {
      icon: "facebook",
      url: "https://www.facebook.com/erik.arias.125?locale=es_LA",
      label: "Facebook",
    },

    // ... otros enlaces sociales
  ]
};

// Datos actualizados para el pianista
const pianistData = {
  name: "Rogelio Matadama",
  mainImage: "/foto1.JPG", // Usa una imagen optimizada y en la carpeta /static/images/
  tagline: "El virtuosismo del Romanticismo, la pasión del Jazz.", // Nueva frase
  bio:
    `... (nacio de un niño de 18 años el amor por la musica, rogando a su visuaabuela por un piano para derramar por el arte de tocar )`,
  contact: contactData,
  gallery: galleryData,
};

export default define.page(function Home(ctx) {
  const name = `${pianistData.name} - Pianista`;
  const currentYear = new Date().getFullYear(); // Obtener el año actual dinámicamente

  return (
    <>
      <title>{name} | Portafolio Oficial</title>
     <meta name="description" content="Rogelio Matadama, pianista concertista especializado en repertorio clásico y romántico. Contrataciones para conciertos, eventos privados y clases magistrales en [Mexico]. ¡Descubre su repertorio!" />
      {/* 1. Cabecera */}
      {
        /*
        <Header pianistName={pianistData.name} />
        */
      }
      <main class="max-w-7xl mx-auto">
        {/* NUEVA SECCIÓN DE INICIO */}
        <HeroSection
          pianistName={pianistData.name}
          tagline={pianistData.tagline}
          imageSrc={pianistData.mainImage}
        />

    

        {/* 3. Fotos de su Trabajo */}
        <section id="fotos" class="py-20">
          <PhotoGallery
            images={pianistData.gallery}
          />
        </section>

        {/* 5. Contacto */}
        <section id="contacto" class="py-20">
          <ContactSection 
        email={pianistData.contact.email}
        phoneNumber={pianistData.contact.phoneNumber}
        socialLinks={pianistData.contact.socials}
      />
        </section>
      </main>

      {/* 6. Footer */}
      <Footer 
        pianistName={pianistData.name} 
        socialLinks={pianistData.contact.socials}
        currentYear={currentYear}
      />
      {/* <Footer /> */}
    </>
  );
});

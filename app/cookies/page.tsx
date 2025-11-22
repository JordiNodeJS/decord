import React from "react";

export default function CookiesPage() {
  return (
    <div 
      className="container mx-auto px-4 pb-12 max-w-4xl"
      style={{ paddingTop: "calc(var(--header-height) + 3rem)" }}
    >
      <h1 className="text-4xl font-bold mb-8 font-oswald">Política de Cookies</h1>
      
      <div className="prose prose-lg max-w-none font-roboto text-gray-700">
        <p className="mb-4">
          En DECORD utilizamos cookies para mejorar la experiencia de navegación y ofrecer contenidos personalizados. A continuación, explicamos qué son las cookies, qué tipos utilizamos y cómo puedes configurarlas.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">¿Qué son las cookies?</h2>
        <p className="mb-4">
          Las cookies son pequeños archivos de texto que los sitios web guardan en tu ordenador o dispositivo móvil cuando los visitas. Permiten que el sitio web recuerde tus acciones y preferencias (como el inicio de sesión, el idioma, el tamaño de fuente y otras preferencias de visualización) durante un período de tiempo, para que no tengas que volver a configurarlas cada vez que regresas al sitio o navegas de una página a otra.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">¿Cómo utilizamos las cookies?</h2>
        <p className="mb-4">Utilizamos cookies para varios fines, entre ellos:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Cookies esenciales:</strong> Necesarias para el funcionamiento básico del sitio web, como la navegación segura y el acceso a áreas protegidas.</li>
          <li><strong>Cookies de rendimiento y análisis:</strong> Nos ayudan a entender cómo interactúan los visitantes con el sitio web, recopilando y reportando información de forma anónima.</li>
          <li><strong>Cookies de funcionalidad:</strong> Permiten recordar tus preferencias para ofrecerte una experiencia más personalizada.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Gestión de cookies</h2>
        <p className="mb-4">
          Puedes controlar y/o eliminar las cookies según desees. Puedes eliminar todas las cookies que ya están en tu ordenador y puedes configurar la mayoría de los navegadores para que eviten su instalación. Sin embargo, si lo haces, es posible que tengas que ajustar manualmente algunas preferencias cada vez que visites un sitio y que algunos servicios y funcionalidades no funcionen.
        </p>

        <p className="mt-8 text-sm text-gray-500">
          Última actualización: 22/11/2025
        </p>
      </div>
    </div>
  );
}

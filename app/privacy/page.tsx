import React from "react";

export default function PrivacyPage() {
  return (
    <div 
      className="container mx-auto px-4 pb-12 max-w-4xl"
      style={{ paddingTop: "calc(var(--header-height) + 3rem)" }}
    >
      <h1 className="text-4xl font-bold mb-8 font-oswald">Política de Privacidad</h1>
      
      <div className="prose prose-lg max-w-none font-roboto text-gray-700">
        <p className="mb-4">
          En DECORD, nos comprometemos a proteger y respetar tu privacidad. Esta política explica cómo recopilamos, utilizamos y protegemos tu información personal.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Información que recopilamos</h2>
        <p className="mb-4">Podemos recopilar y procesar los siguientes datos sobre ti:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Información que proporcionas al rellenar formularios en nuestro sitio (por ejemplo, al suscribirte a nuestro boletín o contactarnos).</li>
          <li>Detalles de tus visitas a nuestro sitio y los recursos a los que accedes.</li>
          <li>Información técnica, incluida la dirección IP, tipo de navegador y sistema operativo.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Uso de la información</h2>
        <p className="mb-4">Utilizamos tu información para:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Proporcionarte la información y servicios que nos solicitas.</li>
          <li>Mejorar nuestro sitio web y asegurarnos de que el contenido se presenta de la manera más efectiva.</li>
          <li>Notificarte sobre cambios en nuestro servicio.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Protección de datos</h2>
        <p className="mb-4">
          Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger tus datos personales contra el acceso no autorizado, la pérdida o la destrucción.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Tus derechos</h2>
        <p className="mb-4">
          Tienes derecho a acceder, rectificar o eliminar tu información personal. Si deseas ejercer alguno de estos derechos, por favor contáctanos a través de nuestro formulario de contacto o enviando un correo a info@webcode.es.
        </p>

        <p className="mt-8 text-sm text-gray-500">
          Última actualización: 22/11/2025
        </p>
      </div>
    </div>
  );
}

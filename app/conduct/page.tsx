import React from "react";

export default function ConductPage() {
  return (
    <div 
      className="container mx-auto px-4 pb-12 max-w-4xl"
      style={{ paddingTop: "calc(var(--header-height) + 3rem)" }}
    >
      <h1 className="text-4xl font-bold mb-8 font-oswald">Código de Conducta</h1>
      
      <div className="prose prose-lg max-w-none font-roboto text-gray-700">
        <p className="mb-4">
          En DECORD, nos esforzamos por crear un entorno inclusivo, respetuoso y seguro para todos nuestros visitantes, artistas y colaboradores. Este código de conducta describe nuestras expectativas de comportamiento.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Nuestros Valores</h2>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Respeto:</strong> Tratamos a todos con dignidad y cortesía, independientemente de su origen, identidad o creencias.</li>
          <li><strong>Inclusividad:</strong> Fomentamos un ambiente diverso donde todas las voces son bienvenidas.</li>
          <li><strong>Integridad:</strong> Actuamos con honestidad y transparencia en todas nuestras interacciones.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Comportamiento Inaceptable</h2>
        <p className="mb-4">No toleramos:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Acoso, discriminación o intimidación de cualquier tipo.</li>
          <li>Lenguaje ofensivo o despectivo.</li>
          <li>Interrupciones deliberadas de eventos o exposiciones.</li>
          <li>Daño a las obras de arte o a la propiedad del museo.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Reporte de Incidentes</h2>
        <p className="mb-4">
          Si eres testigo o víctima de un comportamiento que viola este código, por favor repórtalo inmediatamente a nuestro personal o contáctanos a través de info@webcode.es. Tomaremos las medidas apropiadas para abordar la situación.
        </p>

        <p className="mt-8 text-sm text-gray-500">
          Última actualización: 22/11/2025
        </p>
      </div>
    </div>
  );
}

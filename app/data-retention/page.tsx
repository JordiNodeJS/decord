import React from "react";

export default function DataRetentionPage() {
  return (
    <div 
      className="container mx-auto px-4 pb-12 max-w-4xl"
      style={{ paddingTop: "calc(var(--header-height) + 3rem)" }}
    >
      <h1 className="text-4xl font-bold mb-8 font-oswald">Política de Retención de Datos</h1>
      
      <div className="prose prose-lg max-w-none font-roboto text-gray-700">
        <p className="mb-4">
          Esta política establece los principios y plazos para la retención y eliminación de datos personales en DECORD, asegurando el cumplimiento con las leyes de protección de datos aplicables.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Principios de Retención</h2>
        <p className="mb-4">
          Solo conservamos los datos personales durante el tiempo necesario para cumplir con los fines para los que fueron recopilados, incluyendo el cumplimiento de obligaciones legales, contables o de información.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Períodos de Retención</h2>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Datos de contacto y consultas:</strong> Se conservarán durante 2 años desde la última interacción, a menos que se conviertan en una relación comercial activa.</li>
          <li><strong>Datos de suscriptores al boletín:</strong> Se mantendrán hasta que el usuario solicite darse de baja.</li>
          <li><strong>Registros de acceso y seguridad:</strong> Se conservarán por un período máximo de 1 año para fines de seguridad y auditoría.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 font-oswald">Eliminación de Datos</h2>
        <p className="mb-4">
          Una vez finalizado el período de retención, los datos personales se eliminarán de forma segura o se anonimizarán de manera que ya no puedan asociarse con el individuo.
        </p>

        <p className="mt-8 text-sm text-gray-500">
          Última actualización: 22/11/2025
        </p>
      </div>
    </div>
  );
}

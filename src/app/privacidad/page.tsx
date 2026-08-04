import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal/LegalDoc";

export const metadata: Metadata = {
  title: "Política de privacidad — Noventor",
  description:
    "Cómo Noventor trata los datos personales que recibe a través de su sitio web, conforme a la Ley 1581 de 2012.",
};

export default function PrivacidadPage() {
  return (
    <LegalDoc title="Política de privacidad" updated="24 de junio de 2026">
      <section>
        <h2>1. Responsable del tratamiento</h2>
        <p>
          <strong>NOVENTOR S.A.S</strong> (NIT 902.077.895-8), con domicilio en Bogotá D.C.,
          Colombia, es responsable del tratamiento de los datos personales recogidos a través
          de este sitio, conforme a la <strong>Ley 1581 de 2012</strong> y el Decreto 1377 de
          2013 sobre protección de datos personales (Habeas Data).
        </p>
      </section>

      <section>
        <h2>2. Datos que recogemos</h2>
        <p>
          Solo recogemos los datos que tú nos entregas voluntariamente al escribirnos por el
          formulario de contacto:
        </p>
        <ul>
          <li>Nombre</li>
          <li>Correo electrónico</li>
          <li>Organización (si la indicas)</li>
          <li>El motivo y el mensaje que nos envías</li>
        </ul>
        <p>No recogemos datos sensibles ni información de menores de edad.</p>
      </section>

      <section>
        <h2>3. Finalidad</h2>
        <p>
          Usamos tus datos únicamente para <strong>responder tu solicitud</strong> y dar
          seguimiento a la conversación que inicias. No los usamos para enviar publicidad no
          solicitada ni los vendemos ni los compartimos con terceros con fines comerciales.
        </p>
      </section>

      <section>
        <h2>4. Autorización</h2>
        <p>
          Al enviar el formulario, autorizas a Noventor a tratar tus datos para la finalidad
          descrita. Puedes revocar esta autorización en cualquier momento.
        </p>
      </section>

      <section>
        <h2>5. Tus derechos como titular</h2>
        <p>Como titular de los datos, en todo momento puedes:</p>
        <ul>
          <li>Conocer, actualizar y rectificar tus datos</li>
          <li>Solicitar prueba de la autorización otorgada</li>
          <li>Ser informado sobre el uso que damos a tus datos</li>
          <li>Revocar la autorización y solicitar la supresión de tus datos</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC)</li>
        </ul>
      </section>

      <section>
        <h2>6. Cómo ejercer tus derechos</h2>
        <p>
          Para ejercer cualquiera de estos derechos, escríbenos a través del{" "}
          <a href="/contacto">formulario de contacto</a> indicando tu solicitud. Atenderemos
          tu petición en los plazos que establece la ley.
        </p>
      </section>

      <section>
        <h2>7. Conservación y seguridad</h2>
        <p>
          Conservamos tus datos solo durante el tiempo necesario para atender tu solicitud y
          cumplir obligaciones legales. Aplicamos medidas técnicas y organizativas razonables
          para proteger tu información frente a accesos no autorizados.
        </p>
      </section>

      <section>
        <h2>8. Cambios en esta política</h2>
        <p>
          Podemos actualizar esta política para reflejar cambios legales o de nuestra
          operación. La versión vigente siempre estará publicada en esta página con su fecha
          de actualización.
        </p>
      </section>
    </LegalDoc>
  );
}

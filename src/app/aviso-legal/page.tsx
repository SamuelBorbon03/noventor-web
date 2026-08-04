import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal/LegalDoc";

export const metadata: Metadata = {
  title: "Aviso legal — Noventor",
  description: "Información legal e identificación de Noventor S.A.S.",
};

export default function AvisoLegalPage() {
  return (
    <LegalDoc title="Aviso legal" updated="24 de junio de 2026">
      <section>
        <h2>1. Identificación</h2>
        <p>
          Este sitio web (<strong>noventor.co</strong>) es operado por{" "}
          <strong>NOVENTOR S.A.S</strong> («Noventor»), sociedad comercial constituida bajo
          las leyes de la República de Colombia.
        </p>
        <ul>
          <li>Razón social: NOVENTOR S.A.S</li>
          <li>NIT: 902.077.895-8</li>
          <li>Sitio web: noventor.co</li>
          <li>
            Canal de contacto: formulario disponible en{" "}
            <a href="/contacto">noventor.co/contacto</a>
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Objeto</h2>
        <p>
          El presente sitio tiene carácter informativo: presenta a Noventor, su forma de
          trabajo y las herramientas que desarrolla. El acceso y la navegación implican la
          aceptación de las condiciones recogidas en este aviso legal, en los{" "}
          <a href="/terminos">Términos y condiciones</a> y en la{" "}
          <a href="/privacidad">Política de privacidad</a>.
        </p>
      </section>

      <section>
        <h2>3. Propiedad intelectual</h2>
        <p>
          Los contenidos del sitio (textos, marca, logotipos, diseño, identidad visual y
          software) son propiedad de Noventor o de sus titulares, y están protegidos por la
          legislación colombiana de propiedad intelectual. No está permitida su reproducción,
          distribución ni transformación sin autorización previa y por escrito de Noventor.
        </p>
      </section>

      <section>
        <h2>4. Condiciones de uso</h2>
        <p>
          El usuario se compromete a usar el sitio de forma lícita y a no realizar conductas
          que puedan dañar, sobrecargar o inutilizar el sitio, o impedir su uso normal por
          parte de terceros.
        </p>
      </section>

      <section>
        <h2>5. Responsabilidad</h2>
        <p>
          Noventor procura que la información del sitio sea correcta y esté actualizada, pero
          no garantiza la ausencia de errores ni la disponibilidad ininterrumpida del servicio.
          Noventor no se hace responsable del contenido de sitios de terceros enlazados desde
          este sitio.
        </p>
      </section>

      <section>
        <h2>6. Legislación aplicable</h2>
        <p>
          Este aviso legal se rige por la legislación de la República de Colombia. Cualquier
          controversia se someterá a los jueces y tribunales competentes de Bogotá D.C.
        </p>
      </section>
    </LegalDoc>
  );
}

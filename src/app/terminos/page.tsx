import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal/LegalDoc";

export const metadata: Metadata = {
  title: "Términos y condiciones — Noventor",
  description: "Condiciones de uso del sitio web de Noventor.",
};

export default function TerminosPage() {
  return (
    <LegalDoc title="Términos y condiciones" updated="24 de junio de 2026">
      <section>
        <h2>1. Objeto</h2>
        <p>
          Estos términos regulan el uso del sitio web <strong>noventor.co</strong>, operado por
          NOVENTOR S.A.S. Al navegar o usar el sitio, aceptas estas condiciones. Si no estás de
          acuerdo, te pedimos no utilizar el sitio.
        </p>
      </section>

      <section>
        <h2>2. Uso del sitio</h2>
        <p>
          El sitio se ofrece con fines informativos. Te comprometes a usarlo de forma lícita y
          a no intentar acceder a áreas restringidas, alterar su funcionamiento ni emplearlo
          para fines fraudulentos o que perjudiquen a Noventor o a terceros.
        </p>
      </section>

      <section>
        <h2>3. Propiedad intelectual</h2>
        <p>
          La marca, los logotipos, los textos, el diseño y el software del sitio pertenecen a
          Noventor o a sus titulares. No se concede ninguna licencia de uso sobre ellos por el
          solo hecho de acceder al sitio.
        </p>
      </section>

      <section>
        <h2>4. Enlaces y herramientas de terceros</h2>
        <p>
          El sitio puede enlazar a otras plataformas del ecosistema Noventor (como Aulentra) o
          a servicios de terceros. Esos servicios se rigen por sus propias condiciones, y
          Noventor no se responsabiliza por su contenido ni disponibilidad.
        </p>
      </section>

      <section>
        <h2>5. Disponibilidad</h2>
        <p>
          Procuramos mantener el sitio disponible y actualizado, pero no garantizamos un
          funcionamiento ininterrumpido. Podemos modificar, suspender o retirar contenidos sin
          previo aviso.
        </p>
      </section>

      <section>
        <h2>6. Limitación de responsabilidad</h2>
        <p>
          Noventor no será responsable por daños derivados del uso o la imposibilidad de uso
          del sitio, salvo en lo que la ley colombiana no permita limitar.
        </p>
      </section>

      <section>
        <h2>7. Datos personales</h2>
        <p>
          El tratamiento de los datos que nos compartes se rige por nuestra{" "}
          <a href="/privacidad">Política de privacidad</a>.
        </p>
      </section>

      <section>
        <h2>8. Modificaciones</h2>
        <p>
          Podemos actualizar estos términos en cualquier momento. La versión vigente será
          siempre la publicada en esta página, con su fecha de actualización.
        </p>
      </section>

      <section>
        <h2>9. Ley aplicable y jurisdicción</h2>
        <p>
          Estos términos se rigen por la legislación de la República de Colombia. Cualquier
          controversia se someterá a los jueces competentes de Bogotá D.C.
        </p>
      </section>
    </LegalDoc>
  );
}

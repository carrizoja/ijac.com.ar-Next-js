import { Metadata } from 'next';
import { getSeoAlternates } from '@/i18n/seo';
import { formatLegalDate, legalLastUpdated } from '@/i18n/legal';
import { BackButton } from '../../components/BackButton';
import { CONSENT_ACCEPTED, CONSENT_REJECTED, CONSENT_STORAGE_KEY } from '../../lib/consent';
import { footerContent } from '@/i18n/chrome/footer';

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description: 'Política de privacidad y tratamiento de datos personales de iJAC IT Solutions',
  // Noindex, paired with its English translation: without its own alternates
  // this page inherits the root layout's and claims the home page as canonical.
  alternates: getSeoAlternates('/politica-de-privacidad', 'es'),
  robots: {
    index: false,
    follow: false,
  },
};

export default function PoliticaDePrivacidad() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-balance">
            Política de Privacidad
          </h1>
          
          <div className="max-w-[60ch] text-pretty">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              <strong>Última actualización:</strong> {formatLegalDate(legalLastUpdated.privacy, 'es')}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                1. Información que Recopilamos
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                En iJAC IT Solutions recopilamos información que usted nos proporciona directamente y 
                datos que se generan automáticamente cuando utiliza nuestros servicios.
              </p>
              
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Información Proporcionada Directamente:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>Datos de contacto (nombre, email, teléfono)</li>
                <li>Información empresarial</li>
                <li>Mensajes y consultas enviadas</li>
                <li>Preferencias de servicios</li>
              </ul>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Los mensajes enviados desde el formulario de contacto se procesan a través de Web3Forms, un servicio externo que los entrega por correo electrónico a iJac IT Solutions. Para filtrar envíos automáticos, el formulario usa hCaptcha, un servicio de verificación que se carga al empezar a completarlo.
              </p>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Información Recopilada Automáticamente:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Datos de navegación (Google Analytics)</li>
                <li>Dirección IP y ubicación aproximada</li>
                <li>Tipo de dispositivo y navegador</li>
                <li>Páginas visitadas y tiempo de permanencia</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                2. Cómo Utilizamos su Información
              </h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Responder a sus consultas y brindar soporte</li>
                <li>Proporcionar cotizaciones y servicios personalizados</li>
                <li>Mejorar nuestros servicios y sitio web</li>
                <li>Enviar comunicaciones relevantes (con su consentimiento)</li>
                <li>Cumplir con obligaciones legales</li>
                <li>Prevenir fraudes y garantizar la seguridad</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                3. Uso de Google Analytics
              </h2>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-4">
                <p className="text-yellow-800 dark:text-yellow-300">
                  <strong>Importante:</strong> Utilizamos Google Analytics para analizar el tráfico de nuestro sitio web.
                </p>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Google Analytics recopila información anónima sobre cómo los visitantes utilizan nuestro sitio web, incluyendo:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>Páginas visitadas y tiempo de sesión</li>
                <li>Ubicación geográfica aproximada</li>
                <li>Dispositivo y navegador utilizado</li>
                <li>Fuente de tráfico (cómo llegó al sitio)</li>
              </ul>
              <p className="text-gray-700 dark:text-gray-300">
                Puede optar por no participar en Google Analytics visitando: 
                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" 
                   title="Descargar extensión para deshabilitar Google Analytics"
                   className="text-brand-link hover:text-brand-link-hover dark:text-brand-green dark:hover:text-brand-green-hover underline ml-1">
                  Google Analytics Opt-out
                </a>
              </p>
            </section>

            {/*
              Describes the shipped consent behavior (src/app/lib/consent.ts,
              CookieConsent, the footer control). Keep it in step with that code.
              Factual description, not legal advice: the final wording is for the
              site owner to review.
            */}
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                4. Cookies y Consentimiento
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Este sitio utiliza Google Analytics 4 (ID de medición G-8NYPRQK16F) con el modo de
                consentimiento de Google (Consent Mode v2) en su modalidad avanzada. La medición depende
                de la elección que usted haga en el aviso de cookies.
              </p>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Estado inicial y qué se habilita:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>
                  Al cargar cualquier página, todo el almacenamiento está denegado por defecto:{' '}
                  <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">analytics_storage</code>, <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">ad_storage</code>, <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">ad_user_data</code> y <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">ad_personalization</code>.
                </li>
                <li>
                  Si usted acepta, se habilita únicamente <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">analytics_storage</code>.{' '}
                  <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">ad_storage</code>, <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">ad_user_data</code> y <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">ad_personalization</code> quedan
                  declarados como denegados y nunca se habilitan.
                </li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Cookies de análisis:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>
                  Las cookies <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">_ga</code> y <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">_ga_*</code> de Google Analytics se escriben solo después de que
                  usted acepta.
                </li>
                <li>
                  Si rechaza, o si retira un consentimiento que había dado, esas cookies se eliminan de su
                  navegador.
                </li>
              </ul>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-4">
                <p className="text-yellow-800 dark:text-yellow-300">
                  <strong>Si rechaza:</strong> Google Analytics sigue recibiendo señales sin cookies
                  (&quot;cookieless pings&quot;). Son avisos de que se visitó una página, con los datos técnicos
                  que el navegador envía en cualquier conexión (como la dirección IP, el tipo de navegador y la
                  página de origen), pero sin las cookies <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">_ga</code> que permiten reconocer al mismo navegador
                  entre visitas.
                </p>
              </div>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Cómo cambiar su elección:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>
                  Mientras no haya elegido, el aviso de cookies aparece al navegar el sitio, con las opciones
                  para aceptar o rechazar.
                </li>
                <li>
                  En cualquier momento puede usar el control &quot;{footerContent.es.cookieSettingsLabel}&quot; al
                  pie de cada página (&quot;{footerContent.en.cookieSettingsLabel}&quot; en las páginas en inglés).
                  Retira el consentimiento, elimina las cookies de análisis y vuelve a mostrar el aviso para que
                  elija de nuevo.
                </li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Dónde se guarda su elección:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>
                  En el almacenamiento local (localStorage) de su navegador, con las claves{' '}
                  <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">{CONSENT_STORAGE_KEY}</code> (valor <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">{CONSENT_ACCEPTED}</code> o <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">{CONSENT_REJECTED}</code>) y{' '}
                  <code className="text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded">{`${CONSENT_STORAGE_KEY}-date`}</code> (fecha de la elección). Estos datos no se envían a
                  nuestros servidores.
                </li>
                <li>
                  Si borra los datos del sitio en su navegador, la elección se pierde y el aviso vuelve a
                  aparecer.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                5. Sus Derechos
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Conforme a la Ley 25.326 de Protección de Datos Personales de Argentina, usted tiene derecho a:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li><strong>Acceso:</strong> Conocer qué datos tenemos sobre usted</li>
                <li><strong>Rectificación:</strong> Corregir datos inexactos o incompletos</li>
                <li><strong>Supresión:</strong> Solicitar la eliminación de sus datos</li>
                <li><strong>Oposición:</strong> Oponerse al tratamiento de sus datos</li>
                <li><strong>Portabilidad:</strong> Obtener una copia de sus datos</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                6. Seguridad de los Datos
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger sus datos personales:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Encriptación SSL/TLS para transmisión de datos</li>
                <li>Acceso restringido a información personal</li>
                <li>Backup y recuperación de datos</li>
                <li>Auditorías de seguridad regulares</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                7. Retención de Datos
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                Conservamos sus datos personales solo durante el tiempo necesario para cumplir con los fines 
                para los que fueron recopilados, incluidas las obligaciones legales, contables o de informes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                8. Contacto para Asuntos de Privacidad
              </h2>
              <div className="bg-gray-50 dark:bg-neutral-700 p-6 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  Para ejercer sus derechos o consultas sobre privacidad, contáctenos:
                </p>
                <div className="space-y-2 text-gray-700 dark:text-gray-300">
                  <p><strong>Email:</strong> jose.carrizo@ijac.com.ar</p>
                  <p><strong>Ubicación:</strong> Almagro, Buenos Aires, Argentina</p>
                  <p><strong>WhatsApp:</strong> +54 9 11 3086-2409</p>
                </div>
              </div>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-600">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 text-balance">
                © {new Date().getFullYear()} iJAC IT Solutions. Todos los derechos reservados.
              </p>
              <BackButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

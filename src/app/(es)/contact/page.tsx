import { Metadata } from 'next'
import { Breadcrumbs } from '../../components/Breadcrumbs'
import { FAQ } from '../../components/FAQ'
import { ContactForm } from '../../components/ContactForm'
import { PrimaryButton } from '../../components/ui/PrimaryButton'
import { business } from '../../../data/business'
import { getSeoAlternates, SITE_SHARE_IMAGE_URL, siteShareImage } from '@/i18n/seo'
import { getWhatsAppUrl } from "@/i18n/whatsapp";

export const metadata: Metadata = {
  title: 'Contacto | IT Consulting & Support en Buenos Aires',
  description: 'Contactá a iJac IT Solutions para obtener servicios profesionales de consultoría y soporte IT en Buenos Aires, Argentina. Obtené asistencia experta hoy.',
  keywords: 'contacto iJac, soporte IT Buenos Aires, contacto consultoría técnica, servicios IT Argentina, soporte tecnológico empresarial',
  openGraph: {
    images: [siteShareImage],
    title: 'Contacto iJac IT Solutions | Soporte IT Experto',
    description: 'Ponete en contacto con iJac IT Solutions para obtener servicios profesionales de consultoría y soporte IT en Buenos Aires.',
    url: 'https://ijac.com.ar/contact',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: [SITE_SHARE_IMAGE_URL],
    title: 'Contactá a iJac IT Solutions | Expertos en Soluciones IT',
    description: 'Ponete en contacto con iJac IT Solutions para obtener servicios profesionales de consultoría y soporte IT en Buenos Aires.',
  },
  alternates: getSeoAlternates('/contact', 'es'),
}

const breadcrumbItems = [
  { name: 'Home', href: '/' },
  { name: 'Contact', href: '/contact' }
]

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "iJac IT Solutions",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": business.phoneDisplay,
        "contactType": "customer service",
        "email": business.email,
        "availableLanguage": ["Spanish", "English"]
      }
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="flex flex-col items-center justify-center min-h-screen p-8">
          <h1 className="text-4xl font-bold mb-8 font-heading">Contactanos</h1>
          <p className="text-lg mb-8">Ponete en contacto con nuestro equipo</p>

          <FAQ />
          <div className="max-w-md w-full space-y-4">
            <div className="p-6 border rounded-lg">
              <h2 className="text-xl font-semibold mb-4 font-heading">Información de Contacto</h2>
              <div className="space-y-2 text-pretty">
                 <p><strong>Email:</strong> <a href={`mailto:${business.email}`} title="Enviar correo electrónico a iJAC" className="text-brand-link hover:text-brand-link-hover dark:text-brand-green dark:hover:text-brand-green-hover">{business.email}</a></p>
                 <p><strong>Teléfono:</strong> <a href={`tel:${business.phoneHref}`} title="Llamar a iJAC" className="text-brand-link hover:text-brand-link-hover dark:text-brand-green dark:hover:text-brand-green-hover">{business.phoneDisplay}</a></p>
                <p><strong>Dirección:</strong> Colombres 195, Almagro, Buenos Aires, Argentina</p>
              </div>
            </div>
            
            <div className="p-6 border rounded-lg">
              <h2 className="text-xl font-semibold mb-4 font-heading">Horario de Atención</h2>
              <div className="space-y-1">
                 <p>{business.hours.display}</p>
              </div>
              <div className="mt-4">
                    <PrimaryButton
              text="WhatsApp"
              href={getWhatsAppUrl("es")}
              colorVariant="green"
              className="justify-start"
              target="_blank"
              rel="noopener noreferrer"
            />
              </div>
            
              
            </div>

          </div>

          {business.web3formsAccessKey && (
            // Contact surfaces stay dark in both themes; the form's glass styling needs a dark ground.
            <div data-contact-form-panel className="dark mt-8 w-full max-w-2xl rounded-2xl bg-gradient-to-br from-gray-900 via-slate-900 to-black">
              <ContactForm locale="es" accessKey={business.web3formsAccessKey} className="mt-0" />
            </div>
          )}
        </div>
      </div>
    </>
  )
}
